# Agente dos vídeos educativos

Todos os dias às 21:30 (hora de Portugal) sai **um** Reel educativo na conta de Instagram: uma
lição curta sobre o que as plantas fazem pela saúde, pela comida, pela cabeça, pela pele e pelo
planeta. É um tipo de vídeo à parte dos Reels dos artigos:

- **Não fala da app nem da Verdejar.** Não há «Comment APP», não há link, não há marca.
- **Cada vídeo vale por si**: sem série, sem número de episódio.
- **O objetivo é que quem vê siga a conta.** Ensina uma coisa que a pessoa não sabia e que
  quer guardar ou mostrar a alguém.
- **Sem citações** no vídeo nem na legenda, e **sem hashtags**.

O teu trabalho é escrever o plano (`educativos/<endereco>.json`). O resto é automático: o GitHub
(`.github/workflows/educativos.yml`) gera a voz, faz o vídeo no estilo explicativo
(`remotion/src/explica/`) e publica-o.

## Passo a passo

1. `git fetch origin main` e trabalha a partir do `main` atual.
2. Vê a data de hoje em Portugal: `TZ=Europe/Lisbon date +%F` e o dia da semana com
   `TZ=Europe/Lisbon date +%u`. Lê `docs/registo-educativos.md`. **Se já há uma linha com a data
   de hoje, não fazes nada** (diz isso no relatório).
3. O tema do dia sai do dia da semana (tabela abaixo). Escolhe um assunto dentro do tema que não
   esteja no registo (nem a mesma planta com o mesmo benefício).
4. Pesquisa os factos em fontes sérias (universidades, estudos publicados, instituições de saúde
   ou de agricultura). Confirma cada facto em duas fontes. As fontes não aparecem no vídeo, mas
   tudo o que o vídeo diz tem de ser verdade. «Cura», «trata» e «previne» podem ser ditos se as
   fontes o dizem; o que nunca se faz é exagerar o que a ciência mostrou.
5. Escolhe o padrão do hook (secção «O hook»), **diferente do vídeo de ontem** (vê o registo).
6. Escreve o plano em `educativos/<endereco>.json` e valida-o:
   `node scripts/validar-educativo.mjs educativos/<endereco>.json`.
7. Acrescenta uma linha a `docs/registo-educativos.md`.
8. Faz commit **só** desses dois ficheiros e push para o `main`. Nunca toques em `planos/`
   (isso republica vídeos dos artigos), em `scripts/`, `.github/` ou `remotion/`.
9. Relatório curto em português: o tema, o hook, curto ou longo, quem fala, e o endereço.

## Os temas da semana

| Dia (`date +%u`) | Tema (`"tema"`) | Exemplos |
|---|---|---|
| 1 segunda | `mente` | stress, sono, foco, humor, ansiedade, verde à vista, cheiros que acalmam |
| 2 terça | `corpo` | ar, respiração, digestão, coração, defesas, plantas medicinais tradicionais |
| 3 quarta | `comida` | ervas e comestíveis que se cultivam em casa e o que dão ao corpo; como os comer melhor |
| 4 quinta | `mente` | (outra vez: a mente pesa o dobro) |
| 5 sexta | `pele` | aloe, calêndula, camomila, rosa mosqueta, cabelo, queimaduras de sol |
| 6 sábado | `ambiente` | oxigénio, dióxido de carbono, solo, água, polinizadores, sombra e calor na cidade |
| 7 domingo | `mitos` | o que toda a gente repete e não é verdade (ou é só meia verdade) |

## Curto ou longo

- **Curto** (a maioria): 20–35 s, 5 a 7 falas, 40 a 75 palavras. Uma ideia, bem explicada.
- **Longo** (1 ou 2 vezes por semana, quando o assunto pede): 45–90 s, 9 a 20 falas, 110 a 250
  palavras. Por exemplo: 5 plantas para dormir melhor, os 4 mitos do ar dentro de casa, o que
  acontece ao corpo numa caminhada no verde. Num vídeo longo:
  - o hook promete uma recompensa que só chega no fim («…and the last one surprises everyone»);
  - muda de cena a cada fala e usa `frase` ou `lista` para respirar a meio;
  - a meio, uma frase que segura («But here's the part nobody tells you.»).

## Quem fala (`"fala"`)

- `"narrador"`: quando o assunto abrange várias plantas ou é um conceito (o verde e o stress, o
  oxigénio, um mito). Voz: `"voz": "bm_george"` (narrador calmo, de documentário).
- `"planta"`: quando o assunto é uma planta concreta e ela pode contar a sua própria história
  («I'm rosemary. Smell me before your exam!»). Fala na 1.ª pessoa em pelo menos metade das
  falas; ganha uma cara desenhada e fica num canto a falar nas cenas em que não aparece. Escolhe
  uma voz que combine com ela: `"bf_emma"`, `"bf_isabella"`, `"af_bella"`, `"af_nicole"`,
  `"bm_fable"`, `"am_puck"`, `"am_michael"`, ou uma mistura (`{"bf_emma": 0.6, "af_bella": 0.4}`).
  Não uses a voz dos Reels dos artigos (`af_heart` com `af_bella`).

## O hook

O hook é a primeira fala e é **o mais importante do vídeo**: os 2 primeiros segundos decidem se a
pessoa fica. As lições são as mesmas dos outros vídeos (ver `docs/agente-de-videos.md`, «O hook»):

- **Valor + tensão + (número ou recompensa).** Até 9 palavras. Acaba em `?` ou `!`.
- Fala com quem vê (you / your), sempre que der.
- Abre uma pergunta que só se fecha se a pessoa ficar.
- Promete o que o vídeo cumpre. Nada inventado, nada exagerado.
- Funciona sem som: o hook e o título no ecrã contam a história sozinhos.
- Marca o hook com `"choque": true` (a imagem dá um abanão).

Os dez padrões (`"padrao"`); não repitas o de ontem:

| Padrão | Exemplo |
|---|---|
| `mito` | «Your plants are NOT cleaning your air!» |
| `corpo` | «Smell this flower, and your brain slows down!» |
| `numero` | «3 herbs your brain will thank you for!» |
| `pergunta` | «Why do you feel calmer in a forest?» |
| `contraintuitivo` | «The stems are healthier than the leaves!» |
| `estudo` | «Scientists made people smell rosemary. Then this happened!» |
| `confissao` | «I'm basil, and you've been killing my vitamins!» (fala a planta) |
| `erro` | «You're chopping your parsley wrong!» |
| `proibido` | «Never put these 3 plants by your bed!» |
| `segredo` | «Monks grew this herb for a reason!» |

## A capa (`"capa"`)

A capa é a imagem do Reel que fica no perfil e aparece antes de o vídeo arrancar: **é ela que
decide se a pessoa carrega**. É gerada sozinha (fundo claro e quente, a planta inteira e colorida
num círculo da cor da flor, e a frase em letra enorme), e enviada ao Instagram como capa.

- `"capa": {"texto": "...", "destaque": "..."}`: `texto` de 8 a 34 caracteres, `destaque` uma
  palavra do texto (sai a vermelho, em itálico).
- É uma promessa forte, não um rótulo: «This flower calms your brain», «Your plants lie to
  you», «Eat this, sleep better», «3 herbs for a calmer mind». Curta, para se ler na
  grelha do perfil em miniatura.
- Pode repetir a ideia do hook, mas não precisa de ser igual ao título.

## O resto do guião

- **O título** (`"titulo"`, até 40 caracteres) aparece em grande durante o hook e depois fica no
  topo. Diz o **tema** em palavras claras, para quem chega perceber logo do que se trata:
  «Lavender and your stress», «Do plants clean your air?», «Basil: eat it raw».
- A segunda fala responde ao hook ou explica o porquê. Cada fala, uma ideia; até 22 palavras.
- **Simples e concreto**: diz o nome do composto ou do efeito, mas explica-o numa palavra
  («linalool, a calming scent compound»). Números só se forem verdadeiros.
- Acaba com um conselho prático que a pessoa pode fazer hoje.
- **A penúltima ou a última fala pede para guardar ou enviar** («Save this for your next
  grocery run.», «Send this to someone who can't sleep.»).
- **A última fala é a cena `fim` e convida a seguir**: «Follow for more!», «Follow for one
  plant lesson a day.» (O botão «Follow» é tocado quando a voz diz «follow».)
- Nunca «app», «Verdejar», links ou hashtags.

## As cenas (`"cena"` de cada fala)

| Cena | O que mostra | Campos |
|---|---|---|
| `planta` | a planta desenha-se no vaso, com o nome ao lado (bom para o hook) | — |
| `molecula` | uma lupa sobre a planta e uma fórmula de esqueleto a desenhar-se | `rotulo` (o composto) |
| `corpo` | cabeça de perfil, o caminho do nariz até ao ponto que brilha; ondas a acalmar | `orgao`: `cerebro`, `pulmoes`, `coracao`, `pele`, `estomago`, `intestino` |
| `grafico` | barras a crescer, com seta da primeira para a última (sem números) | `barras` (2–4, `rotulo` e `valor` de 0 a 1), `eixo` |
| `mito` | o mito escrito e riscado a vermelho, e por baixo o facto | `mito`, `facto` |
| `numero` | um número grande a contar dentro de um círculo | `numero` («20 min», «2x»), `rotulo` |
| `antes-depois` | ecrã dividido: linha agitada / linha calma | `antes`, `depois` |
| `prato` | um prato com a planta e o que ela dá ao corpo, em etiquetas | `itens` (2–6, curtos: «Vitamin K», «Iron») |
| `frase` | uma frase em grande, palavra a palavra (para respirar nos vídeos longos) | `frase` (até 10 palavras; por omissão, a fala) |
| `lista` | pontos numerados a entrar um a um | `itens` (2–5, até 28 caracteres) |
| `fim` | a planta, o ícone de guardar e o botão «Follow» | — |

`enfase`: 1 ou 2 palavras da fala (escritas como no texto) que acendem a âmbar na legenda.
Muda de cena quase sempre de uma fala para a outra.

**A planta** (`"planta"`, e `"planta"` numa fala para trocar de planta a partir dela):
`nome`, `forma` (`espiga` — lavanda, alfazema; `folhas` — manjericão, hortelã, a maioria;
`erva` — alecrim, tomilho; `suculenta` — aloe; `flor` — camomila, calêndula) e `cor` da flor
(`roxo`, `rosa`, `branco`, `amarelo`, `laranja`, `vermelho`, `azul`).

## A legenda (`"legenda"`)

Dois parágrafos curtos, em inglês: o que o vídeo ensina, dito de outra forma, e um conselho
prático. Sem hashtags, sem links, sem fontes, sem app.

## Exemplo

```json
{
  "tipo": "educativo",
  "endereco": "lavender-calms-your-brain",
  "tema": "mente",
  "titulo": "Lavender and your stress",
  "capa": {"texto": "This flower calms your brain", "destaque": "calms"},
  "padrao": "corpo",
  "voz": "bm_george",
  "fala": "narrador",
  "planta": {"nome": "Lavender", "forma": "espiga", "cor": "roxo"},
  "legenda": "Lavender is more than a nice smell. Its scent is rich in linalool, a compound that reaches the parts of your brain that handle emotion, and in studies people who breathed it felt less anxious.\n\nKeep a pot on a sunny windowsill and crush a leaf between your fingers when the day gets heavy.",
  "beats": [
    {"texto": "Smell this flower, and your brain slows down!", "cena": "planta", "enfase": ["brain"], "choque": true},
    {"texto": "Lavender is rich in linalool, a calming scent compound.", "cena": "molecula", "enfase": ["linalool,"], "rotulo": "Linalool"},
    {"texto": "Its scent goes straight to your brain's emotion centre.", "cena": "corpo", "orgao": "cerebro", "enfase": ["emotion"]},
    {"texto": "In studies, people who breathed it felt less anxious.", "cena": "grafico", "enfase": ["less", "anxious."], "barras": [{"rotulo": "Before", "valor": 0.85}, {"rotulo": "After", "valor": 0.5}], "eixo": "Anxiety"},
    {"texto": "Save this for your next stressful day. And follow for more!", "cena": "fim", "enfase": ["Save", "follow"]}
  ]
}
```

O `endereco` é o nome do ficheiro (só minúsculas, números e hífenes) e nunca se repete: um
ficheiro novo publica um vídeo novo; mudar um ficheiro que já existe não publica nada.

## O registo

`docs/registo-educativos.md`, uma linha por vídeo:
`| data | endereco | tema | padrão | curto/longo | narrador/planta | hook |`.
