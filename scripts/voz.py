"""Voz da Verdejar: narra cada fala do plano e devolve os tempos.

Uso: python -I scripts/voz.py plano.json saida_dir

A voz é sempre a mesma (decisão do Miguel): Kokoro, 70% af_heart + 30% af_bella,
inglês americano. Cada fala é gerada à parte, para se saber exatamente onde começa e
acaba; as palavras são distribuídas dentro da fala pelo comprimento (o Kokoro não dá
tempos por palavra). Escreve voz.wav e tempos.json.
"""
import json, os, re, subprocess, sys, tempfile
import parselmouth
from parselmouth.praat import call
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

SR = 24000
# O ritmo (dezembro de 2026): a voz dizia as frases depressa de mais (até 340 palavras por minuto) e
# parava sempre 0,75 s certos entre elas, o que soava a máquina. Agora as palavras vão mais devagar e
# as pausas são mais curtas e desiguais: respira-se mais antes de uma parte nova.
PALAVRAS_MIN = 195    # nenhuma frase acima disto (palavras por minuto, a falar): abranda-se só essa
PAUSA = 0.42          # entre falas
PAUSA_SECAO = 0.7     # antes de uma parte nova do vídeo
PAUSA_HOOK = 0.6      # depois da pergunta
PAUSA_FRASE = 0.3     # entre frases dentro da mesma fala
CAUDA = 1.6           # o fim fica no ecrã depois da última palavra

plano_path, saida = sys.argv[1], sys.argv[2]
os.makedirs(saida, exist_ok=True)
plano = json.load(open(plano_path, encoding="utf-8"))
kdir = os.environ.get("KOKORO_DIR", "kokoro")
k = Kokoro(os.path.join(kdir, "kokoro.onnx"), os.path.join(kdir, "voices.bin"))
heart, bella = k.get_voice_style("af_heart"), k.get_voice_style("af_bella")
voz = heart * 0.7 + bella * 0.3
# Mais expressão no hook e na fala seguinte (o Miguel): a mesma voz, com mais af_bella (mais viva),
# o hook um pouco mais rápido e agudo, a resposta calma um pouco mais lenta e quente.
EXPRESSAO = {0: (heart * 0.4 + bella * 0.6, 1.04, 1.0), 1: (heart * 0.5 + bella * 0.5, 0.97, 1.0)}
# Estilo explicativo (educativos): o plano pode pedir outra voz em "voz" — um nome do Kokoro
# («bm_george») ou uma mistura ({"bm_george": 0.7, "bm_lewis": 0.3}). Sem "voz", fica a de sempre.
if plano.get("voz"):
    pv = plano["voz"] if isinstance(plano["voz"], dict) else {plano["voz"]: 1.0}
    voz = sum(k.get_voice_style(n) * w for n, w in pv.items())
    EXPRESSAO = {0: (voz, 1.03, 1.0), 1: (voz, 0.98, 1.0)}
LINGUA = "en-gb" if all(n.startswith("b") for n in (plano.get("voz") if isinstance(plano.get("voz"), dict) else {plano.get("voz") or "a": 1})) else "en-us"
velocidade = float(os.environ.get("VELOCIDADE", "1.0"))

def pronunciar(txt):
    txt = re.sub(r"\bAPP\b", "app", txt)  # em maiúsculas só na legenda; a voz diz a palavra, não as letras
    # Nomes que o modelo lê mal entram aqui (o que se ouve: o que se escreve para a voz).
    for a, b in (plano.get("pronuncia") or {}).items():
        txt = re.sub(rf"\b{re.escape(a)}\b", b, txt, flags=re.I)
    return txt

if plano.get("estilo") == "mundo":
    CAUDA = 0.45      # curta: o vídeo corre em loop e a última frase liga à primeira

partes, t = [np.zeros(int(0.12 * SR), np.float32)], 0.12
def afinar(s, f):
    # sobe o tom sem mudar a duração (ffmpeg: asetrate + atempo)
    with tempfile.TemporaryDirectory() as d:
        a, b = os.path.join(d, "a.wav"), os.path.join(d, "b.wav")
        sf.write(a, s, SR)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", a, "-af", f"asetrate={int(SR * f)},aresample={SR},atempo={1 / f:.5f}", b], check=True)
        return sf.read(b, dtype="float32")[0]

def entoar(s, fim, expressivo):
    """Desenha a melodia da frase (o Kokoro, sozinho, quase não sobe nas perguntas).

    Praat (overlap-add, a mesma técnica dos laboratórios de fonética): muda só o tom, não a voz
    nem a duração. Só se mexe nas perguntas, que sobem no fim; o resto fica como o modelo o disse,
    porque redesenhar todas as frases deixava a voz metálica.
    """
    snd = parselmouth.Sound(s.astype(np.float64), SR)
    dur = snd.get_total_duration()
    if dur < 0.25:
        return s
    manip = call(snd, "To Manipulation", 0.01, 75, 450)
    pt = call(manip, "Extract pitch tier")
    n = call(pt, "Get number of points")
    if n < 3:
        return s
    pts = [(call(pt, "Get time from index", i), call(pt, "Get value at index", i)) for i in range(1, n + 1)]
    med = float(np.median([f for _, f in pts]))
    # Mexer muito no tom estraga a voz (soa metálica): só se ajudam as perguntas, e de leve.
    if fim != "?":
        return s
    amp = 1.12 if expressivo else 1.0
    novos = []
    for t, f in pts:
        u = t / dur
        g = med * (f / med) ** amp
        if fim == "?":
            if u > 0.5:                                         # puxa o fim para cima (~6 meios-tons
                w = ((u - 0.5) / 0.5) ** 1.1                    # acima da média), mesmo que o modelo desça
                g = g * (1 - w) + med * 1.28 * w
        novos.append((t, max(70.0, min(520.0, g))))
    call(pt, "Remove points between", 0, dur)
    for t, f in novos:
        call(pt, "Add point", t, f)
    call([pt, manip], "Replace pitch tier")
    out = call(manip, "Get resynthesis (overlap-add)")
    return out.values[0].astype(np.float32)

def narrar(txt, vel, estilo=None, tom=1.0):
    s, _ = k.create(pronunciar(txt), voice=voz if estilo is None else estilo, speed=vel, lang=LINGUA)
    s = s.astype(np.float32)
    if tom != 1.0:
        s = afinar(s, tom)
    nz = np.where(np.abs(s) > 0.01)[0]   # aparar o silêncio das pontas
    return s[max(0, nz[0] - 240): nz[-1] + 480] if len(nz) else s

def pesos(ws):
    return [max(2, len(re.sub(r"[^A-Za-z0-9]", "", w))) + 1.5 for w in ws]

for i, b in enumerate(plano["beats"]):
    estilo, vmul, tom = EXPRESSAO.get(i, (None, 1.0, 1.0))
    vel = velocidade * vmul * float(b.get("velocidade", 1.0))
    # Cada frase da fala é narrada à parte, com uma pausa curta entre elas: dá o ritmo calmo
    # e sabe-se onde começa cada frase (as palavras ficam mais certas com a voz).
    frases = [f for f in re.split(r"(?<=[.!?])\s+", b["texto"].strip()) if f]
    b["t0"], b["palavras"] = round(t, 3), []
    for j, fr in enumerate(frases):
        s = narrar(fr, vel, estilo, tom)
        ppm = len(fr.split()) / (len(s) / SR) * 60
        if len(fr.split()) >= 4 and ppm > PALAVRAS_MIN:      # abranda no próprio modelo, sem esticar o som
            s = narrar(fr, vel * max(0.72, PALAVRAS_MIN / ppm), estilo, tom)
        fim = "?" if "?" in fr[-3:] else ("!" if fr.endswith("!") else ".")
        s = entoar(s, fim, expressivo=i in (0, 1))
        dur = len(s) / SR
        ws = fr.split(); ps = pesos(ws); tot, acc = sum(ps), 0.0
        for w, p in zip(ws, ps):
            b["palavras"].append([w, round(t + dur * acc / tot, 3)])
            acc += p
        partes.append(s); t += dur
        if j < len(frases) - 1:
            partes.append(np.zeros(int(PAUSA_FRASE * SR), np.float32)); t += PAUSA_FRASE
    b["t1"] = round(t, 3)
    prox = plano["beats"][i + 1] if i + 1 < len(plano["beats"]) else None
    if prox is None:
        break
    pausa = PAUSA_HOOK if i == 0 else PAUSA_SECAO if prox.get("secao") else PAUSA + 0.06 * (i % 3)
    partes.append(np.zeros(int(pausa * SR), np.float32))
    t += pausa

partes.append(np.zeros(int(CAUDA * SR), np.float32))
t += CAUDA
a = np.concatenate(partes)
a = a / max(1e-6, np.abs(a).max()) * 0.89
sf.write(os.path.join(saida, "voz.wav"), a, SR)
plano["duracao"] = round(len(a) / SR, 2)
json.dump(plano, open(os.path.join(saida, "tempos.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"voz: {plano['duracao']} s, {len(plano['beats'])} falas")
