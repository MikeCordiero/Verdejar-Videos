// Renderiza o vídeo do estilo cartoon (Remotion, remotion/src/cartoon) a partir dos tempos da voz.
// Uso: node scripts/montar-cartoon.mjs <pasta> [Composicao]   (com <pasta>/tempos.json e <pasta>/voz.wav)
// A composição por omissão é «Cartoon»; os educativos usam «Explica» (remotion/src/explica).
// Escreve <pasta>/video.mp4. Os efeitos sonoros e a música são os de todos os vídeos (audio.mjs).
// REMOTION_CHROME (opcional): um Chrome já instalado, onde o do Remotion não se pode descarregar.
import { readFileSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { execFileSync } from 'node:child_process';
import { misturar } from './audio.mjs';

const pasta = resolve(process.argv[2]);
const raiz = resolve(new URL('..', import.meta.url).pathname);
const rem = join(raiz, 'remotion');
const plano = JSON.parse(readFileSync(join(pasta, 'tempos.json'), 'utf8'));
const composicao = process.argv[3] || 'Cartoon';

const chave = plano.artigo?.endereco || plano.endereco || basename(pasta);
// A voz, os efeitos sonoros e a música (scripts/audio.mjs) → voz.m4a
const m4a = misturar(plano, pasta);

// O áudio tem de estar em remotion/public/ (staticFile); um nome por artigo.
const nomeAudio = `voz-${chave}.m4a`;
copyFileSync(m4a, join(rem, 'public', nomeAudio));
const props = join(pasta, 'props.json');
writeFileSync(props, JSON.stringify({ plano, audio: nomeAudio }));
const bruto = join(pasta, 'video-bruto.mp4');
const args = ['remotion', 'render', composicao, bruto, `--props=${props}`, '--log=error', '--codec=h264', '--crf=16'];
if (process.env.REMOTION_CHROME) args.push(`--browser-executable=${process.env.REMOTION_CHROME}`);
try { execFileSync('npx', args, { cwd: rem, stdio: 'inherit' }); } finally { rmSync(join(rem, 'public', nomeAudio), { force: true }); }
// No formato que a Meta pede para os Reels, como no estilo de sempre (montar.mjs): H.264 High 4.1,
// yuv420p em gama de vídeo, BT.709, fotograma-chave a cada 2 s, AAC 48 kHz estéreo.
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', bruto, '-i', m4a, '-map', '0:v', '-map', '1:a',
  '-vf', 'scale=out_range=tv:out_color_matrix=bt709,format=yuv420p',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-maxrate', '10M', '-bufsize', '20M', '-profile:v', 'high', '-level', '4.1',
  '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-g', '60',
  '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-ac', '2', '-shortest', '-movflags', '+faststart', join(pasta, 'video.mp4')]);
rmSync(bruto, { force: true });
console.log(`vídeo ${composicao}: ${join(pasta, 'video.mp4')} (${plano.duracao} s)`);
