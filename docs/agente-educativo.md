# Agente dos vídeos educativos

Todos os dias às 20:00 (hora de Portugal) sai **um** Reel educativo na conta de Instagram: uma
lição curta sobre o que as plantas fazem pela saúde, pela comida, pela cabeça, pela pele e pelo
planeta. É um tipo de vídeo à parte dos Reels dos artigos:

- **Não fala da app nem da Verdejar.** Não há «Comment APP», não há link, não há marca.
- **Cada vídeo vale por si**: sem série, sem número de episódio.
- **O objetivo é que quem vê siga a conta.** Ensina uma coisa que a pessoa não sabia e que
  quer guardar ou mostrar a alguém.
- **Sem citações** no vídeo nem na legenda, e **sem hashtags**.

O teu trabalho são **dois ficheiros**: o plano (`educativos/<endereco>.json`) e as **cenas
ilustradas** (`remotion/src/ilustra/cenas/<endereco>.tsx`), um quadro desenhado de propósito para
cada fala. O resto é automático: o GitHub (`.github/workflows/educativos.yml`) gera a voz, faz o
vídeo e publica-o. O Miguel gostou muito deste estilo: é o de todos os educativos. Sem o ficheiro das
cenas o vídeo sai num estilo de reserva, mais pobre; isso só deve acontecer por acidente.

## Passo a passo

Os planos escrevem-se **com antecedência**: cada plano leva a `"data"` em que sai, e o GitHub
publica sozinho, às 20:00 de Portugal, o plano dessa data. Este passo a passo corre várias vezes
por dia (no fim de cada execução do agente dos artigos, e numa tarefa própria à tarde); cada
execução faz **no máximo um** vídeo (plano e cenas).

1. `git fetch origin main` e trabalha a partir do `main` atual (`git pull --rebase` se preciso).
2. Que dia falta? Vê a data e a hora em Portugal (`TZ=Europe/Lisbon date '+%F %H:%M'`). Os dias a
   cobrir são **hoje** (só se ainda não são 19:30) e os **dois dias seguintes**. Um dia está
   coberto se já há um ficheiro em `educativos/` com essa `"data"` (`grep -l '"data": "AAAA-MM-DD"'
   educativos/*.json`). Escolhe o **primeiro dia por cobrir**. Se estão todos cobertos, não fazes
   nada disto e passas ao passo 10. **Antes de escrever um plano novo**, vê se algum plano de hoje
   em diante ainda não tem cenas (`remotion/src/ilustra/cenas/<endereco>.tsx`): se houver, o teu
   trabalho desta vez é desenhá-las (passo 7), não escrever outro plano.
3. O tema sai do dia da semana **desse dia** (`TZ=Europe/Lisbon date -d AAAA-MM-DD +%u`; tabela
   abaixo). Lê `docs/registo-educativos.md` e escolhe um assunto dentro do tema que não esteja no
   registo (nem a mesma planta com o mesmo benefício).
4. Pesquisa os factos em fontes sérias (universidades, estudos publicados, instituições de saúde
   ou de agricultura). Confirma cada facto em duas fontes. **As fontes nunca aparecem**: nem no
   vídeo nem na legenda se fala de estudos, cientistas, universidades ou experiências (o
   validador recusa). Diz-se o facto, direto. Tudo o que o vídeo diz tem de ser verdade.
   «Cura», «trata» e «previne» podem ser ditos se as fontes o dizem; o que nunca se faz é
   exagerar o que a ciência mostrou.
5. Escolhe o padrão do hook (secção «O hook»), **diferente do vídeo do dia anterior** (vê o registo).
6. Escreve o plano em `educativos/<endereco>.json`, com `"data": "AAAA-MM-DD"` (o dia escolhido
   no passo 2), e valida-o: `node scripts/validar-educativo.mjs educativos/<endereco>.json`.
7. Desenha as cenas em `remotion/src/ilustra/cenas/<endereco>.tsx` (secção «As cenas
   ilustradas») e **vê-as com os teus olhos** antes de publicar (secção «Ver e corrigir»).
8. Acrescenta uma linha a `docs/registo-educativos.md` (a data é o dia em que sai).
9. Faz commit **só** desses três ficheiros e dos sons (secção «Os efeitos sonoros») (`Educativo AAAA-MM-DD: <título>`) e push para o
   `main`. Se o push for recusado por haver commits novos, `git pull --rebase origin main` e
   push outra vez. Nunca toques em `planos/` (isso republica vídeos dos artigos), em `scripts/`,
   `.github/`, nem no resto de `remotion/` (as peças comuns servem todos os vídeos; o que
   precisares de novo, desenha-o no ficheiro das tuas cenas).
10. **Garante que o vídeo de hoje sai.** O agendamento do GitHub falha às vezes noites inteiras.
    Se em Portugal são entre as 15:00 e as 23:30, há plano para hoje e ainda não saiu, lança tu o
    fluxo, que espera pelas 20:00 e nunca publica o mesmo duas vezes:
    - vê se já há uma execução a andar ou se o de hoje já saiu:
      `gh api 'repos/mikecordiero/verdejar-videos/actions/workflows/educativos.yml/runs?per_page=5' --jq '.workflow_runs[]|[.created_at,.event,.status]|@tsv'`
      e `gh api repos/mikecordiero/verdejar-videos/releases/tags/edu-<endereco> --jq .prerelease`
      (`false` = publicado). Se há uma `schedule` ou `workflow_dispatch` `in_progress`, não faças nada;
    - senão: `gh api -X POST repos/mikecordiero/verdejar-videos/actions/workflows/educativos.yml/dispatches -f ref=main -f 'inputs[esperar]=true'`.
11. Relatório curto em português: o dia, o tema, o hook, quem fala, o endereço, e se lançaste o fluxo.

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

## Longo, explicativo e prático

Os vídeos são **explicativos**, e o tamanho é o que o tema pede: **não há um número fixo**. O
validador só tem margens largas para travar o absurdo (6 a 28 falas, 60 a 320 palavras: mais ou
menos de 30 s a 2 min). Um tema simples dá um vídeo curto; um com mais para explicar e mais
exemplos, um longo. Mas **só com o essencial**: cada fala ensina uma coisa ou mostra-a na vida real; se
não serve a lição, sai. Nada de fontes, nada de enchimento, nada de repetir o que já se disse.

A estrutura, em três partes (`"secao"` na primeira fala de cada parte; aparece numa etiqueta
por baixo do título):

1. **O hook** (sem secção) e, logo a seguir, a resposta curta ao hook.
2. **Porque funciona** (`"secao": "Why it works"` ou «Why it matters», «What happens»): o
   mecanismo explicado de forma simples, em 2 a 4 falas. O composto ou o efeito com nome, e o que
   faz ao corpo, numa frase que qualquer pessoa entende («linalool, a calming scent compound»).
   Usa `molecula`, `corpo`, `antes-depois`, `prato`, `grafico`, `numero`.
3. **Na vida real** (`"secao": "In real life"`): **2 a 4 exemplos práticos do dia a dia**, cada
   um numa cena `exemplo`, com a situação concreta no `rotulo`: «Pasta night», «At your desk»,
   «Before bed», «After shopping», «On your windowsill», «Morning shower». Cada exemplo diz o
   que fazer, quando e como, com coisas que a pessoa tem em casa («Making pasta? Turn off the
   heat, then tear the leaves on top.»). Um erro comum desfeito (`mito`) cabe aqui.
4. **Experimenta** (`"secao": "Try this"`): o resumo em 2 ou 3 passos (`lista`), depois
   guardar/enviar e seguir (`fim`).

Para segurar até ao fim:
- o hook abre uma pergunta que só se fecha na parte prática;
- muda de cena a cada fala; uma `frase` a meio para respirar («Here's the whole trick, in
  three steps.»);
- uma frase que segura antes da parte prática («Now here's how to use it every day.»).

## Quem fala (`"fala"`)

- `"narrador"`: quando o assunto abrange várias plantas ou é um conceito (o verde e o stress, o
  oxigénio, um mito).
- `"planta"`: quando o assunto é uma planta concreta e ela pode contar a sua própria história
  («I'm rosemary. Smell me before your exam!»). Fala na 1.ª pessoa em pelo menos metade das
  falas, e aparece desenhada como personagem, com a `Cara` do kit e a boca a mexer.

**Proibido «Relax!», «Don't panic!» e parecidos** (o Miguel detesta; o validador recusa).

**A voz é sempre a mesma: `"voz": "af_heart"`** (feminina, americana, suave e natural; decisão do
Miguel, o validador exige-a). O ritmo e o tratamento do som são automáticos. Escreve em inglês
simples e com pontuação normal: é ela que dá a entoação. Um nome que se leia mal corrige-se com
`"pronuncia": {"Echeveria": "etch uh VEER ee uh"}`.

## Os efeitos sonoros

O Miguel aprovou-os com uma regra: **usar, mas sem exagerar**. São automáticos e poucos (em média um a
cada 5 s, no máximo, sem dois colados): um impacto na palavra forte do hook, o som do que se diz (água,
tesoura, terra…), uma passagem onde muda a parte do vídeo, notas na `lista` e sons próprios no fim.
Podes escolher o som de uma fala com `som`:

- `"som": "tesoura"` toca no princípio da fala; `"som": {"som": "gota", "em": "water"}` toca quando
  se diz essa palavra (tem de estar no texto); `[]` deixa a fala só com a voz.
- No máximo 2 por fala, e em 1 a 3 falas do vídeo; só onde a imagem o mostra. Os que escolhes contam
  para o total, por isso tiram lugar aos automáticos. Numa fala séria (saúde, medicamentos), nada de sons cómicos.
- Sons: `impacto` (a palavra forte do hook) · `suspense` (antes de uma revelação (acaba na palavra)) · `brilho` (sol, luz, magia) · `certo` (boa notícia, o gesto certo) · `errado` (erro, perigo, mito) · `ding` (uma ideia, um número) · `murchar` (planta a murchar, algo que falha) · `crescer` (planta a crescer) · `toque` (dedo no telemóvel) · `mensagem` (chega uma mensagem) · `enviar` (partilhar) · `guardar` (guardar o vídeo) · `seguir` (seguir a conta) · `gota` (gotas) · `chape` (água a mais) · `agua` (regar, deitar água, chá ou azeite) · `bolhas` (ferver, chá, sopa) · `fritar` (frigideira) · `tesoura` (cortar, podar) · `folhas` (folhas, ervas, salada) · `terra` (terra, vaso, raízes) · `coracao` (coração, sangue) · `vento` (frio, corrente de ar, respirar) · `passaros` (manhã, primavera, rua) · `abelha` (abelhas) · `gato` (gato) · `gelo` (gelo, frigorífico) · `vidro` (copo, frasco, tampa) · `pagina` (calendário, livro) · `relogio` (minutos, esperar) · `interruptor` (candeeiro, desligar) · `cadeado` (preso, fechado) · `moeda` (dinheiro, poupar) · `lapis` (escrever, lista) · `foto` (fotografia) · `faca` (cortar legumes na tábua) · `mastigar` (comer, trincar) · `beber` (beber, golo) · `suspiro` (respirar, relaxar) · `mocho` (noite, sono) · `grilos` (noite de verão, silêncio) · `chuva` (chuva) · `mar` (mar, calma) · `floresta` (árvores, natureza) · `galinha` (humor) · `ra` (humidade, humor) · `fosforo` (acender, lume) · `fogueira` (lume, inverno) · `porta` (abrir, entrar) · `frigorifico` (abrir o frigorífico) · `borrifar` (borrifador, humidade) · `ramo` (partir um ramo) · `tacho` (tacho, panela) · `prato` (loiça, mesa posta) · `tambor` (antes de uma revelação) · `fanfarra` (número um de um top) · `mola` (humor, algo que salta). (A lista atual está sempre em `assets/sons/sons.json`.)

**Em cada vídeo, uma experiência** (o Miguel quer que vás adicionando e experimentando sons):
1. Vê as últimas linhas de `docs/registo-de-sons.md`. O que o Miguel lá disse que não gosta, não se usa.
2. Escolhe **um** momento do vídeo em que um som concreto faça sorrir ou perceber melhor a imagem, e
   põe-lhe um `som` que não esteja nas últimas 5 linhas.
3. Mais ou menos uma vez por semana, junta à biblioteca um som que ainda não haja:
   `node scripts/som-novo.mjs --procurar owl` e depois `node scripts/som-novo.mjs mocho-2 owl-2 "noite, sono"`
   (nome igual com `-2`, `-3`… = variante, que o automático passa a usar). Se o comando falhar (rede ou
   `ffmpeg`), segue com os que há.
4. Acrescenta uma linha ao registo e leva no commit `docs/registo-de-sons.md` e, se juntaste algum, `assets/sons/`.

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
| `desafio` | «Try this for one week and watch your sleep!» |
| `confissao` | «I'm basil, and you've been killing my vitamins!» (fala a planta) |
| `erro` | «You're chopping your parsley wrong!» |
| `proibido` | «Never put these 3 plants by your bed!» |
| `segredo` | «Monks grew this herb for a reason!» |

## A capa (`"capa"`)

A capa é a imagem do Reel que fica no perfil e aparece antes de o vídeo arrancar: **é ela que
decide se a pessoa carrega**. É gerada sozinha a partir da **primeira cena**, no fim do hook, com a
frase em letra enorme por cima. Por isso a primeira cena, nesse instante, tem de ser bonita, ter
contraste e não ser toda da mesma cor (uma capa toda verde já saiu mal: não teve visualizações).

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
- A segunda fala responde ao hook. Cada fala, uma ideia; até 22 palavras.
- **Simples e concreto**: diz o nome do composto ou do efeito, mas explica-o numa palavra
  («linalool, a calming scent compound»). Números só se forem verdadeiros.
- **Exemplos da vida prática** são obrigatórios (pelo menos 2 cenas `exemplo`): o que a pessoa
  pode fazer hoje, em casa, com o que tem.
- **A penúltima ou a última fala pede para guardar ou enviar** («Save this for your next
  grocery run.», «Send this to someone who can't sleep.»).
- **A última fala é a cena `fim` e convida a seguir**: «Follow for more!», «Follow for one
  plant lesson a day.» (O botão «Follow» é tocado quando a voz diz «follow».)
- Nunca «app», «Verdejar», links ou hashtags.

## As cenas ilustradas

Lê primeiro, inteiros, os dois exemplos feitos: `cenas/red-cabbage-microgreens-vitamin-c.tsx`
(narrador) e `cenas/beetroot-relaxes-your-blood-vessels.tsx` (fala a planta). É esse o nível.
O ficheiro exporta por omissão a lista das cenas, **uma por fala, pela mesma ordem**:

```tsx
const Hook: Cena = ({ b, t, w }) => (            // b: a fala; t: segundos do vídeo; w('sleep'): quando a palavra é dita
  <Cam de={[540, 1130, 1.9]} a={[540, 1010, 1.05]} k={pr(t, 0.6, 2)} t={t}>   {/* [x, y, zoom] do ponto olhado */}
    <Mesa modo="sol" t={t} cor={DAMASCO} parede="#D9805A" /><Raios t={t} />
    <g transform="translate(540 1500)"><PlantaVaso forma="espiga" cor="roxo" t={t} s={1.5} /></g>
    <Selo x={840} y={760} k={mo(t, w('sleep'))} tipo="sim" />
  </Cam>
);
const cenas: Cena[] = [Hook, …];
export default cenas;
```

**O kit** (importa, não copies):
- `palco.tsx`: `Cam` (a câmara), `Fundo` (gradiente; o `id` tem de ser único), `Mesa` (janela
  `sol`/`neve`/`tarde`, cortinas `DAMASCO`/`AMEIXA`, tampo), `Azulejo`, `Painel` (resumo em 3),
  `Medalhao`, `Ficha` (composto: NO₃, Fe), `Guardar` (`guardar`/`enviar`), `Seguir`.
- `plantas.tsx`: `PlantaVaso`, `Planta` (formas `folhas`, `erva`, `espiga`, `suculenta`, `flor`),
  `Folha`, `Vaso`, `Cara` + `boca(b, t)` (a planta que fala), `Pessoa`.
- `arte.tsx`: `Rebento`, `Campo`, `Tabuleiro`, `OrbeC`, `Janela`, `Cortina`, `Tampo`, `Raios`, `Po`,
  `Selo`, `Etiqueta`, `MaoPinca`, `Tesoura`, `Jarro`, `Gata`, `Couve`; e o tempo: `pr(t, início,
  duração)` 0→1 suave, `mo` com ressalto, `cl` (limita), `lerp`, `rng` (acaso fixo; nunca `Math.random`).

**As regras do estilo:**
- **Cada fala, um quadro novo que mostra literalmente o que se diz**, no momento em que se diz
  (usa `w('palavra')`). Algo acontece sempre: cresce, cai, abre, enche, corta-se, muda de cor.
- **A câmara nunca para**: abre a partir de um pormenor, aproxima, desliza.
- Cenários completos e variados (cozinha, quarto, janela, dentro da terra, dentro do corpo, dia,
  noite, neve). Muda a cor dominante de um quadro para o outro.
- Desenho rico: gradientes com volume, contorno escuro fino da cor do objeto (nunca preto), um
  brilho branco, sombra no chão (`url(#sombra)`), nervuras nas folhas, plantas densas. As plantas do
  tema têm de se reconhecer: se o kit não a tem, desenha-a.
- **As zonas**: legendas entre y=250 e y=450 (deixa livre); o importante entre x=80 e x=1000, y=520
  e y=1650; abaixo disso fica a interface do Instagram.
- Pouco texto no quadro: só etiquetas de 1 a 3 palavras. Um `Selo` certo/errado quando se compara.
- O resumo usa três `Painel`; o fim usa `Mesa modo="tarde"`, a planta, a `Gata`, `Guardar` e `Seguir`.
- Nada de marcas, app, ou imitar personagens conhecidas.

**Ver e corrigir** (obrigatório):

```bash
(cd remotion && npm ci && npx tsc --noEmit)
node scripts/previas-ilustra.mjs <endereco>            # dois fotogramas por fala + a capa
node scripts/previas-ilustra.mjs <endereco> 3.2 14.5   # só estes segundos
```

Se faltar o Chrome, aponta `REMOTION_CHROME` para o `chrome-headless-shell` que está em
`/opt/pw-browsers/`. Abre com o Read as folhas em `saida/<endereco>/previas/` e olha a sério: há
algo cortado, sobreposto, a flutuar, com mau contraste ou que não se percebe? A planta parece a
planta? A capa dá vontade de carregar? Corrige e volta a ver, até estar ao nível dos exemplos. A
pasta `saida/` não vai para o repositório.

## A cena de reserva (`"cena"` de cada fala)

Cada fala leva também uma `"cena"` do estilo antigo: só é usada se as cenas ilustradas falharem, mas o
validador exige-a.

| Cena | O que mostra | Campos |
|---|---|---|
| `planta` | a planta desenha-se no vaso, com o nome ao lado (bom para o hook) | — |
| `exemplo` | um sítio da vida real desenhado à linha, com a planta lá e a situação escrita por cima | `local`: `secretaria`, `cama`, `cozinha`, `janela`, `banho`, `rua`, `sala`; `rotulo` (até 24 caracteres: «Pasta night») |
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

`secao` (em qualquer cena, até 20 caracteres): começa uma parte nova do vídeo; a etiqueta fica
até à próxima secção.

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
  "endereco": "basil-add-it-last",
  "data": "2026-12-15",
  "tema": "comida",
  "titulo": "Basil: you're cooking it wrong",
  "capa": {"texto": "You're cooking basil WRONG", "destaque": "WRONG"},
  "padrao": "erro",
  "voz": "af_heart",
  "fala": "narrador",
  "planta": {"nome": "Basil", "forma": "folhas"},
  "legenda": "Basil's flavour lives in delicate oils in its leaves, and heat breaks them down fast. That's why basil cooked for twenty minutes tastes of almost nothing.\n\nTear it over your pasta after the heat is off, keep a bunch in a glass of water on the counter, and pinch the tips of your plant so it grows bushy.",
  "beats": [
    {"texto": "You've been cooking basil wrong your whole life!", "cena": "planta", "enfase": ["wrong"], "choque": true},
    {"texto": "Its flavour lives in tiny oils inside the leaves, like linalool and eugenol.", "cena": "molecula", "rotulo": "Aroma oils", "enfase": ["oils"], "secao": "Why it matters"},
    {"texto": "Heat breaks those oils down fast. Long cooking leaves it flat.", "cena": "antes-depois", "antes": "Cooked 20 min", "depois": "Added at the end", "enfase": ["fast."]},
    {"texto": "Fresh leaves also bring vitamin K and antioxidants.", "cena": "prato", "itens": ["Vitamin K", "Antioxidants", "Aroma"], "enfase": ["Fresh"]},
    {"texto": "Making pasta? Turn off the heat, then tear the leaves on top.", "cena": "exemplo", "local": "cozinha", "rotulo": "Pasta night", "enfase": ["tear"], "secao": "In real life"},
    {"texto": "Bought a bunch? Stand it in a glass of water, like flowers.", "cena": "exemplo", "local": "janela", "rotulo": "After shopping", "enfase": ["water,"]},
    {"texto": "But don't put it in the fridge. The cold turns the leaves black.", "cena": "mito", "mito": "Basil keeps best in the fridge", "facto": "Cold turns it black", "enfase": ["black."]},
    {"texto": "Growing your own? Pinch off the tips, and it grows bushier.", "cena": "exemplo", "local": "janela", "rotulo": "On your windowsill", "enfase": ["bushier."]},
    {"texto": "Here's the whole trick, in three steps.", "cena": "frase", "frase": "The whole trick, in three steps", "enfase": ["three"], "secao": "Try this"},
    {"texto": "Add it last, keep it out of the cold, and pinch the tips.", "cena": "lista", "itens": ["Add it last", "Keep it out of the cold", "Pinch the tips"], "enfase": ["last,"]},
    {"texto": "Save this for your next pasta night. And follow for more!", "cena": "fim", "enfase": ["Save", "follow"]}
  ]
}
```

O `endereco` é o nome do ficheiro (só minúsculas, números e hífenes) e nunca se repete: um
ficheiro novo publica um vídeo novo (na sua `"data"`); mudar um ficheiro que já saiu não publica
nada. Um plano ainda por sair pode ser corrigido até às 19:30 do seu dia.

## O registo

`docs/registo-educativos.md`, uma linha por vídeo:
`| data | endereco | tema | padrão | palavras | narrador/planta | hook |`.
