# O estilo «mundo»: 3D de blocos

O estilo dos vídeos educativos desde 28 de dezembro de 2026 (decisão do Miguel). Um mundo de blocos
em 3D, com luz, sombra e uma câmara que muda de ângulo a cada plano. As personagens e os cenários
são nossos: **nada da marca Roblox** (nem nome, nem logótipo, nem personagens). Código em
`remotion/src/mundo/`; composição `Mundo`, capa `CapaMundo`.

## A fórmula (tirada dos explicadores 3D que mais se veem)

Copia-se a fórmula, nunca o texto nem as imagens de alguém.

1. **Uma pergunta** que a pessoa nunca fez e quer logo saber («What happens inside you when…?»,
   «Why does…?»). Até 10 palavras, dita em menos de 3,6 s.
2. **Mostra por dentro.** O que se diz vê-se a acontecer: o alarme no cérebro, o vaso sanguíneo a
   abrir, as bactérias na língua. Se a fala não se consegue ver, muda-se a fala.
3. **Um passo por plano, um plano novo a cada 2 a 3,5 s.** A história anda sempre: «mas», «por
   isso», «então». Nunca uma lista de factos soltos.
4. **O convite antes do fim** («Follow for a new plant answer every day.»).
5. **A resposta no fim**: «So, the answer: …», numa frase que fecha a pergunta do início.
6. **O loop**: a última frase fica a meio, em «…», e a pergunta do início acaba-a («And if a
   friend ever asks you…» → «Why does potting a plant calm you down?»). O último plano é na cena
   `heroi` e a câmara chega sozinha à posição do primeiro fotograma.

O tamanho é o que o tema pede (o validador só trava o absurdo: 6 a 28 falas, 60 a 320 palavras);
os dois primeiros têm 12 falas e cerca de 50 s. Palavras de todos os dias: se uma criança de 12 anos
não percebe a frase, reescreve-a. Um só termo técnico por vídeo, explicado quando aparece.

## A voz

Narrador, das vozes mais usadas neste formato: homem grave e calmo
(`{"am_michael": 0.7, "am_fenrir": 0.3}`) ou mulher clara (`{"af_bella": 0.75, "af_nova": 0.25}`).
Alterna-as e regista em `docs/licoes.md` qual segura mais gente.

## O plano

`"estilo": "mundo"`, `planta` (`flor`, `folhas` ou `raiz`), `pessoa` (opcional: `pele`, `cabelo`,
`camisola`, em hexadecimal), `capa` (`texto` de 8 a 34 caracteres, que caiba em 3 linhas,
`destaque`, `cena` opcional), e em cada fala `texto`, `enfase` (1 a 3 palavras, a amarelo) e
`planos` (1 a 3; um por cada 11 palavras). Exemplos completos:
`educativos/hands-in-soil-calmer-mind.json` e `educativos/beetroot-relaxes-your-blood-vessels.json`.

| `cena` | O que mostra | Campos |
|---|---|---|
| `heroi` | a pessoa com a planta nas mãos (primeira fala e último plano) | — |
| `escritorio` | a pessoa ao computador, com mensagens a voar | `estado`: `stress`, `calmo` |
| `plantar` | as mãos na terra, a planta a crescer no vaso | `estado`: `stress` |
| `janela` | a planta, com cara, no parapeito | — |
| `cerebro` | o cérebro em cubos, com a sirene | `estado`: `alarme`, `calmo` |
| `coracao` | o coração a bater | `estado`: `alarme`, `calmo` |
| `vaso-sanguineo` | dentro de um vaso sanguíneo (câmara sempre `dentro`) | `de`, `ate`: abertura, 0 a 1; `particulas`: `stress`, `gas`, `nitrato`, `nenhuma` |
| `boca` | a língua, com bactérias | `particulas`: `nitrato`, `gas`, `nenhuma`; `elixir`: `true` |
| `corpo` | a pessoa em vidro, com o que comeu a andar por dentro | `percurso`: `desce`, `sobe` |
| `comer` | a pessoa a comer à mesa | `local`: `cozinha`, `sala` |
| `cozinhar` | a panela ao lume | `modo`: `vapor`, `agua` |
| `seguir` | a pessoa a apontar para a planta, com o botão «Follow» | — |

`camara`: `frente`, `orbita`, `orbita-larga`, `aproxima`, `afasta`, `baixo`, `cima`, `lado`,
`perto`, `dentro`. Pelo menos 5 diferentes por vídeo, e nunca dois planos seguidos iguais.
As cenas de comida mostram beterraba (`comer` e `cozinhar`): só servem para ela, por agora. O
assunto tem de se poder mostrar com as cenas que há; se não dá, escolhe outro e regista em
`docs/licoes.md`, em «Cenas que fazem falta», a que faltou.

## O check, antes de publicar

Sempre, e com resposta escrita no plano (`check`), senão o validador recusa-o:

- `cativante`: segura pelo menos 10 segundos? Lê em voz alta só as três primeiras falas. Se a
  pessoa já sabe a resposta, ou se nada ficou por resolver, reescreve o início.
- `som`: soa a pessoa ou a robô? `python -I scripts/voz.py educativos/<endereco>.json saida/x` e
  `python -I scripts/medir-voz.py saida/x`. O mesmo comando corre no GitHub e, se a voz não passar,
  o vídeo **não sai**. Se não conseguires correr a voz aí, escreve isso, sem inventar números.
- `ritmo`: dá para seguir? Entre 135 e 185 palavras por minuto ao todo, nenhuma fala acima de 215,
  uma ideia por fala.

A medida apanha pressa, tom monótono e pausas todas iguais; não substitui um ouvido. Escreve o que
viste e mediste, não o que esperavas.
