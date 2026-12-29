# Vídeos da Verdejar

Cada artigo novo do Caderno (verdejarapp.com/journal) ganha um vídeo vertical de 15–45 s,
no mesmo estilo ilustrado dos educativos, com voz americana e legendas palavra a
palavra, publicado como Reel no Instagram (desde dezembro de 2026, já não no Facebook).

```
tarefa agendada do Claude  →  planos/<endereco>.json  →  GitHub Actions  →  Reels
   (lê o artigo, escreve        (falas, cenas,            (voz Kokoro,       (Miguel, no     (Facebook +
    o guião com as regras)       plantas)                  animação, MP4)     telemóvel)      Instagram)
```

- **O guião** é escrito por uma tarefa agendada do Claude, que segue `docs/agente-de-videos.md`
  (as regras: hook, dois tons, sem «Verdejar», «Comment APP and I'll send you the link!»…). Para mudar o estilo dos
  guiões, muda-se esse manual.
- **A voz** é o Kokoro (modelo aberto, Apache 2.0): americano, com duas vozes: `af_heart`, feminina,
  nos educativos e na planta que fala, e um homem jovem (`am_puck` + `am_fenrir`) no narrador dos artigos, com a pronúncia do misaki e uma masterização no fim.
  Corre no runner; não há serviço pago nem chave.
- **Os efeitos sonoros** (`assets/sons/`, todos CC0) entram sozinhos em todos os vídeos, pelos
  tempos da voz (`scripts/audio.mjs`); poucos, no máximo um a cada 5 s em média;
  uma fala pode escolher o seu com `som`. Um som novo: `scripts/som-novo.mjs`; as experiências: `docs/registo-de-sons.md`.
- **A música de fundo** são faixas da Meta Sound Collection em `assets/musica/` (ver o
  `LEIA-ME.md` de lá): uma por vídeo, baixinha e a baixar quando a voz fala. Sem faixas, só a voz.
- **O desenho** é o estilo ilustrado (`remotion/src/ilustra/`, Remotion), o mesmo dos educativos: as cenas
  feitas à medida pelo agente (`cenas/artigo-<endereco>.tsx` e `…-planta.tsx`) e, onde não as há, os quadros
  automáticos de cada `cena` e `lugar` do plano (`artigo.tsx`, com as plantas de `flora.tsx`). Para ver antes
  de publicar: `node scripts/previas-ilustra.mjs <endereco> --narrador` (ou `--planta`).
- **O segundo Reel** é o mesmo artigo contado pela planta, na primeira pessoa, com o guião próprio em
  `"cartoon"` no plano. Sai logo a seguir ao do narrador, com a mesma legenda.
- **De reserva**, se o estilo ilustrado falhar: `motor/modelo.html` (narrador) e `remotion/src/cartoon/` (a planta).
- **Vídeos educativos** (`educativos/*.json`): todos os dias às 20:00, um Reel sobre o que as
  plantas fazem pela saúde, comida, mente, pele e ambiente, no estilo ilustrado
  (`remotion/src/ilustra/`; `explica/` é a reserva), sem app nem marca. O agente segue `docs/agente-educativo.md`;
  o fluxo `educativos` faz e publica.
- **A publicação** usa os mesmos Secrets da página que o Rega-WEB (`FB_PAGE_ID`,
  `FB_PAGE_TOKEN`) e sobe o vídeo direto para a Meta.

O repositório é público: os minutos do GitHub Actions são gratuitos. Nenhuma chave está no
código; ficam nos Secrets.

## Ligar (uma vez)

1. **Secrets** (Settings → Secrets and variables → Actions): `FB_PAGE_ID` e `FB_PAGE_TOKEN`,
   com os valores do Rega-WEB.
2. **Aprovação** (Settings → Environments → New environment): nome `publicacao`, marcar
   *Required reviewers* e escolher-te. Cada vídeo pára aí até aprovares (na app GitHub do
   telemóvel chega uma notificação). Para passar a publicar sozinho: desmarcar o revisor.
3. **Tarefa agendada** (no claude.ai, com este repositório **e o Rega-WEB** ligados — o agente lê os artigos no Rega-WEB — uma tarefa criada por um
   agente nasce sem o repositório e falha): todos os dias, por exemplo às 13h de Lisboa,
   uma hora depois dos artigos, com o texto:

   > Lê docs/agente-de-videos.md e segue o passo a passo: escreve os planos dos vídeos dos
   > artigos novos do Caderno, valida-os e faz commit e push para o main.

## Ver e aprovar um vídeo

Quando um plano entra no `main`, o fluxo `videos` faz o vídeo (≈5–8 min) e põe-no numa
pré-release `video-<endereco>` (Releases, ou o link no resumo da execução). Vês o MP4 no
telemóvel e, em Actions → a execução → **Review deployments**, aprovas ou rejeitas.
Rejeitado, nada é publicado; para refazer, corrige o plano (commit) ou corre o fluxo à mão
com o endereço.

Para um artigo não ter vídeo: acrescenta o endereço a `planos/ignorados.txt`.

## Experimentar localmente

```bash
npm ci && pip install -r requirements.txt   # e ffmpeg + Google Chrome
mkdir -p kokoro && curl -fsSL -o kokoro/kokoro.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx \
  && curl -fsSL -o kokoro/voices.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
node scripts/validar-plano.mjs exemplos/rega.json
KOKORO_DIR=kokoro python -I scripts/voz.py exemplos/rega.json saida/rega
node scripts/montar.mjs saida/rega                          # → saida/rega/video.mp4
node scripts/montar.mjs saida/rega --fotogramas 1,5,10      # só alguns fotogramas, para ver
```

Abrir `saida/rega/video.html` no browser também mostra o vídeo (com som e em loop).

## O bot do «Comment APP»

O bot corre no GitHub (fluxo `responder`, de 15 em 15 minutos, com `BOT_ATIVO` = `true`).
**Por fazer, mais tarde:** a resposta imediata, com um pequeno serviço no Cloudflare avisado
pela Meta (webhook de comentários). Já esteve escrito e foi retirado até haver tempo para o
ligar: recupera-se do histórico com `git show 248b19a:worker/bot.js` (e `worker/wrangler.toml`,
`.github/workflows/bot.yml` no mesmo commit), que também têm os passos de ligação.

O fluxo `responder` (de 15 em 15 minutos, num ciclo de quase 6 horas por execução, porque o GitHub atrasava os crons frequentes) procura nos Reels dos últimos 30 dias comentários
com «APP», manda a quem comentou uma mensagem privada com a ligação da App Store e responde
ao comentário («Sent! Check your messages 📩»). Cada comentário só recebe uma vez
(`estado/respondidos.json`). A Meta só deixa responder em privado até 7 dias depois do
comentário.

Para o ligar:

1. **Permissões na app da Meta**: no caso de utilização «Manage messaging & content on
   Instagram» têm de estar `instagram_basic`, `instagram_manage_comments` e
   `instagram_manage_messages` (já estão). Chega para o Instagram. Para responder também no
   Facebook é preciso o caso «Engage with customers on Messenger» (`pages_messaging`) e a
   variável `BOT_FACEBOOK` = `1`. Para funcionar com qualquer pessoa (e não só com quem tem
   papel na app), as permissões precisam de **Advanced Access**, e a app de ser publicada.
2. **Gerar de novo o token da página** com essas permissões e atualizar o Secret `FB_PAGE_TOKEN`
   (aqui e no Rega-WEB, se for o mesmo).
3. **No Instagram**: Definições → Privacidade → Mensagens → Ferramentas ligadas → permitir
   acesso às mensagens.
4. **Experimentar sem enviar**: Actions → responder → Run workflow, com «enviar» desligado.
5. **Ligar**: Settings → Secrets and variables → Actions → Variables → `BOT_ATIVO` = `true`.

O texto da mensagem está no topo de `scripts/responder.mjs`.
