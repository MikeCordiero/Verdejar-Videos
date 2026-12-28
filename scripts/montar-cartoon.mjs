// Renderiza o vídeo do estilo cartoon (Remotion, remotion/src/cartoon) a partir dos tempos da voz.
// Uso: node scripts/montar-cartoon.mjs <pasta> [Composicao]   (com <pasta>/tempos.json e <pasta>/voz.wav)
// A composição por omissão é «Cartoon»; os educativos usam «Mundo» (3D, remotion/src/mundo) ou,
// nos planos antigos, «Explica».
// Escreve <pasta>/video.mp4. A música de fundo é escolhida e misturada como no estilo de sempre
// (a mesma faixa do artigo, baixinha e a baixar quando a voz fala).
// REMOTION_CHROME (opcional): um Chrome já instalado, onde o do Remotion não se pode descarregar.
import { readFileSync, writeFileSync, existsSync, readdirSync, copyFileSync, rmSync } from 'node:fs';
import { join, resolve, basename } from 'node:path';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const pasta = resolve(process.argv[2]);
const raiz = resolve(new URL('..', import.meta.url).pathname);
const rem = join(raiz, 'remotion');
const plano = JSON.parse(readFileSync(join(pasta, 'tempos.json'), 'utf8'));
const composicao = process.argv[3] || 'Cartoon';

const dirMusica = join(raiz, 'assets/musica');
const faixas = existsSync(dirMusica) ? readdirSync(dirMusica).filter((f) => /\.(mp3|m4a|aac|wav|ogg|flac)$/i.test(f)).sort() : [];
const chave = plano.artigo?.endereco || plano.endereco || basename(pasta);
const faixa = process.env.MUSICA === 'nenhuma' ? null : faixas.length ? faixas[createHash('sha256').update(chave).digest().readUInt32BE(0) % faixas.length] : null;
const m4a = join(pasta, 'voz.m4a');
if (faixa) {
  const d = plano.duracao, fim = Math.max(0, d - 2.5).toFixed(2);
  const filtro =
    `[1:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-30:TP=-6:LRA=11,atrim=0:${d},asetpts=N/SR/TB,` +
    `afade=t=in:d=0.8,afade=t=out:st=${fim}:d=2.5[m];` +
    `[0:a]aformat=sample_rates=48000:channel_layouts=stereo,asplit=2[v][sc];` +
    `[m][sc]sidechaincompress=threshold=0.015:ratio=8:attack=30:release=600[md];` +
    `[v][md]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[out]`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(pasta, 'voz.wav'), '-stream_loop', '-1', '-i', join(dirMusica, faixa),
    '-filter_complex', filtro, '-map', '[out]', '-ar', '48000', '-ac', '2', '-c:a', 'aac', '-b:a', '160k', m4a]);
  console.log(`música: ${faixa}`);
} else {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', join(pasta, 'voz.wav'), '-ar', '48000', '-ac', '2', '-c:a', 'aac', '-b:a', '160k', m4a]);
}

// O áudio tem de estar em remotion/public/ (staticFile); um nome por artigo.
const nomeAudio = `voz-${chave}.m4a`;
copyFileSync(m4a, join(rem, 'public', nomeAudio));
const props = join(pasta, 'props.json');
writeFileSync(props, JSON.stringify({ plano, audio: nomeAudio }));
const bruto = join(pasta, 'video-bruto.mp4');
const args = ['remotion', 'render', composicao, bruto, `--props=${props}`, '--log=error', '--codec=h264', '--crf=16'];
// O estilo «mundo» é 3D: sem placa gráfica, o Chrome desenha-o no processador (swangle).
if (composicao === 'Mundo') args.push('--gl=swangle', '--timeout=120000');
if (process.env.ESCALA) args.push(`--scale=${process.env.ESCALA}`); // só para ver depressa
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
