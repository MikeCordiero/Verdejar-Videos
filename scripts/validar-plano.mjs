// Confirma que um plano de vídeo cumpre as regras antes de se gastar tempo a renderizá-lo.
// Uso: node scripts/validar-plano.mjs planos/<endereco>.json [mais…]
// Sai com 1 e diz porquê, se alguma regra falhar. Usado pelo agente (antes do commit) e pelo GitHub.
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { validarSons } from './audio.mjs';

export const CENAS = ['triste', 'calma', 'copo', 'afogar', 'secura', 'calendario', 'dedo', 'regar', 'pouca-luz', 'sol-forte', 'frio', 'ar-seco', 'feliz', 'item', 'app', 'link'];
export const FORMAS = ['folhagem', 'flor', 'cato', 'espada', 'palmeira', 'arvore'];
export const VASOS = ['azul', 'rosa', 'lilas', 'terracota', 'creme', 'verde'];
export const CORES = ['vermelho', 'rosa', 'branco', 'roxo', 'amarelo', 'laranja'];
export const LUGARES = ['classico', 'sala', 'cozinha', 'quarto', 'casa-de-banho', 'escritorio', 'janela', 'varanda'];
export const PADROES = ['pergunta', 'erro', 'lista', 'ranking', 'antes-depois', 'mito', 'segredo', 'planta-fala'];

// Margens largas (decisão do Miguel): o agente escolhe o tamanho conforme o tema dá. Os limites
// só travam o absurdo: um vídeo vazio ou um que nunca mais acaba.
export const LIMITES = { classico: { falas: [5, 18], palavras: [45, 140] }, cartoon: { falas: [4, 14], palavras: [20, 110] } };

// PLANO_ANTIGO=1 (republicar à mão um plano de antes dos 40 s): o clássico com os limites do cartoon.
export function validar(p, ficheiro = '', lim = process.env.PLANO_ANTIGO ? LIMITES.cartoon : LIMITES.classico) {
  const e = [];
  const ok = (c, msg) => { if (!c) e.push(msg); };
  ok(p && typeof p === 'object', 'o plano não é um objeto JSON');
  if (e.length) return e;
  ok(['erros', 'lista', 'sintoma'].includes(p.modelo), 'modelo tem de ser "erros", "lista" ou "sintoma"');
  ok(typeof p.natal === 'boolean', 'natal tem de ser true ou false');
  const a = p.artigo || {};
  ok(/^[a-z0-9-]+$/.test(a.endereco || ''), 'artigo.endereco em falta ou inválido (só a-z, 0-9 e hífen)');
  if (ficheiro) ok(basename(ficheiro, '.json') === a.endereco, `o ficheiro tem de se chamar ${a.endereco}.json`);
  ok(typeof a.titulo === 'string' && a.titulo.length > 3, 'artigo.titulo em falta');
  ok(typeof a.planta === 'string' && a.planta.length > 1, 'artigo.planta (nome inglês da planta principal, para a hashtag) em falta');
  const planta = p.planta || {};
  const cfg = (c, onde) => {
    ok(FORMAS.includes(c.forma), `${onde}.forma tem de ser uma de: ${FORMAS.join(', ')}`);
    if (c.vaso !== undefined) ok(VASOS.includes(c.vaso), `${onde}.vaso tem de ser um de: ${VASOS.join(', ')}`);
    if (c.corFlor !== undefined) ok(CORES.includes(c.corFlor), `${onde}.corFlor tem de ser uma de: ${CORES.join(', ')}`);
    if (c.bracteas) ok(c.forma === 'flor' && c.corFlor, `${onde}.bracteas só com forma "flor" e uma corFlor`);
  };
  cfg(planta, 'planta');
  ok(typeof p.legenda === 'string' && p.legenda.length >= 20 && p.legenda.length <= 300, 'legenda (o texto do post, 20 a 300 caracteres) em falta');
  ok(!/https?:|www\./i.test(p.legenda || ''), 'a legenda não leva ligações (o Instagram não as abre; a ligação está na bio)');
  if (p.lugar !== undefined) ok(LUGARES.includes(p.lugar), `lugar (o fundo do vídeo) tem de ser um de: ${LUGARES.join(', ')}`);
  const beats = Array.isArray(p.beats) ? p.beats : [];
  ok(beats.length >= lim.falas[0] && beats.length <= lim.falas[1], `entre ${lim.falas[0]} e ${lim.falas[1]} falas (beats)`);
  let palavras = 0;
  beats.forEach((b, i) => {
    const onde = `fala ${i + 1}`;
    ok(typeof b.texto === 'string' && b.texto.trim().length > 0 && b.texto.length <= 130, `${onde}: texto vazio ou com mais de 130 caracteres`);
    if (!process.env.PLANO_ANTIGO) ok(!/(^|[.!?,]\s+)(relax|don['’]?t panic|calm down|chill)\b/i.test(b.texto || ''), `${onde}: nada de «Relax!», «Don't panic!» nem parecidos (o Miguel não gosta): entra logo no assunto`);
    ok(CENAS.includes(b.cena), `${onde}: cena "${b.cena}" não existe (cenas: ${CENAS.join(', ')})`);
    ok(!/verdejar/i.test(b.texto || ''), `${onde}: o vídeo não diz "Verdejar" (regra do Miguel)`);
    ok(!/https?:|www\.|\.com\b/i.test(b.texto || ''), `${onde}: sem endereços na fala`);
    ok(!/\b\d+\s*(days?|weeks?|times a)\b/i.test(b.texto || ''), `${onde}: sem números de rega ("every 7 days"): cada casa é diferente, e os números são da app`);
    (b.enfase || []).forEach((w) => ok((b.texto || '').toLowerCase().includes(String(w).toLowerCase()), `${onde}: a ênfase "${w}" não está no texto`));
    ok((b.enfase || []).length <= 2, `${onde}: no máximo 2 palavras em ênfase`);
    if (b.lugar !== undefined) ok(LUGARES.includes(b.lugar), `${onde}: lugar "${b.lugar}" não existe (lugares: ${LUGARES.join(', ')})`);
    if (b.cena === 'item') { ok(b.item && typeof b.item === 'object', `${onde}: a cena "item" precisa de "item"`); if (b.item) { cfg(b.item, `${onde}.item`); ok(typeof b.item.nome === 'string' && b.item.nome.length > 1 && b.item.nome.length <= 22, `${onde}.item.nome (até 22 caracteres) em falta`); } }
    if (b.cena !== 'link') palavras += (b.texto || '').split(/\s+/).filter(Boolean).length;
  });
  e.push(...validarSons(beats));
  const ult = beats.at(-1), pen = beats.at(-2);
  ok(ult && ult.cena === 'link' && /^Comment APP and I'll send you the link!?$/.test((ult.texto || '').trim()), 'a última fala é exatamente "Comment APP and I\'ll send you the link!" (APP em maiúsculas) com a cena "link"');
  ok(pen && pen.cena === 'app' && /\bapp\b/i.test(pen.texto || ''), 'a penúltima fala tem a cena "app" e fala de uma app');
  ok(beats[0] && beats[0].cena !== 'app' && beats[0].cena !== 'link', 'a primeira fala é o hook (não pode ser "app" nem "link")');
  ok(beats[0] && (beats[0].texto || '').split(/\s+/).length <= 9, 'o hook tem no máximo 9 palavras (2 segundos)');
  const hook = (beats[0]?.texto || '').trim();
  ok(!/^(hey|hi|hello|today|so,?|did you know|in this video|let's|let me|welcome|here's how|watering a plant)\b/i.test(hook), 'o hook começa logo pelo problema: sem rodeios ("Today…", "Did you know…", "Hey…")');
  ok(/[?!]$/.test(hook), 'o hook acaba em "?!", "?" ou "!"');
  ok(PADROES.includes(p.padrao), `padrao (o padrão do hook) tem de ser um de: ${PADROES.join(', ')}`);
  const t = typeof p.titulo === 'string' ? p.titulo.trim() : '';
  ok(t.length >= 3 && t.length <= 34 && t.split(/\s+/).length <= 6, 'titulo (o título fixo no topo: o hook em versão curta, até 6 palavras e 34 caracteres) em falta');
  ok(!/verdejar|https?:|www\./i.test(t) && !/\b\d+\s*(days?|weeks?|times a)\b/i.test(t), 'o titulo não diz "Verdejar", não tem endereços nem números de rega');
  // a capa (a imagem do Reel no perfil). Sem ela, a capa usa o título fixo.
  const vc = (c, q) => {
    if (c === undefined) return;
    ok(c && typeof c.texto === 'string' && c.texto.length >= 8 && c.texto.length <= 34, `${q}capa.texto (a frase da capa): 8 a 34 caracteres`);
    if (c?.destaque) ok(c.texto.split(/\s+/).map((w) => w.toLowerCase().replace(/[^a-z0-9']/g, '')).includes(c.destaque.toLowerCase().replace(/[^a-z0-9']/g, '')), `${q}capa.destaque tem de ser uma palavra de capa.texto`);
    ok(!/verdejar|https?:|www\./i.test(c?.texto || ''), `${q}a capa não diz "Verdejar" nem tem endereços`);
  };
  ok(p.capa !== undefined, 'capa em falta: {"texto": "...", "destaque": "..."} (a imagem do Reel no perfil)');
  vc(p.capa, ''); vc(p.cartoon?.capa, 'cartoon: ');
  if (p.modelo === 'lista') {
    const nomes = new Set(beats.filter((b) => b.cena === 'item').map((b) => (b.item?.nome || '').toLowerCase()));
    ok(nomes.size >= 2 && nomes.size <= 4, 'uma lista mostra entre 2 e 4 plantas diferentes (cenas "item")');
  }
  const seg = lim === LIMITES.classico ? 'mais ou menos 20 a 65 s' : 'mais ou menos 10 a 50 s';
  ok(palavras >= lim.palavras[0] && palavras <= lim.palavras[1], `entre ${lim.palavras[0]} e ${lim.palavras[1]} palavras faladas (${seg}, com calma; tem ${palavras})`);
  if (p.pronuncia !== undefined) ok(typeof p.pronuncia === 'object', 'pronuncia é um objeto {"palavra": "como se diz"}');
  // O segundo vídeo (estilo cartoon): o mesmo artigo, mas é a planta que fala, na primeira pessoa.
  if (p.cartoon !== undefined) {
    const c = p.cartoon || {};
    const cb = Array.isArray(c.beats) ? c.beats : [];
    const { cartoon, ...resto } = p;
    validar({ ...resto, ...c, beats: cb }, '', LIMITES.cartoon).forEach((m) => e.push(`cartoon: ${m}`));
    const eu = cb.filter((b) => b.cena !== 'link' && /\b(i|i'm|i'll|i've|me|my|mine)\b/i.test(b.texto || '')).length;
    ok(eu * 2 >= cb.filter((b) => b.cena !== 'link').length, 'cartoon: a planta fala na primeira pessoa («I», «me», «my») em pelo menos metade das falas');
    cb.forEach((b, i) => {
      if (b.etiqueta !== undefined) ok(typeof b.etiqueta === 'string' && b.etiqueta.length <= 26 && b.etiqueta.split(/\s+/).length <= 4, `cartoon, fala ${i + 1}: etiqueta até 4 palavras e 26 caracteres`);
      if (b.carimbo !== undefined) ok(typeof b.carimbo === 'string' && b.carimbo.length <= 20 && b.carimbo.split(/\s+/).length <= 3, `cartoon, fala ${i + 1}: carimbo até 3 palavras e 20 caracteres`);
      if (b.secao !== undefined) ok(typeof b.secao === 'string' && b.secao.length <= 30, `cartoon, fala ${i + 1}: secao até 30 caracteres`);
    });
  }
  return e;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let falhou = false;
  for (const f of process.argv.slice(2)) {
    let p;
    try { p = JSON.parse(readFileSync(f, 'utf8')); } catch (err) { console.error(`${f}: JSON inválido (${err.message})`); falhou = true; continue; }
    const erros = validar(p, f);
    if (erros.length) { falhou = true; console.error(`${f}:\n  - ${erros.join('\n  - ')}`); } else console.log(`${f}: OK`);
  }
  process.exit(falhou ? 1 : 0);
}
