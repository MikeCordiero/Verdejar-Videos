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
PAUSA = 0.75          # silêncio entre falas (o Miguel quer o ritmo pausado)
PAUSA_HOOK = 0.95     # depois do hook, mais: é a mudança de tom
PAUSA_FRASE = 0.5     # entre frases dentro da mesma fala ("Relax! It's…")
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
# Educativos: voz «limpa». A pronúncia vem do misaki (a escrita fonética com que o Kokoro foi
# treinado: soa bem mais natural do que a do espeak), não se mexe no tom (a entoação é a do
# modelo) e no fim há uma masterização de voz (ver «masterizar»). Os Reels dos artigos não mudam.
LIMPA = plano.get("tipo") == "educativo"
g2p = None
if LIMPA:
    EXPRESSAO = {}  # ritmo calmo e igual do princípio ao fim (o Miguel: «smooth e normal»)
    try:
        from misaki import en, espeak
        brit = LINGUA == "en-gb"
        g2p = en.G2P(trf=False, british=brit, fallback=espeak.EspeakFallback(british=brit))
    except Exception as erro:  # sem o misaki o vídeo sai à mesma, com a pronúncia do espeak
        print(f"::warning::misaki indisponível ({erro}); uso o espeak", file=sys.stderr)

velocidade = float(os.environ.get("VELOCIDADE") or (0.96 if LIMPA else 1.0))

def pronunciar(txt):
    txt = re.sub(r"\bAPP\b", "app", txt)  # em maiúsculas só na legenda; a voz diz a palavra, não as letras
    # Nomes que o modelo lê mal entram aqui (o que se ouve: o que se escreve para a voz).
    for a, b in (plano.get("pronuncia") or {}).items():
        txt = re.sub(rf"\b{re.escape(a)}\b", b, txt, flags=re.I)
    return txt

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
    nem a duração. Pergunta: sobe bem no fim. Exclamação: mais variação e um pouco mais aguda.
    Afirmação: desce no fim. Hook e resposta: mais amplitude de tom (mais expressão).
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
    amp = 1.7 if expressivo else (1.35 if fim == "!" else 1.1)
    novos = []
    for t, f in pts:
        u = t / dur
        g = med * (f / med) ** amp
        if fim == "?":
            if u > 0.5:                                         # puxa o fim para cima (~6 meios-tons
                w = ((u - 0.5) / 0.5) ** 1.1                    # acima da média), mesmo que o modelo desça
                g = g * (1 - w) + med * 1.5 * w
        elif fim == "!":
            g *= 1.05
            if u > 0.82:
                g *= 1 - 0.07 * (u - 0.82) / 0.18
        else:
            if u > 0.65:                                        # desce: soa a resposta, a ponto final
                w = (u - 0.65) / 0.35
                g = g * (1 - w) + med * 0.84 * w
        novos.append((t, max(70.0, min(520.0, g))))
    call(pt, "Remove points between", 0, dur)
    for t, f in novos:
        call(pt, "Add point", t, f)
    call([pt, manip], "Replace pitch tier")
    out = call(manip, "Get resynthesis (overlap-add)")
    return out.values[0].astype(np.float32)

def narrar(txt, vel, estilo=None, tom=1.0):
    dito, fonemas = pronunciar(txt), False
    if g2p:
        fon = g2p(dito)[0]
        if fon and "❓" not in fon:
            dito, fonemas = fon, True
    s, _ = k.create(dito, voice=voz if estilo is None else estilo, speed=vel, lang=LINGUA, is_phonemes=fonemas)
    s = s.astype(np.float32)
    if tom != 1.0:
        s = afinar(s, tom)
    nz = np.where(np.abs(s) > 0.01)[0]   # aparar o silêncio das pontas
    return s[max(0, nz[0] - 240): nz[-1] + 480] if len(nz) else s

def pesos(ws):
    if g2p:  # quanto dura cada palavra: pelos sons que tem, mais a respiração depois da vírgula
        def sons(w):
            f = re.sub(r"[ˈˌ\W_]", "", g2p(pronunciar(w))[0])
            return len(f) + sum(f.count(c) for c in "AIOWYQɜɔɑuiː") * 0.6
        return [max(1.5, sons(w)) + 0.4 + (4 if re.search(r"[,;:]$", w) else 0) for w in ws]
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
        fim = "?" if "?" in fr[-3:] else ("!" if fr.endswith("!") else ".")
        if not LIMPA:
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
    pausa = PAUSA_HOOK if i == 0 else PAUSA
    partes.append(np.zeros(int(pausa * SR), np.float32))
    t += pausa

partes.append(np.zeros(int(CAUDA * SR), np.float32))
t += CAUDA
a = np.concatenate(partes)
a = a / max(1e-6, np.abs(a).max()) * 0.89
destino = os.path.join(saida, "voz.wav")
sf.write(destino, a, SR)

def masterizar(f):
    """Voz de estúdio: tira o ronco, aquece, dá presença, segura os picos e os «s», e deixa o
    volume a -15 LUFS (o normal no Instagram). Duas passagens, para o ganho ser constante."""
    cadeia = ("aresample=48000,highpass=f=75,equalizer=f=190:t=q:w=0.9:g=1.5,equalizer=f=420:t=q:w=1.1:g=-1.5,"
              "equalizer=f=3400:t=q:w=0.9:g=0.8,highshelf=f=8500:g=0.8,deesser=i=0.35,"
              "acompressor=threshold=-22dB:ratio=2:attack=12:release=160:makeup=2dB")
    ln = "loudnorm=I=-15:TP=-1.5:LRA=9"
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", f"{cadeia},{ln}:print_format=json", "-f", "null", "-"], check=True, capture_output=True, text=True).stderr
    m = json.loads(r[r.rindex("{"): r.rindex("}") + 1])
    medido = f"measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f, "-af", f"{cadeia},{ln}:{medido}", "-ar", "48000", "-ac", "1", f + ".m.wav"], check=True)
    os.replace(f + ".m.wav", f)

if LIMPA:
    masterizar(destino)
plano["duracao"] = round(len(a) / SR, 2)
json.dump(plano, open(os.path.join(saida, "tempos.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"voz: {plano['duracao']} s, {len(plano['beats'])} falas")
