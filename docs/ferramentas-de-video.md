# Ferramentas de vídeo (para o segundo estilo de Reels)

O estilo de sempre continua a ser feito por `motor/modelo.html` (GSAP + Chrome). Estas três
ferramentas ficam instaladas para o novo estilo, ao lado dele:

| ferramenta | onde | para quê |
|---|---|---|
| **Remotion** (React) | `remotion/` | vídeos em React, com as skills oficiais em `.claude/skills/remotion-*` |
| **Manim** (Community) | `.venv/` (Python) | animações matemáticas/diagramas vetoriais |
| **editly** | `editly/` | montagem declarativa (JSON5): clipes, transições, títulos |

## Instalar (numa máquina nova)

```bash
# sistema (Ubuntu): Manim (cairo, pango, LaTeX) e editly (OpenGL, canvas)
sudo apt-get install -y ffmpeg build-essential pkg-config python3-dev python3-venv \
  libcairo2-dev libpango1.0-dev texlive-latex-base texlive-latex-extra texlive-fonts-extra dvisvgm \
  libgl1-mesa-dev libglu1-mesa-dev libxi-dev libglew-dev xvfb libgif-dev libjpeg-dev librsvg2-dev
# Remotion
(cd remotion && npm ci)
# Manim
python3 -m venv .venv && .venv/bin/pip install -r requirements-manim.txt
# editly (o package.json força gl ^8: o gl 5 do editly não compila com o gcc recente)
(cd editly && npm ci)
```

## Usar

```bash
cd remotion && npm run dev                       # Remotion Studio
cd remotion && npx remotion render MyComp out/video.mp4
.venv/bin/manim -qh cena.py MinhaCena            # Manim
xvfb-run -a npx --prefix editly editly plano.json5   # editly precisa de um ecrã (virtual)
```

Nas sessões do Claude na nuvem o Remotion não consegue descarregar o seu Chrome; usa-se o que
já lá está: `export REMOTION_CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`.
