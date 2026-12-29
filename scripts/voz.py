"""Voz da Verdejar: narra cada fala do plano e devolve os tempos.

Uso: python -I scripts/voz.py plano.json saida_dir

As vozes (decisão do Miguel, dezembro de 2026), do Kokoro e americanas: `af_heart`, feminina e suave, nos
educativos e na planta que fala; um homem jovem (`am_puck` + `am_fenrir`) no narrador dos artigos. Ritmo calmo e igual do princípio ao fim, a entoação é a do
modelo (não se mexe no tom), a pronúncia vem do misaki e no fim há uma masterização de voz.
Cada fala é gerada à parte, para se saber exatamente onde começa e acaba; as palavras são
distribuídas dentro da fala pelos sons que têm (o Kokoro não dá tempos por palavra).
Escreve voz.wav e tempos.json.
"""
import json, os, re, subprocess, sys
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
# O plano pode pedir outra voz em "voz": um nome do Kokoro ou uma mistura ({"af_heart": 0.7, …}).
NARRADOR = "artigo" in plano and plano.get("estilo") != "cartoon"
pv = plano.get("voz") or ({"am_puck": 0.5, "am_fenrir": 0.5} if NARRADOR else "af_heart")
pv = pv if isinstance(pv, dict) else {pv: 1.0}
voz = sum(k.get_voice_style(n) * w for n, w in pv.items())
BRIT = all(n.startswith("b") for n in pv)
LINGUA = "en-gb" if BRIT else "en-us"
# A escrita fonética do misaki é a do treino do Kokoro: soa bem mais natural do que a do espeak.
g2p = None
try:
    from misaki import en, espeak
    g2p = en.G2P(trf=False, british=BRIT, fallback=espeak.EspeakFallback(british=BRIT))
except Exception as erro:  # sem o misaki o vídeo sai à mesma, com a pronúncia do espeak
    print(f"::warning::misaki indisponível ({erro}); uso o espeak", file=sys.stderr)

velocidade = float(os.environ.get("VELOCIDADE") or (1.02 if NARRADOR else 0.96))

# "pronuncia" do plano: «SIK-luh-men» (sílabas; a forte em maiúsculas). Dada assim ao modelo, a
# sílaba em maiúsculas saía soletrada («ésse-ai-quei»); aqui passa a escrita fonética.
VOGAIS = [("air", "ɛɹ"), ("eer", "ɪɹ"), ("oor", "ʊɹ"), ("yoo", "ju"), ("igh", "I"), ("eye", "I"), ("ar", "ɑɹ"), ("or", "ɔɹ"), ("er", "əɹ"),
          ("ur", "əɹ"), ("ee", "i"), ("ie", "I"), ("ay", "A"), ("oh", "O"), ("oe", "O"), ("oo", "u"), ("uh", "ə"), ("ih", "ɪ"), ("eh", "ɛ"),
          ("ah", "ɑ"), ("aw", "ɔ"), ("ow", "W"), ("oy", "Y"), ("a", "æ"), ("e", "ɛ"), ("i", "ɪ"), ("o", "ɑ"), ("u", "ə"), ("y", "I")]
CONSOANTES = [("tch", "ʧ"), ("sh", "ʃ"), ("ch", "ʧ"), ("th", "θ"), ("zh", "ʒ"), ("ng", "ŋ"), ("nk", "ŋk"), ("ph", "f"), ("ck", "k"), ("j", "ʤ"),
              ("r", "ɹ"), ("g", "ɡ"), ("c", "k"), ("x", "ks"), ("y", "j"), ("q", "k")] + [(c, c) for c in "bdfhklmnpstvwz"]

def silabas(grafia):
    """«SIK-luh-men» → «sˈɪkləmɛn»; None se não se conseguir ler (usa-se a grafia em minúsculas)."""
    out, sil = [], [x for x in re.split(r"[-\s]+", grafia.strip()) if x]
    forte = next((i for i, x in enumerate(sil) if x.isupper()), 0)
    for i, x in enumerate(sil):
        x, f, vogal = x.lower(), "", False
        while x:
            tab = CONSOANTES if vogal else ([c for c in CONSOANTES if not (c[0] == "y" and len(x) == 1)] + VOGAIS)
            if not vogal and x.startswith("yoo"):
                tab = VOGAIS
            a, b = next(((a, b) for a, b in tab if x.startswith(a)), (None, None))
            if a is None:
                return None
            if not vogal and (a, b) in VOGAIS:
                vogal = True
                if a == "o" and x == "o":
                    b = "O"                                    # «SAY-go»
                if i == forte:
                    b = "ˈ" + b.replace("əɹ", "ɜɹ").replace("ə", "ʌ")
            f += b
            x = x[len(a):]
        if not vogal:
            return None
        out.append(f)
    return "".join(out) or None

def pronunciar(txt):
    txt = re.sub(r"\bAPP\b", "app", txt)  # em maiúsculas só na legenda; a voz diz a palavra, não as letras
    txt = re.sub(r"[?!]*\?[?!]*", "?", txt)  # "?!" do guião: para a voz é uma pergunta normal
    # Nomes que o modelo lê mal entram aqui (o que se ouve: o que se escreve para a voz).
    for a, b in (plano.get("pronuncia") or {}).items():
        fon = silabas(b) if g2p else None
        txt = re.sub(rf"\b{re.escape(a)}\b", lambda _: f"[{a}](/{fon}/)" if fon else b.lower(), txt, flags=re.I)
    return txt

partes, t = [np.zeros(int(0.12 * SR), np.float32)], 0.12
def narrar(txt, vel):
    dito, fonemas = pronunciar(txt), False
    if g2p:
        fon = g2p(dito)[0]
        if fon and "❓" not in fon:
            dito, fonemas = fon, True
    s, _ = k.create(dito, voice=voz, speed=vel, lang=LINGUA, is_phonemes=fonemas)
    s = s.astype(np.float32)
    nz = np.where(np.abs(s) > 0.01)[0]   # aparar o silêncio das pontas
    return s[max(0, nz[0] - 240): nz[-1] + 480] if len(nz) else s

def pesos(ws):
    if g2p:  # quanto dura cada palavra: pelos sons que tem, mais a respiração depois da vírgula
        def sons(w):
            f = re.sub(r"[ˈˌ\W_]", "", g2p(pronunciar(w))[0])
            return len(f) + sum(f.count(c) for c in "AIOWYQɜɔɑuiː") * 0.6
        return [max(1.5, sons(w)) + 0.4 + (4 if re.search(r"[,;:]$", w) else 0) for w in ws]
    return [max(2, len(re.sub(r"[^A-Za-z0-9]", "", w))) + 1.5 for w in ws]

# O Kokoro escolhe o timbre pelo tamanho do texto: numa frase muito curta («One.») a mesma voz sai mais
# aguda e áspera do que nas frases longas dos educativos, e os artigos soavam a outra pessoa (o Miguel
# notou, 29 de dezembro de 2026). Nos artigos, cada fala é narrada inteira e cortada depois nos
# silêncios entre frases; um texto curto usa o timbre de uma frase de tamanho normal.
ARTIGO, NORMAL = "artigo" in plano, 45
if ARTIGO:
    voz = np.array(voz)
    voz[:NORMAL] = voz[NORMAL]

def cortar(s, frases):
    """Corta a fala nas pausas entre as frases; None se não houver uma pausa clara em cada sítio."""
    passo = 120                                            # 5 ms
    e = np.array([np.sqrt(np.mean(s[i:i + passo] ** 2)) for i in range(0, len(s) - passo, passo)])
    mudo = np.concatenate([[0], (e < 0.012).astype(int), [0]])
    ini, fim = np.where(np.diff(mudo) == 1)[0], np.where(np.diff(mudo) == -1)[0]
    pausas = [(a, b) for a, b in zip(ini, fim) if b - a >= 24 and a > 0 and b < len(e)]   # 120 ms ou mais
    ps = [sum(pesos(f.split())) for f in frases]
    cortes, ant = [], 0
    for j in range(len(frases) - 1):
        alvo = len(e) * sum(ps[:j + 1]) / sum(ps)
        perto = [(a, b) for a, b in pausas if a > ant and abs((a + b) / 2 - alvo) < max(80, len(e) * 0.16)]
        if not perto:
            return None
        a, b = max(perto, key=lambda x: (x[1] - x[0]) - abs((x[0] + x[1]) / 2 - alvo) * 0.15)
        cortes.append((a, b)); ant = b
    lim = [0] + [x for a, b in cortes for x in (a * passo + 480, b * passo - 240)] + [len(s)]
    return [s[lim[2 * j]: lim[2 * j + 1]] for j in range(len(frases))]

for i, b in enumerate(plano["beats"]):
    vel = velocidade * float(b.get("velocidade", 1.0))
    # Cada frase da fala é narrada à parte, com uma pausa curta entre elas: dá o ritmo calmo
    # e sabe-se onde começa cada frase (as palavras ficam mais certas com a voz).
    frases = [f for f in re.split(r"(?<=[.!?])\s+", b["texto"].strip()) if f]
    b["t0"], b["palavras"] = round(t, 3), []
    juntas = cortar(narrar(" ".join(frases), vel), frases) if ARTIGO and len(frases) > 1 else None
    if ARTIGO and len(frases) > 1 and not juntas:
        print(f"fala {i + 1}: sem pausas claras, narrada frase a frase", file=sys.stderr)
    for j, fr in enumerate(frases):
        s = juntas[j] if juntas else narrar(fr, vel)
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

masterizar(destino)
plano["duracao"] = round(len(a) / SR, 2)
json.dump(plano, open(os.path.join(saida, "tempos.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"voz: {plano['duracao']} s, {len(plano['beats'])} falas")
