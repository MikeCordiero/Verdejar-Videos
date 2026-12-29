# Efeitos sonoros dos vídeos

Os sons que o `scripts/audio.mjs` põe em **todos** os vídeos (clássico, cartoon e educativos).
São todos **CC0** (domínio público: uso comercial livre, sem créditos), de duas coleções:

- [SFX Kit by Wyzowl](https://github.com/wyzowl/sfx-kit), pelo pacote npm `@fastmotion/sfx` 0.7.0;
- `game-sound-effects` 0.2.6 (npm): só clips CC0 do Kenney, do OpenGameArt e do Freesound.

`sons.json` diz, para cada som, para que serve, o volume (`ganho`, em dB) e de onde veio
(`origem`). Os ficheiros estão todos ao mesmo nível (o mais alto a -20 dB), em mono, a 48 kHz.

- Escolhem-se sozinhos pelo que se diz e pela cena (as regras estão em `scripts/audio.mjs`).
- Uma fala pode mandar no seu som com o campo `som` (ver os manuais dos agentes).
- Todos mais altos ou mais baixos: `VOLUME` em `scripts/audio.mjs`. Um só: o `ganho` dele aqui.
- Ver a lista de um vídeo: `node scripts/audio.mjs saida/<pasta>` (com o `tempos.json` da voz).
- À mão: `SONS=nenhuns` faz o vídeo sem efeitos.
- Mais ou menos efeitos por vídeo: `CADA` e `DISTANCIA` em `scripts/audio.mjs`.
- Som novo: `node scripts/som-novo.mjs` (procura, apara, iguala e regista). Só sons CC0.
- Para banir um som: tirar daqui o `.flac` e a entrada no `sons.json` (e o nome base das regras de `audio.mjs`).
