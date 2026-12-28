// Confere um plano de vídeo educativo (educativos/<endereco>.json) antes de se fazer o vídeo.
// Uso: node scripts/validar-educativo.mjs educativos/<endereco>.json [...]
// As regras estão em docs/agente-educativo.md. Sai com 1 se algum plano tiver erros.
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

const TEMAS = ['mente', 'corpo', 'comida', 'pele', 'ambiente', 'mitos'];
const CENAS = ['exemplo', 'planta', 'molecula', 'corpo', 'grafico', 'mito', 'numero', 'antes-depois', 'prato', 'frase', 'lista', 'fim'];
const LOCAIS = ['secretaria', 'cama', 'cozinha', 'janela', 'banho', 'rua', 'sala'];
const ORGAOS = ['cerebro', 'pulmoes', 'coracao', 'pele', 'estomago', 'intestino'];
const FORMAS = ['espiga', 'folhas', 'erva', 'suculenta', 'flor'];
const CORES = ['roxo', 'rosa', 'branco', 'amarelo', 'laranja', 'vermelho', 'azul'];
// O estilo «mundo» (3D, docs/estilo-mundo.md): obrigatório nos vídeos que saem a partir deste dia.
const MUNDO_DESDE = '2026-12-31';
const CENAS_3D = ['heroi', 'escritorio', 'plantar', 'janela', 'cerebro', 'coracao', 'vaso-sanguineo', 'boca', 'corpo', 'comer', 'cozinhar', 'seguir'];
const CAMARAS = ['frente', 'orbita', 'orbita-larga', 'aproxima', 'afasta', 'baixo', 'cima', 'lado', 'perto', 'dentro'];
const palavras = (s) => (s || '').trim().split(/\s+/).filter(Boolean);
const chave = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, '');

function validarMundo(p, ok) {
  const B = Array.isArray(p.beats) ? p.beats : [], txt = (b) => String(b?.texto || '').trim();
  ok(['folhas', 'flor', 'raiz'].includes(p.planta), 'planta: "folhas", "flor" ou "raiz"');
  ok(!p.capa?.cena || CENAS_3D.includes(p.capa.cena), `capa.cena: uma de ${CENAS_3D.join(', ')}`);
  ok(B.length >= 6 && B.length <= 28, 'beats: 6 a 28 falas (margem larga: o tamanho é o que o tema pede)');
  const n = B.reduce((s, b) => s + palavras(b.texto).length, 0);
  ok(n >= 60 && n <= 320, `entre 60 e 320 palavras faladas (tem ${n})`);
  // começa com uma pergunta, acaba com a resposta, e a última frase liga à primeira (loop)
  ok(/\?!?$/.test(txt(B[0])) && palavras(B[0]?.texto).length <= 10, 'a primeira fala é uma pergunta, até 10 palavras');
  ok(/\banswer\b/i.test(txt(B.at(-1))), 'a última fala dá a resposta («So, the answer: …»)');
  ok(/(…|\.\.\.)$/.test(txt(B.at(-1))), 'a última fala acaba em «…», a pedir a pergunta do início (o loop)');
  ok(B[0]?.planos?.length === 1 && B[0].planos[0].cena === 'heroi', 'a primeira fala tem um só plano, na cena "heroi"');
  ok(B.at(-1)?.planos?.at(-1)?.cena === 'heroi', 'o último plano volta à cena "heroi" (é onde o loop fecha)');
  const seg = B.findIndex((b) => /\bfollow\b/i.test(b.texto || ''));
  ok(seg > 0 && seg < B.length - 1, 'o convite («Follow…») vem antes da resposta final, nunca no fim');
  let ant = '';
  B.forEach((b, i) => {
    const q = `fala ${i + 1}`, P = Array.isArray(b.planos) ? b.planos : [];
    ok(txt(b) && palavras(b.texto).length <= 22, `${q}: texto em falta ou com mais de 22 palavras`);
    (b.enfase || []).forEach((w) => ok(palavras(b.texto).map(chave).includes(chave(w)), `${q}: a ênfase «${w}» não está no texto`));
    ok(P.length >= 1 && P.length <= 3, `${q}: 1 a 3 planos de câmara`);
    ok(palavras(b.texto).length <= 11 * Math.max(1, P.length), `${q}: um plano novo pelo menos a cada 11 palavras (cerca de 3,5 s)`);
    P.forEach((d) => {
      ok(CENAS_3D.includes(d.cena), `${q}: cena «${d.cena}» não existe (${CENAS_3D.join(', ')})`);
      ok(!d.camara || CAMARAS.includes(d.camara), `${q}: camara «${d.camara}» não existe (${CAMARAS.join(', ')})`);
      ok(d.cena !== 'vaso-sanguineo' || d.camara === 'dentro', `${q}: no vaso-sanguineo a câmara é "dentro"`);
      const este = `${d.cena}/${d.camara}`; ok(este !== ant, `${q}: dois planos seguidos iguais (${este})`); ant = este;
    });
  });
  ok(new Set(B.flatMap((b) => (b.planos || []).map((d) => d.cena))).size >= 5, 'pelo menos 5 cenas diferentes');
  ok(new Set(B.flatMap((b) => (b.planos || []).map((d) => d.camara))).size >= 5, 'pelo menos 5 movimentos de câmara diferentes');
  // o check de quem escreveu (docs/estilo-mundo.md, «O check»): as três respostas, por palavras
  for (const c of ['cativante', 'som', 'ritmo']) ok(typeof p.check?.[c] === 'string' && p.check[c].length >= 30, `check.${c}: a tua resposta, com o que viste ou mediste (30 caracteres ou mais)`);
}

export function validar(p, ficheiro) {
  const e = [];
  const ok = (c, m) => { if (!c) e.push(m); };
  ok(p.tipo === 'educativo', 'tipo tem de ser "educativo"');
  ok(/^[a-z0-9-]+$/.test(p.endereco || ''), 'endereco: só minúsculas, números e hífenes');
  if (ficheiro) ok(basename(ficheiro) === `${p.endereco}.json`, `o ficheiro tem de se chamar ${p.endereco}.json`);
  // o dia em que sai (às 21:30 de Portugal): um vídeo por dia, por isso uma data por plano
  ok(/^\d{4}-\d{2}-\d{2}$/.test(p.data || '') && !isNaN(Date.parse(p.data)), 'data: o dia em que o vídeo sai, AAAA-MM-DD');
  ok(TEMAS.includes(p.tema), `tema: um de ${TEMAS.join(', ')}`);
  ok(typeof p.titulo === 'string' && p.titulo.length >= 6 && p.titulo.length <= 40, 'titulo (o tema no ecrã): 6 a 40 caracteres');
  // a capa (a imagem do Reel no perfil): uma frase curta e forte, com uma palavra em destaque
  ok(p.capa && typeof p.capa.texto === 'string' && p.capa.texto.length >= 8 && p.capa.texto.length <= 34, 'capa.texto (a frase da capa): 8 a 34 caracteres');
  if (p.capa?.destaque) ok(palavras(p.capa.texto).map(chave).includes(chave(p.capa.destaque)), 'capa.destaque tem de ser uma palavra de capa.texto');
  ok(['narrador', 'planta'].includes(p.fala), 'fala: "narrador" ou "planta"');
  ok(typeof p.voz === 'string' || (p.voz && typeof p.voz === 'object'), 'voz: uma voz do Kokoro (ex.: "bm_george" para o narrador)');
  const mundo = p.estilo === 'mundo';
  ok(mundo || (p.data || '') < MUNDO_DESDE, `estilo tem de ser "mundo" (docs/estilo-mundo.md) a partir de ${MUNDO_DESDE}`);
  if (!mundo) ok(p.planta && typeof p.planta.nome === 'string', 'planta.nome em falta');
  const plantas = mundo ? [] : [p.planta, ...(p.beats || []).map((b) => b.planta).filter(Boolean)];
  plantas.forEach((x) => {
    if (x?.forma) ok(FORMAS.includes(x.forma), `planta.forma: uma de ${FORMAS.join(', ')}`);
    if (x?.cor) ok(CORES.includes(x.cor), `planta.cor: uma de ${CORES.join(', ')}`);
  });
  ok(typeof p.legenda === 'string' && p.legenda.length >= 40 && p.legenda.length <= 1500, 'legenda: 40 a 1500 caracteres');
  ok(!/#/.test(p.legenda || ''), 'legenda: sem hashtags');
  const B = Array.isArray(p.beats) ? p.beats : [];
  const tudo = [p.titulo, p.legenda, ...B.map((b) => b.texto)].join(' ');
  ok(!/\b(verdejar|app)\b/i.test(tudo), 'sem app nem Verdejar: estes vídeos são só a lição');
  ok(!/\b(stud(y|ies)|scientists?|researchers?|universit(y|ies)|journal|according to|published|experiment)\b/i.test(tudo), 'sem fontes: não se fala de estudos, cientistas, universidades nem experiências; diz-se o facto');
  if (mundo) { validarMundo(p, ok); return e; }
  // vídeos longos e explicativos (decisão do Miguel, dezembro de 2026): 45 a 90 s
  ok(B.length >= 6 && B.length <= 28, 'beats: 6 a 28 falas (margem larga: o tamanho é o que o tema pede)');
  const n = B.reduce((s, b) => s + palavras(b.texto).length, 0);
  ok(n >= 60 && n <= 320, `entre 60 e 320 palavras faladas, mais ou menos 30 s a 2 min (tem ${n})`);
  ok(B.filter((b) => b.cena === 'exemplo').length >= 2, 'pelo menos 2 exemplos da vida prática (cena "exemplo")');
  ok(B.some((b) => b.secao), 'divide o vídeo em secções ("secao" na fala onde cada parte começa)');
  if (B[0]) {
    ok(palavras(B[0].texto).length <= 9, 'o hook tem no máximo 9 palavras');
    ok(/[?!]$/.test(B[0].texto.trim()), 'o hook acaba em ? ou !');
  }
  const ult = B[B.length - 1];
  if (ult) {
    ok(ult.cena === 'fim', 'a última fala tem a cena "fim"');
    ok(/\bfollow/i.test(ult.texto), 'a última fala convida a seguir a conta («follow»)');
  }
  B.forEach((b, i) => {
    const q = `fala ${i + 1}`;
    ok(typeof b.texto === 'string' && b.texto.trim(), `${q}: texto em falta`);
    ok(palavras(b.texto).length <= 22, `${q}: no máximo 22 palavras por fala`);
    ok(CENAS.includes(b.cena), `${q}: cena «${b.cena}» não existe (${CENAS.join(', ')})`);
    (b.enfase || []).forEach((w) => ok(palavras(b.texto).map(chave).includes(chave(w)), `${q}: a ênfase «${w}» não está no texto`));
    if (b.cena === 'grafico') {
      ok(Array.isArray(b.barras) && b.barras.length >= 2 && b.barras.length <= 4, `${q}: grafico precisa de 2 a 4 barras`);
      (b.barras || []).forEach((x) => ok(typeof x.rotulo === 'string' && x.valor > 0 && x.valor <= 1, `${q}: cada barra tem rotulo e valor entre 0 e 1`));
    }
    if (b.cena === 'mito') ok(b.mito && b.facto, `${q}: mito precisa de "mito" e "facto"`);
    if (b.cena === 'numero') ok(b.numero && b.numero.length <= 8, `${q}: numero precisa de "numero" (até 8 caracteres)`);
    if (b.cena === 'antes-depois') ok(b.antes && b.depois, `${q}: antes-depois precisa de "antes" e "depois"`);
    if (b.cena === 'prato') ok(Array.isArray(b.itens) && b.itens.length >= 2 && b.itens.length <= 6, `${q}: prato precisa de 2 a 6 itens`);
    if (b.cena === 'lista') ok(Array.isArray(b.itens) && b.itens.length >= 2 && b.itens.length <= 5 && b.itens.every((x) => x.length <= 28), `${q}: lista precisa de 2 a 5 itens (até 28 caracteres)`);
    if (b.cena === 'corpo' && b.orgao) ok(ORGAOS.includes(b.orgao), `${q}: orgao: um de ${ORGAOS.join(', ')}`);
    if (b.cena === 'exemplo') {
      ok(LOCAIS.includes(b.local), `${q}: exemplo precisa de "local": um de ${LOCAIS.join(', ')}`);
      ok(typeof b.rotulo === 'string' && b.rotulo.length <= 24, `${q}: exemplo precisa de "rotulo" (a situação, até 24 caracteres: «Pasta night»)`);
    }
    if (b.secao !== undefined) ok(typeof b.secao === 'string' && b.secao.length <= 20, `${q}: secao até 20 caracteres`);
    if (b.cena === 'frase') ok(palavras(b.frase || b.texto).length <= 10, `${q}: a frase em grande tem até 10 palavras`);
  });
  if (p.fala === 'planta') {
    const eu = B.filter((b) => b.cena !== 'fim' && /\b(i|i'm|i'll|i've|me|my|mine)\b/i.test(b.texto || '')).length;
    ok(eu * 2 >= B.filter((b) => b.cena !== 'fim').length, 'com fala "planta", a planta fala na 1.ª pessoa em pelo menos metade das falas');
  }
  return e;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let mal = 0;
  for (const f of process.argv.slice(2)) {
    let erros;
    try { erros = validar(JSON.parse(readFileSync(f, 'utf8')), f); } catch (err) { erros = [`não consegui ler: ${err.message}`]; }
    if (erros.length) { mal++; console.log(`${f}:\n${erros.map((x) => `  - ${x}`).join('\n')}`); } else console.log(`${f}: OK`);
  }
  process.exit(mal ? 1 : 0);
}
