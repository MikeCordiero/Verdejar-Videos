// O som dos vídeos: a voz, os efeitos sonoros (assets/sons/) e a música (assets/musica/).
// Usado por montar.mjs e montar-cartoon.mjs, ou seja, por todos os vídeos.
// Os efeitos escolhem-se sozinhos, pelos tempos da voz, e com conta e medida (o Miguel: «não
// exageres»): no máximo um a cada 5 s, em média, e nunca dois colados. Entram por esta ordem:
//  1. os que o plano pede: "som": "tesoura" · "som": {"som": "gota", "em": "water"} (só quando se diz)
//  2. um impacto na palavra forte do hook; o fim (guardar, enviar, seguir, mensagem); as notas da lista
//  3. o som do que se diz («water» → água, «cut» → tesoura…), primeiro nas palavras em ênfase
//  4. uma passagem suave onde muda a secção; o som próprio da cena; um «pop» numa ênfase
// "som": [] deixa a fala só com a voz. Cada som tem variantes (agua, agua-2…): cada vídeo usa a sua.
// À mão: SONS=nenhuns tira os efeitos; MUSICA=<ficheiro> escolhe a faixa; MUSICA=nenhuma tira-a.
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
  [/^(drips?|dripping|drops?|droplets?|drains?|drainage|damp|moist)$/, 'gota'],
  [/^(water|waters|watering|watered|pour|pours|pouring|soak|soaked|thirsty)$/, 'agua'],
  [/^(drink|drinks|sip|sips)$/, 'beber'],
  [/^(crunch|crunchy|chew|bite|eat|eating)$/, 'mastigar'],
  [/^(mist|misting|spray|spraying)$/, 'borrifar'],
  [/^(rain|rainy)$/, 'chuva'],
  [/^(forest|woods|trees)$/, 'floresta'],
  [/^(night|nights|bedtime|asleep)$/, 'grilos'],
  [/^(chop|chopped|chopping|slice|sliced|slices|dice|diced)$/, 'faca'],
  [/^(cut|cuts|cutting|cuttings|trim|snip|prune|pruning|pinch|scissors)$/, 'tesoura'],
  [/^(soil|dig|repot|repotting|bury|dirt|compost|seeds?|sow)$/, 'terra'],
  [/^(tear|rustle|foliage|salad|herbs?|leafy)$/, 'folhas'],
  [/^(hearts?|heartbeat|blood|pulse)$/, 'coracao'],
  [/^(fridge)$/, 'frigorifico'],
  [/^(freeze|freezing|frost|frosty|ice|icy|snow)$/, 'gelo'],
  [/^(cold|draughts?|drafts?|draughty|drafty|wind|windy|breeze|radiators?|heating)$/, 'vento'],
  [/^(breathe|breathing|breath|exhale)$/, 'suspiro'],
  [/^(birds?|birdsong|morning|spring|outdoors|outside|garden)$/, 'passaros'],
  [/^(bees?|pollinators?|buzz)$/, 'abelha'],
  [/^(cats?|kittens?)$/, 'gato'],
  [/^(minutes?|hours?|clock|timer|wait)$/, 'relogio'],
  [/^(calendar|weeks?|months?|schedule|sunday|monday)$/, 'pagina'],
  [/^(glass|jar|jars|bottle|vase|lid)$/, 'vidro'],
  [/^(locked|lock|trapped)$/, 'cadeado'],
  [/^(lamp|switch|dim)$/, 'interruptor'],
  [/^(phone|app)$/, 'toque'],
  [/^(money|cheap|cost)$/, 'moeda'],
  [/^(grow|grows|growing|growth|sprouts?|blooms?|blooming|recovers?)$/, 'crescer'],
  [/^(wilt|wilts|wilting|droops?|drooping|limp|shrivels?|shrivelled)$/, 'murchar'],
  [/^(wrong|mistakes?|kills?|killing|toxic|poison|poisonous|dying|dead|die|ruins?|worst|myth|never)$/, 'errado'],
  [/^(perfect|right|secret|trick|yes|relax|happy|safe|good)$/, 'certo'],
  [/^(sun|sunny|sunniest|sunlight|sunshine|light|bright|brighter|glow|glows|shine|shiny)$/, 'brilho'],
];
// O volume de todos os efeitos de uma vez (dB): mais alto ou mais baixo em relação à voz.
const VOLUME = 3;
// As cenas do vídeo clássico e do cartoon que têm um som próprio (se a fala não o disser).
const CENAS = { triste: 'murchar', copo: 'agua', afogar: 'chape', regar: 'agua', dedo: 'terra', calendario: 'pagina', frio: 'vento', 'ar-seco': 'vento', 'sol-forte': 'brilho', feliz: 'certo' };
const limpa = (w) => w.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9'-]/g, '');

const CADA = 5;      // em média, um efeito a cada 5 s (no máximo)
const DISTANCIA = 2; // e pelo menos 2 s entre dois efeitos
const sorte = (txt) => createHash('sha256').update(txt).digest().readUInt32BE(0);

/** A lista dos efeitos de um plano com tempos: [{ som, t, ganho }] (t = quando começa a tocar). */
export function efeitos(plano) {
  const B = plano.beats || [], chave = plano.artigo?.endereco || plano.endereco || '';
  const cand = []; // { sons: [[nome, t], …], peso, exato } — a lista de passos é um só candidato
  const por = (peso, sons, exato = false) => cand.push({ peso, sons, exato, t: sons[0][1] });
  const ditas = (b) => (b.palavras || []).map(([x, t]) => ({ x: limpa(x), t, cru: x }));
  let item = 0;
  B.forEach((b, i) => {
    const w = ditas(b), quando = (txt) => w.find((c) => c.x === limpa(String(txt)))?.t;
    if (i > 0) por(b.secao ? 5 : 1, [['passagem', b.t0 - 0.22]]);
    if (b.som !== undefined && b.som !== null) {
      for (const s of [b.som].flat()) {
        const o = typeof s === 'string' ? { som: s } : s, t = o.em === undefined ? b.t0 + 0.05 : quando(o.em);
        if (!SONS[o.som]) throw new Error(`o som "${o.som}" não existe`);
        if (t === undefined) throw new Error(`fala ${i + 1}: a palavra "${o.em}" do som não está no texto`);
        por(10, [[o.som, t]], true);
      }
      return;
    }
    const enf = new Set((b.enfase || []).flatMap((x) => String(x).split(/\s+/)).map(limpa));
    const forte = w.find((c) => enf.has(c.x));
    if (b.cena === 'lista') { // uma nota por passo, a subir
      const notas = []; let novo = true;
      for (const c of w) { if (novo && c.x !== 'and' && notas.length < 4) { notas.push([`nota-${notas.length + 1}`, c.t]); novo = false; } if (/[,;:]$/.test(c.cru)) novo = true; }
      if (notas.length) por(8, notas, true);
    } else if (b.cena === 'fim') {
      for (const c of w) { const som = { save: 'guardar', send: 'enviar', share: 'enviar', follow: 'seguir' }[c.x]; if (som) por(8, [[som, c.t]]); }
    } else if (b.cena === 'link') por(8, [['mensagem', quando('app') ?? b.t0]]);
    else if (b.cena === 'app') por(3, [['toque', quando('app') ?? b.t0]]);
    else {
      if (i === 0 && forte) por(9, [['impacto', forte.t]]);
      if (b.cena === 'item') por(6, [[`nota-${Math.min(4, ++item)}`, b.t0]], true);
      for (const c of w) { const som = PALAVRAS.find(([r]) => r.test(c.x))?.[1]; if (som) por(enf.has(c.x) ? 7 : 4, [[som, c.t]]); }
      if (CENAS[b.cena] && i > 0) por(3, [[CENAS[b.cena], b.t0 + 0.1]]);
      if (forte) por(2, [['pop', forte.t]]);
    }
  });
  // Escolher: do mais importante para o menos, até à conta, sem colar dois nem repetir muito.
  const conta = Math.max(4, Math.round((plano.duracao || 0) / CADA)), out = [], vezes = {};
  cand.sort((a, z) => z.peso - a.peso || a.t - z.t);
  for (const c of cand) {
    if (out.length >= conta) break;
    const base = c.sons[0][0], max = base === 'passagem' ? 4 : 2;
    if (!c.exato && (vezes[base] || 0) >= max) continue;
    if (out.some((o) => c.sons.some(([, t]) => o.sons.some(([, u]) => Math.abs(u - t) < DISTANCIA)))) continue;
    vezes[base] = (vezes[base] || 0) + 1; out.push(c);
  }
  // Que variante toca neste vídeo: muda de vídeo para vídeo, e dentro do vídeo vai rodando.
  const rodar = {};
  const variante = (nome) => {
    const v = Object.keys(SONS).filter((k) => k.replace(/-\d+$/, '') === nome);
    if (!v.length) throw new Error(`o som "${nome}" não existe`);
    rodar[nome] = (rodar[nome] ?? sorte(chave + nome) % v.length) + 1;
    return v[rodar[nome] % v.length];
  };
  return out.sort((a, z) => a.t - z.t).flatMap((c) => c.sons.map(([n, t]) => {
    const som = c.exato ? n : variante(n);
    return { som, t: Math.max(0, +(t - (SONS[som].sinc || 0)).toFixed(3)), ganho: SONS[som].ganho };
  }));
}

/** Confere o campo "som" das falas de um plano (para os validadores). Devolve os erros. */
export function validarSons(beats) {
  const e = [];
  (beats || []).forEach((b, i) => {
    if (b.som === undefined || b.som === null) return;
    if ([b.som].flat().length > 2) e.push(`fala ${i + 1}: no máximo 2 sons`);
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
  if (process.env.SONS !== 'nenhuns') try { sons = efeitos(plano).filter((s) => s.t < d - 0.1); } catch (erro) { console.log(`::warning::Sem efeitos sonoros: ${erro.message}`); }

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
