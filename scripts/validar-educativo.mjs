// Confere um plano de vídeo educativo (educativos/<endereco>.json) antes de se fazer o vídeo.
// Uso: node scripts/validar-educativo.mjs educativos/<endereco>.json [...]
// As regras estão em docs/agente-educativo.md. Sai com 1 se algum plano tiver erros.
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';

const TEMAS = ['mente', 'corpo', 'comida', 'pele', 'ambiente', 'mitos'];
const CENAS = ['planta', 'molecula', 'corpo', 'grafico', 'mito', 'numero', 'antes-depois', 'prato', 'frase', 'lista', 'fim'];
const ORGAOS = ['cerebro', 'pulmoes', 'coracao', 'pele', 'estomago', 'intestino'];
const FORMAS = ['espiga', 'folhas', 'erva', 'suculenta', 'flor'];
const CORES = ['roxo', 'rosa', 'branco', 'amarelo', 'laranja', 'vermelho', 'azul'];
const palavras = (s) => (s || '').trim().split(/\s+/).filter(Boolean);
const chave = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, '');

export function validar(p, ficheiro) {
  const e = [];
  const ok = (c, m) => { if (!c) e.push(m); };
  ok(p.tipo === 'educativo', 'tipo tem de ser "educativo"');
  ok(/^[a-z0-9-]+$/.test(p.endereco || ''), 'endereco: só minúsculas, números e hífenes');
  if (ficheiro) ok(basename(ficheiro) === `${p.endereco}.json`, `o ficheiro tem de se chamar ${p.endereco}.json`);
  ok(TEMAS.includes(p.tema), `tema: um de ${TEMAS.join(', ')}`);
  ok(typeof p.titulo === 'string' && p.titulo.length >= 6 && p.titulo.length <= 40, 'titulo (o tema no ecrã): 6 a 40 caracteres');
  // a capa (a imagem do Reel no perfil): uma frase curta e forte, com uma palavra em destaque
  ok(p.capa && typeof p.capa.texto === 'string' && p.capa.texto.length >= 8 && p.capa.texto.length <= 34, 'capa.texto (a frase da capa): 8 a 34 caracteres');
  if (p.capa?.destaque) ok(palavras(p.capa.texto).map(chave).includes(chave(p.capa.destaque)), 'capa.destaque tem de ser uma palavra de capa.texto');
  ok(['narrador', 'planta'].includes(p.fala), 'fala: "narrador" ou "planta"');
  ok(typeof p.voz === 'string' || (p.voz && typeof p.voz === 'object'), 'voz: uma voz do Kokoro (ex.: "bm_george" para o narrador)');
  ok(p.planta && typeof p.planta.nome === 'string', 'planta.nome em falta');
  const plantas = [p.planta, ...(p.beats || []).map((b) => b.planta).filter(Boolean)];
  plantas.forEach((x) => {
    if (x?.forma) ok(FORMAS.includes(x.forma), `planta.forma: uma de ${FORMAS.join(', ')}`);
    if (x?.cor) ok(CORES.includes(x.cor), `planta.cor: uma de ${CORES.join(', ')}`);
  });
  ok(typeof p.legenda === 'string' && p.legenda.length >= 40 && p.legenda.length <= 1500, 'legenda: 40 a 1500 caracteres');
  ok(!/#/.test(p.legenda || ''), 'legenda: sem hashtags');
  const B = Array.isArray(p.beats) ? p.beats : [];
  ok(B.length >= 4 && B.length <= 30, 'beats: 4 a 30 falas');
  const n = B.reduce((s, b) => s + palavras(b.texto).length, 0);
  ok(n >= 25 && n <= 300, `entre 25 e 300 palavras faladas (tem ${n})`);
  const tudo = [p.titulo, p.legenda, ...B.map((b) => b.texto)].join(' ');
  ok(!/\b(verdejar|app)\b/i.test(tudo), 'sem app nem Verdejar: estes vídeos são só a lição');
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
