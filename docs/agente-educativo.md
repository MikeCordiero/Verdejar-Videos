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
(`.github/workflows/educativos.yml`) gera a voz, mede-a, faz o vídeo em 3D
(`remotion/src/mundo/`) e publica-o.

## Passo a passo

Os planos escrevem-se **com antecedência**: cada plano leva a `"data"` em que sai, e o GitHub
publica sozinho, às 21:30 de Portugal, o plano dessa data. Este passo a passo corre várias vezes
por dia (no fim de cada execução do agente dos artigos, e numa tarefa própria à tarde); cada
execução escreve **no máximo um** plano.

1. `git fetch origin main` e trabalha a partir do `main` atual (`git pull --rebase` se preciso).
2. Que dia falta? Vê a data e a hora em Portugal (`TZ=Europe/Lisbon date '+%F %H:%M'`). Os dias a
   cobrir são **hoje** (só se ainda não são 21:00) e os **dois dias seguintes**. Um dia está
   coberto se já há um ficheiro em `educativos/` com essa `"data"` (`grep -l '"data": "AAAA-MM-DD"'
   educativos/*.json`). Escolhe o **primeiro dia por cobrir**. Se estão todos cobertos, não fazes
   nada (diz isso no relatório) e terminas.
3. O tema sai do dia da semana **desse dia** (`TZ=Europe/Lisbon date -d AAAA-MM-DD +%u`; tabela
   abaixo). Lê `docs/registo-educativos.md` e escolhe um assunto dentro do tema que não esteja no
   registo (nem a mesma planta com o mesmo benefício).
4. Pesquisa os factos em fontes sérias (universidades, estudos publicados, instituições de saúde
   ou de agricultura). Confirma cada facto em duas fontes. **As fontes nunca aparecem**: nem no
   vídeo nem na legenda se fala de estudos, cientistas, universidades ou experiências (o
   validador recusa). Diz-se o facto, direto. Tudo o que o vídeo diz tem de ser verdade.
   «Cura», «trata» e «previne» podem ser ditos se as fontes o dizem; o que nunca se faz é
   exagerar o que a ciência mostrou.
5. Escreve a pergunta do início e a resposta do fim antes do resto (`docs/estilo-mundo.md`). A
   pergunta não repete a forma da do dia anterior (vê o registo).
6. Escreve o plano em `educativos/<endereco>.json`, com `"data": "AAAA-MM-DD"` (o dia escolhido
   no passo 2), e valida-o: `node scripts/validar-educativo.mjs educativos/<endereco>.json`.
7. Acrescenta uma linha a `docs/registo-educativos.md` (a data é o dia em que sai).
   Se aprendeste algo que mude o próximo vídeo, acrescenta-o a `docs/licoes.md`.
8. Faz commit **só** desses ficheiros (`Educativo AAAA-MM-DD: <título>`) e push para o
   `main`. Se o push for recusado por haver commits novos, `git pull --rebase origin main` e
   push outra vez. Nunca toques em `planos/` (isso republica vídeos dos artigos), em `scripts/`,
   `.github/` ou `remotion/`.
9. Relatório curto em português: o dia, o tema, o hook, quem fala, e o endereço.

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

## O estilo, o guião e o check

**Lê `docs/estilo-mundo.md` e `docs/licoes.md` antes de escreveres.** O primeiro diz a fórmula
(pergunta → história por dentro → convite → resposta → loop), as vozes, as cenas, as câmaras e o
check de três perguntas que respondes no próprio plano. O segundo diz o que já correu mal.

- **O título** (`"titulo"`, até 40 caracteres) é a pergunta do vídeo.
- `"padrao"`: `pergunta`. `"fala"`: `narrador`.
- Tudo o que se diz tem de ser verdade; onde a ciência só mostrou um efeito pequeno, diz-se
  «a little» ou «can». Se há um risco para a saúde (um medicamento, um produto receitado), diz-se
  na legenda.
- Nunca «app», «Verdejar», links ou hashtags.

## A legenda (`"legenda"`)

Dois parágrafos curtos, em inglês: o que o vídeo ensina, dito de outra forma, e um conselho
prático. Sem hashtags, sem links, sem fontes, sem app.

## Exemplo

`educativos/hands-in-soil-calmer-mind.json` (voz de homem) e
`educativos/beetroot-relaxes-your-blood-vessels.json` (voz de mulher).

O `endereco` é o nome do ficheiro (só minúsculas, números e hífenes) e nunca se repete: um
ficheiro novo publica um vídeo novo (na sua `"data"`); mudar um ficheiro que já saiu não publica
nada. Um plano ainda por sair pode ser corrigido até às 21:00 do seu dia.

## O registo

`docs/registo-educativos.md`, uma linha por vídeo:
`| data | endereco | tema | padrão | palavras | narrador/planta | hook |`.
