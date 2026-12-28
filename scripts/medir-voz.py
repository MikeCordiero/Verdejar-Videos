"""Mede a voz de um vídeo já gerado: parece robô? está demasiado rápida?

Uso: python -I scripts/medir-voz.py <pasta>   (com voz.wav e tempos.json, de voz.py)
Escreve <pasta>/medidas.json e sai com 1 se alguma medida ficar fora dos limites.
Os limites: até dezembro de 2026 havia frases a 340 palavras por minuto e pausas todas iguais, e
os vídeos soavam a máquina. Os explicadores 3D que se seguem como modelo andam pelas 160–215.
"""
import json, os, sys
import numpy as np
import parselmouth

pasta = sys.argv[1]
p = json.load(open(os.path.join(pasta, "tempos.json"), encoding="utf-8"))
snd = parselmouth.Sound(os.path.join(pasta, "voz.wav"))
pit = snd.to_pitch(0.01, 75, 520)
tt, ff = pit.xs(), pit.selected_array["frequency"]
falas = []
for b in p["beats"]:
    m = (tt >= b["t0"]) & (tt <= b["t1"]) & (ff > 0)
    st = 12 * np.log2(ff[m] / 100) if m.sum() > 5 else np.array([0.0])
    falas.append({"texto": b["texto"], "ppm": round(len(b["palavras"]) / max(0.2, b["t1"] - b["t0"]) * 60),
                  "tom": round(float(np.percentile(st, 90) - np.percentile(st, 10)), 1), "medio": float(np.median(st))})
B = p["beats"]
pausas = [B[i + 1]["t0"] - B[i]["t1"] for i in range(len(B) - 1)]
n = sum(len(b["palavras"]) for b in B)
r = {
    "duracao": p["duracao"], "palavras": n,
    "ritmo_total": round(n / p["duracao"] * 60),                       # palavras por minuto, com as pausas
    "fala_mais_rapida": max(falas, key=lambda f: f["ppm"]),
    "variacao_de_tom": round(float(np.median([f["tom"] for f in falas])), 1),   # meios-tons, dentro de cada fala
    "fala_mais_monotona": min(falas, key=lambda f: f["tom"]),
    "pausa_mais_curta": round(min(pausas), 2),
    "falas_nos_10s": sum(b["t0"] < 10 for b in B), 
    "fim_do_hook": B[0]["t1"],
}
json.dump(r, open(os.path.join(pasta, "medidas.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(json.dumps({k: (v if not isinstance(v, dict) else [v["ppm"], v["tom"], v["texto"]]) for k, v in r.items()}, ensure_ascii=False))

mau = []
if r["fala_mais_rapida"]["ppm"] > 215:
    mau.append(f"depressa de mais ({r['fala_mais_rapida']['ppm']} palavras/min): «{r['fala_mais_rapida']['texto']}»")
if not 135 <= r["ritmo_total"] <= 185:
    mau.append(f"ritmo geral de {r['ritmo_total']} palavras/min (entre 135 e 185, a contar com as pausas)")
if r["variacao_de_tom"] < 4.5:
    mau.append(f"voz monótona: o tom só varia {r['variacao_de_tom']} meios-tons por fala (mínimo 4,5)")
if len({round(x, 2) for x in pausas}) < 3:
    mau.append("as pausas são todas iguais: soa a máquina")
if r["falas_nos_10s"] < 3:
    mau.append("menos de 3 falas nos primeiros 10 segundos")
if r["fim_do_hook"] > 3.6:
    mau.append(f"a pergunta do início demora {r['fim_do_hook']} s (máximo 3,6)")
for m in mau:
    print("NÃO PASSA:", m)
sys.exit(1 if mau else 0)
