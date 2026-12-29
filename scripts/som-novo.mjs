// Junta um som novo a assets/sons/ (para ir experimentando), já aparado e ao nível dos outros.
// Vem de duas coleções CC0 no npm (versões fixas): @fastmotion/sfx (SFX Kit by Wyzowl) e game-sound-effects.
//   node scripts/som-novo.mjs --procurar bird              # que sons há com esta palavra
//   node scripts/som-novo.mjs mocho owl-2 "noite, sono"    # junta o «owl-2» com o nome «mocho»
//   (4.º argumento opcional: duração máxima em segundos; por omissão 1.8)
// Um nome acabado em -2, -3… é uma variante: o automático vai rodando entre elas («agua», «agua-2»).
// Precisa de npm e ffmpeg.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const PACOTES = ['@fastmotion/sfx@0.7.0', 'game-sound-effects@0.2.6'];
const raiz = resolve(new URL('..', import.meta.url).pathname), dir = join(raiz, 'assets/sons');
const cache = process.env.SONS_CACHE || join(tmpdir(), 'verdejar-sons');
const andar = (d) => readdirSync(d, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? andar(join(d, f.name)) : [join(d, f.name)]));
const clips = PACOTES.flatMap((p, i) => {
  const d = join(cache, String(i));
  if (!existsSync(join(d, 'package'))) {
    mkdirSync(d, { recursive: true });
    const tgz = execFileSync('npm', ['pack', p, '--silent', '--ignore-scripts', '--pack-destination', d], { encoding: 'utf8' }).trim().split('\n').pop();
    execFileSync('tar', ['xzf', join(d, basename(tgz)), '-C', d]);
  }
  return andar(join(d, 'package')).filter((f) => /\.(flac|mp3)$/.test(f)).map((f) => ({ id: basename(f).replace(/\.\w+$/, ''), f, de: i ? 'game-sound-effects' : 'SFX Kit by Wyzowl' }));
});

const [nome, id, para, maximo] = process.argv.slice(2);
if (nome === '--procurar') { console.log(clips.filter((c) => c.id.toLowerCase().includes((id || '').toLowerCase())).map((c) => c.id).join('  ') || 'nada'); process.exit(0); }
if (!/^[a-z]+(-\d+)?$/.test(nome || '') || !id || !para) { console.error('Uso: som-novo.mjs <nome> <clip> "<para que serve>" [segundos] · ou --procurar <palavra>'); process.exit(1); }
const clip = clips.find((c) => c.id === id);
if (!clip) { console.error(`Não há "${id}". Procura com --procurar.`); process.exit(1); }
const SR = 48000, sons = JSON.parse(readFileSync(join(dir, 'sons.json'), 'utf8'));
// sem os graves que um telemóvel não toca
const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', clip.f, '-ac', '1', '-ar', String(SR), '-af', 'highpass=f=130', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
let x = new Float32Array(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.length));
const pico = (a) => a.reduce((m, v) => Math.max(m, Math.abs(v)), 0), lim = 0.02 * pico(x);
let a = x.findIndex((v) => Math.abs(v) > lim), z = x.length; while (z > a && Math.abs(x[z - 1]) < lim / 4) z--;
const max = Number(maximo || 1.8) * SR, cortado = z - a > max;
x = x.slice(Math.max(0, a - 240), Math.min(z, a + max));
const fade = Math.min(cortado ? 0.35 * SR : 480, x.length / 3) | 0;
for (let i = 0; i < fade; i++) x[x.length - 1 - i] *= (i / fade) ** 1.5;
// o nível: os 100 ms mais fortes a -20 dB, sem picos acima de -3 dB
let soma = 0, forte = 0; const W = SR / 10;
for (let i = 0; i < x.length; i++) { soma += x[i] ** 2 - (i >= W ? x[i - W] ** 2 : 0); forte = Math.max(forte, soma); }
const g = Math.min(0.1 / Math.sqrt(forte / W), 0.708 / pico(x)); x = x.map((v) => v * g);
execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', '-', '-sample_fmt', 's16', join(dir, `${nome}.flac`)], { input: Buffer.from(x.buffer) });
const base = sons[nome.replace(/-\d+$/, '')];
sons[nome] = { para, ganho: base?.ganho ?? -5, sinc: 0, dura: +(x.length / SR).toFixed(2), origem: `${clip.de}: ${id}` };
writeFileSync(join(dir, 'sons.json'), JSON.stringify(sons, null, 1));
console.log(`${nome}: ${sons[nome].dura} s, de ${sons[nome].origem}`);
