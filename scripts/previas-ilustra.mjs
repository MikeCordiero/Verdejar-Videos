// Pré-visualização dos vídeos do estilo «ilustrado», para ver as cenas antes de publicar o plano.
// Uso: node scripts/previas-ilustra.mjs <endereco> [segundos…]            um educativo
//      node scripts/previas-ilustra.mjs <endereco> --narrador [segundos…]  um artigo, o vídeo do narrador
//      node scripts/previas-ilustra.mjs <endereco> --planta [segundos…]    um artigo, o da planta que fala
//   sem segundos: dois fotogramas por fala (a meio e no fim) em folhas de 8, mais a capa.
// Escreve em saida/<endereco>/previas/ (nos artigos, previas-narrador/ e previas-planta/) (folha-1.png, folha-2.png…, capa.png). Os tempos vêm de
// saida/<endereco>/tempos.json, se a voz já foi feita; senão são estimados pelo texto.
// REMOTION_CHROME (opcional): um Chrome já instalado.
import { readFileSync, existsSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2), modo = args.includes('--planta') ? 'planta' : args.includes('--narrador') ? 'narrador' : null;
const [endereco, ...pedidos] = args.filter((x) => !x.startsWith('--'));
if (!/^[a-z0-9-]+$/.test(endereco || '')) { console.error('Uso: node scripts/previas-ilustra.mjs <endereco> [segundos…]'); process.exit(1); }
const raiz = join(import.meta.dirname, '..'), rem = join(raiz, 'remotion'), req = createRequire(join(rem, 'package.json'));
const { bundle } = req('@remotion/bundler'), R = req('@remotion/renderer');
if (!modo && !existsSync(join(rem, `src/ilustra/cenas/${endereco}.tsx`))) { console.error(`Falta remotion/src/ilustra/cenas/${endereco}.tsx`); process.exit(1); }
let plano = JSON.parse(readFileSync(join(raiz, `${modo ? 'planos' : 'educativos'}/${endereco}.json`), 'utf8'));
if (modo === 'planta') plano = { ...plano, ...plano.cartoon, estilo: 'cartoon' }; // como scripts/plano-cartoon.mjs
const voz = join(raiz, `saida/${endereco}/${modo === 'planta' ? 'cartoon/' : ''}tempos.json`);
const feito = existsSync(voz) ? JSON.parse(readFileSync(voz, 'utf8')) : null;
if (feito && feito.beats.every((b, i) => b.texto === plano.beats[i]?.texto) && feito.beats.length === plano.beats.length) {
  plano.duracao = feito.duracao;
  plano.beats.forEach((b, i) => Object.assign(b, { t0: feito.beats[i].t0, t1: feito.beats[i].t1, palavras: feito.beats[i].palavras }));
} else {
  let t = 0.12; // estimativa: ~0,33 s por palavra, 0,5 s entre frases, 0,75 s entre falas
  plano.beats.forEach((b) => {
    b.t0 = t; b.palavras = [];
    b.texto.trim().split(/\s+/).forEach((p, i, a) => { b.palavras.push([p, +t.toFixed(3)]); t += 0.13 + p.length * 0.045; b.t1 = t; if (/[.!?]$/.test(p) && i < a.length - 1) t += 0.5; });
    t += 0.75;
  });
  plano.duracao = +(t + 1.6).toFixed(2);
}
const saida = join(raiz, `saida/${endereco}/previas${modo ? `-${modo}` : ''}`);
rmSync(saida, { recursive: true, force: true }); mkdirSync(saida, { recursive: true });
const inputProps = { plano, audio: null };
const tempos = pedidos.length ? pedidos.map(Number) : plano.beats.flatMap((b) => [(b.t0 + b.t1) / 2, b.t1 - 0.05]);
const serveUrl = await bundle({ entryPoint: join(rem, 'src/index.ts'), rootDir: rem, publicDir: join(rem, 'public') });
const browser = await R.openBrowser('chrome', process.env.REMOTION_CHROME ? { browserExecutable: process.env.REMOTION_CHROME } : {});
const comum = { serveUrl, inputProps, puppeteerInstance: browser };
const composition = await R.selectComposition({ ...comum, id: 'Ilustra' }), capa = await R.selectComposition({ ...comum, id: 'CapaIlustra' });
const fila = tempos.map((t, i) => [t, i]);
await Promise.all([0, 1, 2, 3].map(async () => { while (fila.length) { const [t, i] = fila.shift(); await R.renderStill({ ...comum, composition, frame: Math.min(composition.durationInFrames - 1, Math.round(t * 30)), scale: 0.4, output: join(saida, `q${String(i).padStart(3, '0')}.png`) }); } }));
if (!pedidos.length) await R.renderStill({ ...comum, composition: capa, scale: 0.5, output: join(saida, 'capa.png') });
await browser.close({ silent: true });
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(saida, 'q%03d.png'), '-vf', 'tile=4x2', join(saida, 'folha-%d.png')]);
readdirSync(saida).filter((f) => f.startsWith('q')).forEach((f) => rmSync(join(saida, f)));
console.log(`${tempos.length} fotogramas (${plano.duracao} s${feito ? '' : ', tempos estimados'}): ${readdirSync(saida).map((f) => join(saida, f)).join('\n')}`);
process.exit(0);
