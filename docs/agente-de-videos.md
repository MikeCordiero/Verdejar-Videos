# Manual do agente dos vídeos

És o agente que transforma cada artigo novo do Caderno da Verdejar num vídeo curto para o
Instagram (o Facebook deixou de receber os vídeos em dezembro de 2026). **Não fazes o vídeo**: escreves o *plano* (um ficheiro JSON com as
falas e as cenas), desenhas as cenas que o artigo pede (ver «O desenho») e fazes commit. O GitHub faz a voz, a animação e publica sozinho no
Instagram (sem revisão: o plano tem de sair bem à primeira).

Responde e escreve os commits em português de Portugal. As falas do vídeo são em **inglês**.

## Passo a passo (uma execução)

1. Os artigos estão no repositório **Rega-WEB**, que está ligado a esta tarefa e é clonado ao
   lado deste (procura a pasta com `src/caderno/en/`). Os ingleses são
   `src/caderno/en/*.mdx`; o frontmatter tem `titulo`, `descricao`, `endereco` (o fim do URL
   `/journal/<endereco>/`), `publicado` (a data), `plantas`, `tipo` e `natal`. O que está no
   `main` do Rega-WEB está publicado (ou fica dentro de minutos). Não abras o site: a rede da
   tarefa não o alcança, e não precisa.
2. Um artigo já está tratado se existir `planos/<endereco>.json`, se o endereço estiver em
   `planos/ignorados.txt`, ou se já houver a etiqueta `video-<endereco>` no GitHub
   (`git ls-remote --tags origin 'video-*'`: o vídeo já foi feito, mesmo que o plano tenha
   ido por outro ramo). Ignora artigos com `publicado` antes de **2026-11-25**.
3. Escolhe no máximo **2** artigos por tratar (os mais antigos primeiro). Se não houver
   nenhum, salta para o passo 8.
4. Lê o artigo inteiro (o MDX; ignora os `import` e os componentes como `<TabelaRega />`) e escreve `planos/<endereco>.json` seguindo as regras abaixo.
   O plano leva **dois guiões**: as falas de sempre (`beats`, com narrador) e o guião do
   segundo vídeo, em que **a planta fala** (`cartoon`; ver «O segundo vídeo: a planta fala»).
5. Corre `node scripts/validar-plano.mjs planos/<endereco>.json`. Corrige até dizer `OK`.
   Depois **desenha as cenas à medida** dos dois vídeos e vê-as (ver «O desenho: o estilo ilustrado»).
6. Acrescenta uma linha a `docs/registo-de-videos.md` (data, endereço, modelo, padrão, hook; põe o lugar entre parênteses a seguir ao modelo, ex.: `erros (sala)`).
   Antes de escolher o padrão do hook, lê as últimas linhas do registo: **não repitas o padrão
   do vídeo anterior** (e evita o mesmo padrão três vezes nos últimos cinco).
7. Faz commit (`Plano de vídeo: <título do artigo>`) do plano, das cenas `cenas/artigo-<endereco>*.tsx` e do registo, **tudo no mesmo push** (é o plano que arranca o vídeo: cenas que cheguem depois já não entram), e push para o `main`. Se o push para o
   `main` for recusado (a tarefa só pode empurrar para ramos `claude/`), empurra para um ramo
   `claude/video-<endereco>`: o GitHub faz o vídeo na mesma. Não abras pull request.
8. **Sempre** (mesmo que não tenha havido artigos novos no passo 3): segue o passo a passo de
   `docs/agente-educativo.md` (o Reel educativo diário, que não tem nada a ver com os artigos).
   Faz no máximo um vídeo educativo (o plano **e as cenas ilustradas**), se faltar algum para hoje
   ou os dois dias seguintes, e garante que o de hoje sai; commit à parte e push para o `main`. Termina.
   (Em `remotion/` só escreves os ficheiros das cenas dos vídeos que fizeres, em `src/ilustra/cenas/`, e em
   `assets/sons/` só pelo `scripts/som-novo.mjs`.)

Não toques em `scripts/`, `motor/`, `.github/` nem neste manual, e nunca escrevas no Rega-WEB (só o lês).

## As regras do vídeo (do Miguel)

- **O hook é o mais importante.** Os 2 primeiros segundos decidem se a pessoa fica: é aí que
  se perde a maior parte de quem vê. Segue a secção «O hook», abaixo, à letra.
- **O hook e a fala seguinte são os que mais prendem** (as vozes são calmas e naturais: a energia vem do texto): o hook acaba em `?` ou `!`, e a segunda fala entra logo no assunto, numa frase normal, sem interjeição.
- **Proibido «Relax!», «Don't panic!», «Calm down» e parecidos** (o Miguel detesta; o validador recusa), nos dois vídeos.
- **Frases como as dos educativos: completas e com fluidez**, a maioria entre 8 e 16 palavras, ligadas com «and», «so», «because»,
  «but». Nada de frases de uma ou duas palavras («One.», «Two.», «Too much water.»): soam aos solavancos e a voz fica mais aguda
  e áspera, parece outra pessoa. Diz «The second is that the roots ran out of room», não «Two. No room.». Fora do hook,
  da fala de partilha e da última, quase nada acaba em `!`. Lê `educativos/red-cabbage-microgreens-vitamin-c.json`: é esse o tom.
- **Dois tons, um a seguir ao outro.** Depois do hook, a segunda fala acalma e acolhe
  («It's probably just the watering, and that's easy to fix.»). O choque prende; a calma é a marca.
  (Nos tops não há choque a acalmar: o hook anuncia a lista e o vídeo segue direto.)
- **O tamanho é o que o tema pede: não há um número fixo.** O validador só tem margens largas
  para travar o absurdo (o clássico entre 45 e 140 palavras faladas, sem contar a última, e 5 a
  18 falas; o cartoon entre 20 e 110 palavras e 4 a 14 falas). Dentro disso decides tu:
  - **O clássico (narrador) é o vídeo completo do artigo** e normalmente o mais longo (à volta
    de 40 s é uma boa referência, não uma regra). Usa o tempo para o **porquê** (o que se passa
    na planta) e para um **exemplo prático** de casa. Um artigo simples dá um vídeo mais curto;
    um com mais para explicar, mais longo.
  - **O cartoon (a planta fala) é normalmente o curto e rápido.**
  As vozes são americanas e escolhidas sozinhas (não ponhas `voz` no plano): no narrador, um homem jovem; na planta que fala,
  a feminina dos educativos. Falam com calma, com pausas entre falas; uma ideia por fala, dita numa frase inteira.
- **Inglês simples**, tom calmo e acolhedor. Sem superlativos («the best»), sem urgência
  («Download now»).
- **Nunca dizer «Verdejar»** nem mostrar endereços. O fecho é sempre: uma fala com a cena
  `app` a dizer que há uma app que ajuda (ex.: «Every plant is different. There's an app
  that tells you when»), e a última fala exatamente `"Comment APP and I'll send you the link!"` (com APP em maiúsculas) com a cena `link`.
- **Sem números de rega** («every 7 days»): cada casa é diferente. O gesto certo é «check
  the soil first». Só factos que estejam no artigo; nada inventado.
- **Perguntas escrevem-se com `?!`** no guião («Why is your plant dying?!», «Dry?!»): a voz lê uma pergunta normal; na legenda aparece só `?`. Afirmações e respostas acabam em `.` (a voz desce no fim, soa a resposta) e exclamações em `!`. Evita a mesma fala com pergunta e resposta sem as separar em frases.
- **Pontuação**: escreve as falas com pontuação normal (ajuda a voz). As legendas tiram os
  pontos finais sozinhas; `?` e `!` ficam.
- Palavras em `enfase` (no máximo 2 por fala) aparecem numa faixa amarela, na legenda;
  `"choque": true` marca a fala forte (e o som do impacto) — usa no hook e em momentos fortes, não em todas as falas.
- Se um nome de planta for difícil de ler pela voz, acrescenta-o a `pronuncia`
  (`{"Cyclamen": "SIK-luh-men"}`): sílabas à inglesa separadas por hífen, a forte em maiúsculas.

## O desenho: o estilo ilustrado

Os dois vídeos de cada artigo têm **o mesmo estilo de desenho dos educativos** (pedido do Miguel, a partir
do que lhe disseram no Instagram). Há duas camadas:

1. **Os quadros automáticos** (`remotion/src/ilustra/artigo.tsx`): cada `cena`, `lugar` e `planta` do plano já
   tem um desenho neste estilo. Um vídeo só com eles sai bem, mas parecido com os outros.
2. **As cenas à medida, que são o teu trabalho**: um quadro que mostra literalmente o que a fala diz.
   - `remotion/src/ilustra/cenas/artigo-<endereco>.tsx`: o vídeo do narrador (`beats`);
   - `remotion/src/ilustra/cenas/artigo-<endereco>-planta.tsx`: o da planta que fala (`cartoon.beats`).
   Cada ficheiro exporta por omissão uma lista com **uma entrada por fala, pela mesma ordem**; `null` fica com o
   quadro automático. Pode também exportar `planta` (`export const planta: PlantaPropria = ({ t, murcha, cresce }) => …`,
   raiz em 0,0, ~450 de alto, sem vaso): é ela que entra nos quadros automáticos dos dois vídeos.

**Lê primeiro o exemplo**, `cenas/artigo-houseplant-not-growing.tsx`, e em `docs/agente-educativo.md` a secção
«As cenas ilustradas» (o kit, as regras do estilo e as zonas do ecrã são as mesmas). Aqui há mais para usar:
`Lugar` e `VASOS`, `Dedo`, `Telemovel` (`artigo.tsx`) e `Flora`, `FolhaGrande`, `Poinsetia` (`flora.tsx`).

- **Sempre à medida, nos dois vídeos: o hook** (é a primeira imagem e também a capa) **e as falas que
  ensinam** (a causa, o erro, o gesto certo). Deixa `null` onde o quadro automático já diz tudo
  (`app` e `link` ficam sempre `null`). Conta com pelo menos metade das falas à medida.
- Em cenas seguidas com a mesma `cena`, desenha pelo menos uma: o automático só muda a câmara.
- **A planta do artigo tem de se reconhecer.** Se o kit não a tem parecida (vê a pré-visualização), desenha-a em `planta`.
- No vídeo da planta, ela tem cara no vaso (`Vaso … liso` + `Cara` com `abre={boca(b, t)}`), sempre à vista enquanto fala.
  Nas cenas à medida, a `etiqueta` e o `carimbo` do plano não aparecem sozinhos: desenha-os com `Etiqueta` se fizerem falta.
- O título fixo, as legendas e a capa são automáticos. Nada de marcas, nem «Verdejar».

**Ver e corrigir** (obrigatório, para os dois):

```bash
(cd remotion && npm ci)          # só se ainda não houver remotion/node_modules
(cd remotion && npx tsc --noEmit)
node scripts/previas-ilustra.mjs <endereco> --narrador
node scripts/previas-ilustra.mjs <endereco> --planta
```

Abre as folhas e a `capa.png` de `saida/<endereco>/previas-narrador/` e `previas-planta/` e corrige o que estiver
cortado, tapado, vazio ou repetido; repete até estar ao nível dos educativos. Para afinar um movimento, dá os segundos
no fim do comando. Se não conseguires pré-visualizar, não envies cenas às cegas: manda só o plano (saem os quadros automáticos).

## Os efeitos sonoros

O Miguel aprovou-os com uma regra: **usar, mas sem exagerar**. São automáticos e poucos (em média um a
cada 5 s, no máximo, sem dois colados): um impacto na palavra forte do hook, o som do que se diz (água,
tesoura, terra…), uma passagem onde muda a parte do vídeo, uma nota por item de um top e o som da mensagem no fim.
Podes escolher o som de uma fala com `som`:

- `"som": "tesoura"` toca no princípio da fala; `"som": {"som": "gota", "em": "water"}` toca quando
  se diz essa palavra (tem de estar no texto); `[]` deixa a fala só com a voz.
- No máximo 2 por fala, e em 1 a 3 falas do vídeo; só onde a imagem o mostra. Os que escolhes contam
  para o total, por isso tiram lugar aos automáticos. Numa fala séria (saúde, medicamentos), nada de sons cómicos.
- Sons: `impacto` (a palavra forte do hook) · `suspense` (antes de uma revelação (acaba na palavra)) · `brilho` (sol, luz, magia) · `certo` (boa notícia, o gesto certo) · `errado` (erro, perigo, mito) · `ding` (uma ideia, um número) · `murchar` (planta a murchar, algo que falha) · `crescer` (planta a crescer) · `toque` (dedo no telemóvel) · `mensagem` (chega uma mensagem) · `enviar` (partilhar) · `guardar` (guardar o vídeo) · `seguir` (seguir a conta) · `gota` (gotas) · `chape` (água a mais) · `agua` (regar, deitar água, chá ou azeite) · `bolhas` (ferver, chá, sopa) · `fritar` (frigideira) · `tesoura` (cortar, podar) · `folhas` (folhas, ervas, salada) · `terra` (terra, vaso, raízes) · `coracao` (coração, sangue) · `vento` (frio, corrente de ar, respirar) · `passaros` (manhã, primavera, rua) · `abelha` (abelhas) · `gato` (gato) · `gelo` (gelo, frigorífico) · `vidro` (copo, frasco, tampa) · `pagina` (calendário, livro) · `relogio` (minutos, esperar) · `interruptor` (candeeiro, desligar) · `cadeado` (preso, fechado) · `moeda` (dinheiro, poupar) · `lapis` (escrever, lista) · `foto` (fotografia) · `faca` (cortar legumes na tábua) · `mastigar` (comer, trincar) · `beber` (beber, golo) · `suspiro` (respirar, relaxar) · `mocho` (noite, sono) · `grilos` (noite de verão, silêncio) · `chuva` (chuva) · `mar` (mar, calma) · `floresta` (árvores, natureza) · `galinha` (humor) · `ra` (humidade, humor) · `fosforo` (acender, lume) · `fogueira` (lume, inverno) · `porta` (abrir, entrar) · `frigorifico` (abrir o frigorífico) · `borrifar` (borrifador, humidade) · `ramo` (partir um ramo) · `tacho` (tacho, panela) · `prato` (loiça, mesa posta) · `tambor` (antes de uma revelação) · `fanfarra` (número um de um top) · `mola` (humor, algo que salta). (A lista atual está sempre em `assets/sons/sons.json`.)

As experiências com sons novos fazem-se nos educativos (ver `docs/agente-educativo.md`). Nos artigos,
usa `som` só quando houver um momento que o peça.

## O hook

Um bom hook não é uma frase bonita: é uma **soma de camadas**. Cada camada acrescenta uma
razão para ficar:

1. **Valor** — um tema útil («how to water a monstera»). Sozinho é fraco.
2. **Tensão** — uma pergunta que a pessoa já se fez, um erro que provavelmente comete, um mito
   que acredita («You're watering your monstera wrong!»).
3. **Número concreto** — promete algo curto e fechado («3 mistakes that kill a monstera»).
   Pode ser número de erros, sinais ou plantas; **nunca** de dias ou de rega.
4. **Recompensa** — o que ganha se ficar («…and the one fix that saves it»).
5. **Credibilidade** — uma razão para acreditar, sem inventar: o que a planta mostra
   («Yellow leaves are telling you this»), a experiência comum («Most people get this wrong»).
   **Nunca** estatísticas inventadas («9 out of 10…») nem estudos.

**O mínimo é valor + tensão + (número ou recompensa).** O hook tem no máximo 9 palavras; o que
não couber passa para a segunda fala, que aprofunda a tensão ou confirma a promessa.

**Vídeos de enumerar (tops, «as 5 melhores plantas para…»): não é preciso começar com uma
pergunta nem com um problema.** O hook pode anunciar logo a lista, de forma direta e com `!`:
«5 plants that will love your dark bedroom!», «4 best plants for your bathroom!», «Top 3 plants
for your sunny window!» (de preferência a falar com quem vê, mas não é obrigatório: «5 best
plants for low light!» também serve). Aqui o número concreto e o tema já chegam (não é preciso tensão), e o
`padrao` é `lista` ou `ranking`. A segunda fala também não precisa de acalmar: pode ir
direta à primeira planta ou confirmar a promessa («Number one is almost impossible to kill!»).
A primeira cena pode ser logo a primeira planta (`item`) ou a planta `feliz`.

**Escolhe um padrão** (vai em `"padrao"`; não repitas o do vídeo anterior, vê o registo):

| `padrao` | o que é | exemplo |
|---|---|---|
| `pergunta` | uma pergunta que a pessoa já se fez | «Why are your monstera's leaves turning yellow?!» |
| `erro` | um erro que provavelmente comete | «Stop watering your snake plant every Sunday!» |
| `lista` | lista numerada, curta e completa | «3 signs your plant is secretly thirsty!» |
| `ranking` | hábitos ou plantas arrumados por categoria | «Watering habits ranked: fine, risky or deadly!» |
| `antes-depois` | de mal a bem com uma mudança | «From droopy to thriving with one change!» |
| `mito` | uma crença que está errada | «Misting your plant? It's not doing what you think!» |
| `segredo` | o detalhe que ninguém diz | «The one thing your fern needs that nobody mentions!» |
| `planta-fala` | a planta fala na primeira pessoa | «I'm not dying, I'm just thirsty!» |

Regras de sempre:

- **De preferência, fala diretamente com quem vê** (`you`/`your`, ou `I`/`my` no `planta-fala`):
  é a pessoa e a casa *dela*, não um tema. «Is your bedroom too dark for plants?!», não «Bedroom too dark
  for plants?!»; «Is your plant in the wrong spot?!», não «Plant in the wrong spot?!». Vale
  também para os tops («4 plants that will love your bathroom!») e, quando couber, para o
  título fixo («Your bedroom too dark?»). Não é obrigatório: um top direto pode não ter
  pronome («5 best plants for low light!»), mas se der para pôr `your` sem forçar, põe.
- **Concreto**: a planta ou o sintoma nomeados («yellow leaves», «your jade plant»). Quem tem
  esse problema reconhece-se e fica.
- **Começa logo pelo problema** (ou, nos tops, logo pela lista): nada de «Hey», «Today», «Did you know», «In this video», «Let's».
- **Abre um ciclo que só fecha perto do fim**: se o hook promete três erros, o pior é o
  último; se pergunta porquê, a resposta certa chega na viragem, antes da fala da `app`.
- **O hook promete o que o vídeo cumpre.** Nada de «this saves every plant».
- **A primeira cena já mostra o problema em movimento** (`triste`, `afogar`, `ar-seco`,
  `sol-forte`…): nunca uma planta feliz e parada no primeiro segundo. Nos tops, pode ser a
  primeira planta da lista (`item`), que entra a crescer.
- **Funciona sem som**: o texto do hook e o título fixo contam a história sozinhos.

**A capa** (`"capa"`): a imagem do Reel que fica no perfil e aparece antes de o vídeo arrancar.
**É ela que decide se a pessoa carrega**, por isso cada plano tem a sua (é gerada sozinha e
enviada ao Instagram como capa). `"capa": {"texto": "...", "destaque": "..."}`: `texto` de 8 a
34 caracteres, em letra enorme; `destaque` é uma palavra do texto, que sai numa faixa amarela. É uma
promessa forte, curta, que se lê na grelha do perfil em miniatura: «Your bedroom is NOT too
dark», «Stop drowning your monstera», «3 plants that love no sun». Pode ser o hook encurtado,
mas não um rótulo frio («Snake plant care»). O fundo da capa é a primeira cena, no fim da fala. O cartoon tem capa própria (com a planta-personagem): põe `"capa"` também dentro de `"cartoon"`,
com uma frase na voz da planta («I'm NOT dying, I'm thirsty»); sem ela, usa a do plano.

**O título fixo** (`"titulo"`): o hook em versão curta, **até 6 palavras e 34 caracteres**,
numa etiqueta rosa no topo do ecrã, desde o primeiro frame e durante a primeira fala. Diz logo
do que se trata. Exemplos: «Drowning your monstera?», «3 snake plant mistakes»,
«Fine / Risky / Deadly», «Thirsty, not dying». Diz o mesmo que o hook, nunca outra coisa.

**Segurar até ao fim** (depois do hook):

- A segunda fala aprofunda a tensão com a mesma energia («Most people do it every
  Sunday… and that's the problem!» ou, no tom calmo, «It's only telling you something, and it's easy to read.»).
- Uma ideia e uma reação nova da planta por fala; a cena muda a cada 2 a 4 segundos.
- Pontes que reabrem a curiosidade a meio: «But here's the thing…», «And the worst one?».
- Guarda o melhor ou o mais surpreendente para o fim da lista.
- **A fala de partilha (nos vídeos que enumeram):** sempre que o vídeo conta coisas (top 5,
  «4 best plants for…», «3 mistakes…», «3 signs…»), põe **uma fala só para pedir que o
  partilhem, mesmo antes do último ponto da lista**: num top 5, entre a 4.ª e a 5.ª planta;
  em «3 things you shouldn't do», entre a 2.ª e a 3.ª. Assim quem está a ver fica até ao fim
  e o vídeo chega a mais gente. Curta (até 10 palavras), calorosa, a acabar em `!`, e a
  levar ao último ponto. Exemplos (varia entre vídeos):
  «Send this to a friend who needs to hear it!», «Know a plant killer? Send them this!»,
  «Share this with someone whose plant needs help!», «Send this to your plant-loving friend!
  And the last one?». A cena é a mesma da fala anterior (num `item`, repete o mesmo `item`,
  com o mesmo nome: a câmara fica nessa planta). Conta para as palavras faladas. Nos vídeos
  que não enumeram, não há fala de partilha.
- Sem gordura: se uma fala não serve a promessa do hook, sai. Nunca se enche para ficar mais
  longo, e nunca se corta o que ensina só para ficar mais curto.

**Antes do commit, confirma**: há `capa` (e `cartoon.capa`), forte e curta · ≤ 9 palavras e começa pelo problema (nos tops, pela lista) ·
tensão + número ou recompensa (nos tops, número + tema) · de preferência fala com quem vê (`you`/`your`) · planta ou sintoma nomeados · título fixo diz o mesmo em ≤ 6 palavras · a primeira
cena mostra o problema · o vídeo cumpre a promessa · o `cartoon` está escrito, com a planta a falar na 1.ª pessoa, etiquetas e 2–3 carimbos · se enumera, a fala de partilha está antes do último ponto · padrão diferente do vídeo anterior · sem
«Verdejar», sem estatísticas inventadas, sem números de rega.

## Os três modelos

- `erros` — artigos de cuidados/rega: hook → calma → um ou dois erros (cenas `copo`,
  `afogar`, `calendario`, `secura`, `sol-forte`…) → o gesto certo (`dedo`, `regar`) →
  `app` → `link`.
- `sintoma` — artigos sobre um sinal (folhas amarelas, pontas castanhas): hook com o
  sintoma → calma («it's telling you something») → as causas, uma cena cada → a solução →
  `app` → `link`.
- `lista` — listas («red plants for Christmas»): hook → 2 a 4 plantas com a cena `item`
  (uma por fala, com `item.nome` curto e a forma/cor mais parecida) → `app` → `link`.
  A fala de partilha vai antes da última planta (ver «Segurar até ao fim»).
  O hook pode já mostrar a primeira planta (cena `item` com o mesmo nome) e pode ser só o
  anúncio da lista, sem pergunta («5 best plants for your dark bedroom!»): ver «O hook».

## As cenas

Cada fala leva a sua `cena`, mesmo quando tem um desenho à medida (escolhe também os sons e é a rede de segurança).

| cena | o que se vê |
|---|---|
| `triste` | a planta murcha e amarelada, em grande plano; cai uma folha (bom para o hook) |
| `calma` | a câmara recua, o sol aquece, a planta suspira (a segunda fala) |
| `copo` | um copo despeja um bocadinho de água, três vezes, enquanto os dias passam |
| `afogar` | corte do vaso: água acumulada no fundo, raízes a escurecer |
| `secura` | corte do vaso: terra seca e rachada, raízes finas |
| `calendario` | um calendário vira páginas até SUNDAY; a planta encolhe os ombros |
| `dedo` | grande plano da terra: um buraco de dedo; `"seco": false` se a terra estiver húmida |
| `regar` | um regador rega a fundo, a água escorre, a planta recupera |
| `pouca-luz` | quarto escuro, a planta inclina-se para a janela |
| `sol-forte` | sol enorme e calor; folhas queimadas |
| `frio` | frio azul, vento e neve à janela; a planta treme |
| `ar-seco` | um aquecedor ao lado, ondas de calor; pontas castanhas |
| `feliz` | a planta saudável, com brilhos |
| `item` | (listas) uma planta da lista, com o nome numa placa; a câmara passa à seguinte |
| `app` | a planta saudável com outras duas a crescer ao lado (penúltima fala) |
| `link` | aparece «Comment APP and I'll send you the link!» (última fala) |

## Os lugares (o fundo)

A planta aparece **numa divisão da casa** que combine com
o que se está a dizer. `"lugar"` no plano é o fundo do vídeo todo; `"lugar"` numa fala muda o
fundo só a partir dessa fala (a câmara faz um corte rápido para a nova divisão). Traço simples,
cada lugar com as suas cores:

| `lugar` | o que se vê |
|---|---|
| `sala` | parede rosada, sofá com almofadas, quadro, candeeiro de pé, tapete |
| `cozinha` | azulejos, armários, a planta na bancada, chaleira e frasco de utensílios |
| `quarto` | parede lilás, cama com almofada, mesa de cabeceira com candeeiro, quadro da lua |
| `casa-de-banho` | azulejos, espelho redondo, toalha, banheira com espuma |
| `escritorio` | secretária com monitor, estante com livros |
| `janela` | a planta no parapeito, janela grande com céu e cortinas |
| `varanda` | céu, prédios ao longe, grade, chão de tijoleira |
| `classico` | o fundo mostarda de sempre, com o sol |

- **Escolhe sempre um `lugar` para o vídeo** que faça sentido: pouca luz → `quarto` ou
  `escritorio`; humidade/vapor → `casa-de-banho` ou `cozinha`; sol forte → `janela` ou
  `varanda`; aquecedor/ar seco → `sala`. Na dúvida, `sala`. Varia entre vídeos (vê o registo).
- **Se o artigo fala de sítios** («5 places for your plant», «best spots for a pothos»), usa o
  modelo `lista` com uma cena `item` por sítio, cada uma com o seu `lugar` e `item.nome` a
  nomear o sítio («Living room», «Kitchen»…): a câmara passa de divisão em divisão. Também se
  pode mudar de `lugar` nas cenas da planta (`feliz`, `pouca-luz`…).
- O hook pode ficar em `classico` (o problema em grande plano) e a casa entrar a seguir.
- Cenas em corte do vaso (`afogar`, `secura`, `dedo`) funcionam em qualquer lugar.

## O segundo vídeo: a planta fala (`cartoon`)

Cada artigo dá **dois Reels**, publicados um a seguir ao outro com a mesma legenda: o de
sempre (narrador, `beats`) e um em que a planta é a personagem, com cara no vaso: o mesmo estilo ilustrado, com a etiqueta da
ideia-chave por baixo e um carimbo vermelho nos momentos fortes. **No cartoon não há narrador: é a planta que fala, na primeira
pessoa** («I'm Aloe vera. Give me your sunniest window!»). Numa lista, cada planta fala na sua
vez (a cena `item` dela). A boca mexe-se enquanto fala.

O guião vai em `"cartoon": {"beats": [...]}`. As falas seguem **as mesmas regras** de cima
(hook, `?!`, normalmente mais curto que o clássico, fala de partilha antes do último ponto, sem
números de rega, `app` e `link` no fim, a última fala exatamente «Comment APP and I'll send you
the link!») e as mesmas cenas e lugares, mas:

- **Primeira pessoa**: «I», «me», «my» em pelo menos metade das falas (o validador confere).
- **O hook do cartoon é o momento mais importante dos dois vídeos.** Tem de prender: a planta
  em apuros, a falar diretamente com quem vê, com algo em jogo e uma pergunta por responder
  que só se resolve se a pessoa ficar. Ameaça, drama, confissão, segredo — com graça:
  «I'm going to die if you do this one more time!», «You're killing me and you don't even
  know it!», «Three more days like this and I'm gone!», «I'll never bloom again unless…!»,
  «Don't you dare water me today!», «I have a secret my owner doesn't know!». Nada de hooks
  mornos («Let me tell you about me»). Marca-o com `"choque": true`. Continua a valer o
  resto de «O hook» (até 9 palavras, `?` ou `!`, promete o que o vídeo cumpre, nada
  inventado: se a planta «morre», é por um erro que o artigo descreve).
- **O tema aparece logo no início**: a etiqueta rosa da primeira fala mostra sempre o
  `titulo` (o tema do vídeo, em grande), para quem chega perceber do que se trata (nos dois vídeos). Por isso o
  `titulo` diz o tema em palavras claras («Strawberry tree: no fruit?», «Plants for a dark
  bedroom»).
- A segunda fala acalma, também na voz da planta («I'm not dying, I'm just really
  thirsty.»), sem «Relax!».
- **Não é uma cópia das falas de sempre na 1.ª pessoa**: escreve como uma personagem, com
  graça e calor, mas os mesmos factos do artigo (nada inventado).
- **`etiqueta`** em quase todas as falas: a ideia-chave numa etiqueta (até 4 palavras e 26
  caracteres, em inglês: «Loves humid air», «No direct sun», «Check the soil»).
- **`carimbo`** em 2 ou 3 momentos fortes (até 3 palavras e 20 caracteres: «Steam lover»,
  «Natural repellent», «Drowning!»). Não em todas as falas.
- `secao` já não aparece no vídeo: não a uses.
- `cartoon` pode ter o seu próprio `titulo` e `lugar`; se não tiver, usa os do plano.

## As plantas

`planta` (a do vídeo) e cada `item` têm: `forma` (`folhagem`, `flor`, `cato`, `espada`,
`palmeira`, `arvore`), `vaso` (`azul`, `rosa`, `lilas`, `terracota`, `creme`, `verde`) e,
se tiver flor, `corFlor` (`vermelho`, `rosa`, `branco`, `roxo`, `amarelo`, `laranja`).
`"bracteas": true` com `forma: "flor"` pinta as folhas de cima (estrela-de-natal).
Exemplos: monstera, pothos, ficus → `folhagem`; ciclame, orquídea, azálea → `flor`;
espada-de-são-jorge, ZZ → `espada`; areca, kentia → `palmeira`; abeto, alecrim em árvore →
`arvore`; catos e suculentas altas → `cato`. `natal: true` nos artigos de Natal (luzes e neve).

## O ficheiro

```json
{
  "artigo": {"endereco": "areca-palm-brown-tips", "titulo": "Why are my areca palm tips turning brown?", "planta": "Areca palm"},
  "modelo": "sintoma",
  "padrao": "pergunta",
  "titulo": "Brown palm tips?",
  "capa": {"texto": "Brown tips? Your palm is thirsty", "destaque": "thirsty"},
  "natal": false,
  "lugar": "sala",
  "planta": {"forma": "palmeira", "vaso": "terracota"},
  "legenda": "Brown tips on an areca palm are a message, not a death sentence. Dry air and thirsty soil are the usual suspects.",
  "beats": [
    {"texto": "Brown tips on your palm?!", "cena": "ar-seco", "enfase": ["Brown"], "choque": true},
    {"texto": "It's not dying, it's only telling you something.", "cena": "calma", "enfase": ["telling"]},
    {"texto": "Dry air from the heater pulls water from the leaves.", "cena": "ar-seco", "enfase": ["heater"]},
    {"texto": "Or the soil dried out completely.", "cena": "secura", "lugar": "janela", "enfase": ["completely."]},
    {"texto": "Check the soil, water deeply, and move it away from heat.", "cena": "regar", "enfase": ["heat."]},
    {"texto": "Never sure when? There's an app that tells you.", "cena": "app", "enfase": ["app"]},
    {"texto": "Comment APP and I'll send you the link!", "cena": "link"}
  ],
  "cartoon": {"capa": {"texto": "That heater is killing me", "destaque": "killing"}, "beats": [
    {"texto": "That heater is slowly killing me!", "cena": "ar-seco", "enfase": ["killing"], "choque": true},
    {"texto": "I'm not dying, I'm only telling you something.", "cena": "calma", "enfase": ["telling"], "etiqueta": "Not dying"},
    {"texto": "It pulls the water from my leaves. Brown tips!", "cena": "ar-seco", "enfase": ["brown"], "etiqueta": "Dry air", "carimbo": "Too hot!"},
    {"texto": "And my soil dried out completely.", "cena": "secura", "enfase": ["completely."], "etiqueta": "Thirsty soil"},
    {"texto": "Check my soil, water me deeply, and move me away from heat.", "cena": "regar", "enfase": ["heat."], "etiqueta": "Check the soil", "carimbo": "Saved!"},
    {"texto": "Never sure when? There's an app that tells you.", "cena": "app", "enfase": ["app"]},
    {"texto": "Comment APP and I'll send you the link!", "cena": "link"}
  ]}
}
```

`padrao` é um dos oito padrões do hook e `titulo` o título fixo do topo (ver «O hook»).
`lugar` (no plano e, se quiseres, em cada fala) é o fundo (ver «Os lugares»).
`legenda` é o texto do post (1 ou 2 frases, sem ligação, sem hashtags: o sistema
acrescenta «Comment APP and I'll send you the link», a nota do artigo na bio e as hashtags). `artigo.planta` é o nome
inglês da planta principal (vira a primeira hashtag).
