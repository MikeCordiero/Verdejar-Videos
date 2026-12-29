// O som dos vídeos: a voz, os efeitos sonoros (assets/sons/) e a música (assets/musica/).
// Usado por montar.mjs e montar-cartoon.mjs, ou seja, por todos os vídeos.
// Os efeitos escolhem-se sozinhos, pelos tempos da voz:
//  - uma passagem suave nas mudanças de cena (no silêncio entre as falas) e um impacto no hook;
//  - o som do que se está a dizer («water» → água, «cut» → tesoura, «heart» → coração…);
//  - um «pop» nas palavras em ênfase, notas a subir nas listas, sons próprios no fim.
// Cada fala pode mandar: "som": "tesoura" · "som": [{"som": "gota", "em": "water"}] · "som": [] (nenhum).
// À mão: SONS=sim põe os efeitos, SONS=nenhuns tira-os; MUSICA=<ficheiro> escolhe a faixa; MUSICA=nenhuma tira-a.
// Só para ver a lista: node scripts/audio.mjs <pasta com tempos.json>
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const raiz = resolve(new URL('..', import.meta.url).pathname);
const dirSons = join(raiz, 'assets/sons');
export const SONS = JSON.parse(readFileSync(join(dirSons, 'sons.json'), 'utf8'));

// O que se diz → o que se ouve. A primeira regra que servir ganha.
const PALAVRAS = [
  [/^(simmer|boil|boiling|steep|bubbles?|bubbling|broth|soup)$/, 'bolhas'],
  [/^(fry|frying|sizzles?|sizzling|roast|roasted)$/, 'fritar'],
  [/^(overwater(ed|ing)?|drown(s|ed|ing)?|soggy|flood(ed|ing)?|splash|rinse|rinsing|rot|rots|rotting)$/, 'chape'],
  [/^(drips?|dripping|drops?|droplets?|drains?|drainage|damp|moist|mist)$/, 'gota'],
  [/^(water|waters|watering|watered|pour|pours|pouring|soak|soaked|thirsty|drink|drinks|sip|tea)$/, 'agua'],
  [/^(cut|cuts|cutting|cuttings|trim|snip|prune|pruning|pinch|chop|chopped|scissors)$/, 'tesoura'],
  [/^(soil|dig|repot|repotting|bury|dirt|compost|seeds?|sow)$/, 'terra'],
  [/^(tear|rustle|foliage|salad|herbs?|leafy)$/, 'folhas'],
  [/^(hearts?|heartbeat|blood|pulse)$/, 'coracao'],
  [/^(fridge|freeze|freezing|frost|frosty|ice|icy|snow)$/, 'gelo'],
  [/^(cold|draughts?|drafts?|draughty|drafty|wind|windy|breeze|breathe|breathing|radiators?|heating)$/, 'vento'],
  [/^(birds?|birdsong|morning|spring|outdoors|outside|garden)$/, 'passaros'],
  [/^(bees?|pollinators?|buzz)$/, 'abelha'],
  [/^(cats?|kittens?)$/, 'gato'],
  [/^(minutes?|hours?|clock|timer|wait)$/, 'relogio'],
  [/^(calendar|weeks?|months?|schedule|sunday|monday)$/, 'pagina'],
  [/^(glass|jar|jars|bottle|vase|lid)$/, 'vidro'],
  [/^(locked|lock|trapped)$/, 'cadeado'],
  [/^(lamp|switch|dim)$/, 'interruptor'],
  [/^(phone|app)$/, 'toque'],
  [/^(money|cheap|cost|save money)$/, 'moeda'],
  [/^(grow|grows|growing|growth|sprouts?|blooms?|blooming|recovers?)$/, 'crescer'],
  [/^(wilt|wilts|wilting|droops?|drooping|limp|shrivels?|shrivelled)$/, 'murchar'],
  [/^(wrong|mistakes?|kills?|killing|toxic|poison|poisonous|dying|dead|die|ruins?|worst|myth|never)$/, 'errado'],
  [/^(perfect|right|secret|trick|yes|relax|happy|safe|good)$/, 'certo'],
  [/^(sun|sunny|sunniest|sunlight|sunshine|light|bright|brighter|glow|glows|shine|shiny)$/, 'brilho'],
];
// Os efeitos entram nos vídeos publicados? Desligados até o Miguel ver um exemplo e aprovar.
// (SONS=sim liga-os à mão, para fazer exemplos.)
const LIGADOS = false;
// O volume de todos os efeitos de uma vez (dB): mais alto ou mais baixo em relação à voz.
const VOLUME = 3;
// As cenas do vídeo clássico e do cartoon que têm um som próprio (se a fala não o disser).
const CENAS = { triste: 'murchar', copo: 'agua', afogar: 'chape', regar: 'agua', dedo: 'terra', calendario: 'pagina', frio: 'vento', 'ar-seco': 'vento', 'sol-forte': 'brilho', feliz: 'certo' };
const limpa = (w) => w.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9'-]/g, '');

/** A lista dos efeitos de um plano com tempos: [{ som, t, ganho }] (t = quando começa a tocar). */
export function efeitos(plano) {
  const out = [], ultimo = {}, vezes = {};
  const B = plano.beats || [];
  const falta = (n) => { if (!SONS[n]) throw new Error(`som "${n}" não existe (há: ${Object.keys(SONS).join(', ')})`); };
  const por = (som, t, extra = 0) => {
    falta(som);
    out.push({ som, t: Math.max(0, +(t - SONS[som].sinc).toFixed(3)), ganho: SONS[som].ganho + extra });
    ultimo[som] = t; vezes[som] = (vezes[som] || 0) + 1;
  };
  // Um som repetido muitas vezes cansa: no máximo 3 vezes por vídeo, com 6 s entre elas.
  const pode = (som, t) => (vezes[som] || 0) < 3 && t - (ultimo[som] ?? -99) > 6;
  let pop = 0, passagem = 0, item = 0;
  B.forEach((b, i) => {
    const w = b.palavras || [];
    const quando = (txt) => w.find(([x]) => limpa(x) === limpa(String(txt)))?.[1];
    // a mudança de cena, no silêncio antes da fala
    if (i > 0) por(`passagem-${(passagem++ % 3) + 1}`, b.t0 - 0.22);
    if (b.som !== undefined && b.som !== null) {
      for (const s of [b.som].flat()) {
        const o = typeof s === 'string' ? { som: s } : s;
        const t = o.em === undefined ? b.t0 + 0.05 : quando(o.em);
        if (t === undefined) throw new Error(`fala ${i + 1}: o som "${o.som}" pede a palavra "${o.em}", que não está no texto`);
        por(o.som, t);
      }
      return;
    }
    const enf = new Set((b.enfase || []).flatMap((x) => String(x).split(/\s+/)).map(limpa));
    if (b.cena === 'lista') {
      // uma nota por passo, a subir: no princípio e depois de cada vírgula (ou do «and»)
      let n = 0, novo = true;
      w.forEach(([x, t]) => { if (novo && limpa(x) !== 'and' && n < 4) { por(`nota-${++n}`, t); novo = false; } if (/[,;:]$/.test(x)) novo = true; });
      return;
    }
    if (b.cena === 'fim') {
      for (const [x, t] of w) { const l = limpa(x); if (l === 'save') por('guardar', t); else if (l === 'send' || l === 'share') por('enviar', t); else if (l === 'follow') por('seguir', t); }
      return;
    }
    if (b.cena === 'link') { por('mensagem', quando('app') ?? b.t0); return; }
    if (b.cena === 'app') { por('toque', quando('app') ?? b.t0); return; }
    if (b.cena === 'item') { por(`nota-${Math.min(4, ++item)}`, b.t0); }
    // o hook: um impacto na palavra forte
    const postos = [];
    if (i === 0) {
      por('pop-3', 0.02);
      const f = w.find(([x]) => enf.has(limpa(x)))?.[1];
      if (f !== undefined) { por('impacto', f); postos.push(f); }
    }
    // o som do que se diz: primeiro as palavras em ênfase, depois as outras; um por fala
    const cand = w.map(([x, t]) => ({ x: limpa(x), t })).map((c) => ({ ...c, som: PALAVRAS.find(([r]) => r.test(c.x))?.[1] }))
      .filter((c) => c.som && pode(c.som, c.t)).sort((a, z) => enf.has(z.x) - enf.has(a.x));
    if (cand[0]) { por(cand[0].som, cand[0].t, postos.length ? -2 : 0); postos.push(cand[0].t); }
    else if (CENAS[b.cena] && i > 0 && pode(CENAS[b.cena], b.t0)) { por(CENAS[b.cena], b.t0 + 0.1); postos.push(b.t0 + 0.1); }
    // «pop» nas palavras em ênfase que não tiveram som
    for (const [x, t] of w) if (enf.has(limpa(x)) && postos.every((p) => Math.abs(p - t) > 0.7)) { por(`pop-${(pop++ % 3) + 1}`, t); postos.push(t); }
  });
  return out.sort((a, z) => a.t - z.t);
}

/** Confere o campo "som" das falas de um plano (para os validadores). Devolve os erros. */
export function validarSons(beats) {
  const e = [];
  (beats || []).forEach((b, i) => {
    if (b.som === undefined || b.som === null) return;
    for (const s of [b.som].flat()) {
      const o = typeof s === 'string' ? { som: s } : s || {};
      if (!SONS[o.som]) e.push(`fala ${i + 1}: o som "${o.som}" não existe (há: ${Object.keys(SONS).join(', ')})`);
      if (o.em !== undefined && !(b.texto || '').split(/\s+/).map(limpa).includes(limpa(String(o.em)))) e.push(`fala ${i + 1}: a palavra "${o.em}" do som não está no texto`);
    }
  });
  return e;
}

const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args]);
const FMT = 'aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo';

/** Mistura voz.wav + efeitos + música em <pasta>/voz.m4a. */
export function misturar(plano, pasta) {
  const d = plano.duracao, voz = join(pasta, 'voz.wav'), m4a = join(pasta, 'voz.m4a');
  let sons = [];
  // Um problema nos efeitos nunca tira o vídeo do ar: sai só com a voz.
  if (process.env.SONS ? process.env.SONS !== 'nenhuns' : LIGADOS) try { sons = efeitos(plano).filter((s) => s.t < d - 0.1); } catch (erro) { console.log(`::warning::Sem efeitos sonoros: ${erro.message}`); }

  // A música: uma faixa por artigo (a mesma dá sempre a mesma), igualada e bem por baixo da voz,
  // a baixar ainda mais quando a voz fala; entra e sai em fade. Sem faixas, não há.
  const dirMusica = join(raiz, 'assets/musica');
  const faixas = existsSync(dirMusica) ? readdirSync(dirMusica).filter((f) => /\.(mp3|m4a|aac|wav|ogg|flac)$/i.test(f)).sort() : [];
  const chave = plano.artigo?.endereco || plano.endereco || basename(pasta);
  let faixa = null;
  if (process.env.MUSICA === 'nenhuma') faixa = null;
  else if (process.env.MUSICA) { faixa = faixas.find((f) => f === basename(process.env.MUSICA)); if (!faixa) throw new Error(`MUSICA: não há ${process.env.MUSICA} em assets/musica/`); }
  else if (faixas.length) faixa = faixas[createHash('sha256').update(chave).digest().readUInt32BE(0) % faixas.length];

  const ent = ['-i', voz], f = [`[0:a]${FMT},apad=whole_dur=${d}[voz]`], juntar = ['[voz]'];
  sons.forEach((s, i) => {
    ent.push('-i', join(dirSons, `${s.som}.flac`));
    f.push(`[${i + 1}:a]${FMT},volume=${s.ganho + VOLUME}dB,adelay=${Math.round(s.t * 1000)}:all=1[s${i}]`);
    juntar.push(`[s${i}]`);
  });
  if (faixa) {
    ent.push('-stream_loop', '-1', '-i', join(dirMusica, faixa));
    f[0] = f[0].replace('[voz]', ',asplit=2[voz][sc]');
    f.push(`[${sons.length + 1}:a]${FMT},loudnorm=I=-30:TP=-6:LRA=11,atrim=0:${d},asetpts=N/SR/TB,afade=t=in:d=0.8,afade=t=out:st=${Math.max(0, d - 2.5).toFixed(2)}:d=2.5[m]`,
      '[m][sc]sidechaincompress=threshold=0.015:ratio=8:attack=30:release=600[md]');
    juntar.push('[md]');
  }
  f.push(`${juntar.join('')}amix=inputs=${juntar.length}:duration=first:normalize=0,alimiter=limit=0.84:level=false,atrim=0:${d}[out]`);
  ff([...ent, '-filter_complex', f.join(';'), '-map', '[out]', '-ar', '48000', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', m4a]);
  console.log(`efeitos: ${sons.length} · música: ${faixa || 'nenhuma'}`);
  return m4a;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const p = JSON.parse(readFileSync(join(resolve(process.argv[2]), 'tempos.json'), 'utf8')), S = efeitos(p);
  p.beats.forEach((b, i) => {
    const ate = p.beats[i + 1]?.t0 - 0.5 || Infinity;
    console.log(`${b.t0.toFixed(1).padStart(5)}  ${b.texto}\n       ${S.filter((s) => s.t >= (i ? b.t0 - 0.5 : 0) && s.t < ate).map((s) => `${s.som}@${s.t.toFixed(1)}`).join('  ')}`);
  });
  console.log(`${S.length} efeitos em ${p.duracao} s`);
}
