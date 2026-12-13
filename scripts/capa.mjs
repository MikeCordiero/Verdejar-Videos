// Faz a capa de um Reel (a imagem do perfil) a partir do plano, em JPEG 1080×1920.
// Uso: node scripts/capa.mjs <plano.json> <CapaClassico|CapaCartoon|CapaEdu> <saida.jpg>
// A frase vem de plano.capa ({texto, destaque}); sem ela, do título fixo. Remotion (remotion/).
// REMOTION_CHROME (opcional): um Chrome já instalado, onde o do Remotion não se pode descarregar.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';

const [planoPath, comp, saida] = process.argv.slice(2);
const rem = resolve(new URL('../remotion', import.meta.url).pathname);
const plano = JSON.parse(readFileSync(planoPath, 'utf8'));
const tmp = resolve(saida + '.props.json'), png = resolve(saida + '.png');
writeFileSync(tmp, JSON.stringify({ plano: { duracao: 20, ...plano }, audio: null }));
const args = ['remotion', 'still', comp, png, `--props=${tmp}`, '--log=error'];
if (process.env.REMOTION_CHROME) args.push(`--browser-executable=${process.env.REMOTION_CHROME}`);
try {
  execFileSync('npx', args, { cwd: rem, stdio: 'inherit' });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-q:v', '2', resolve(saida)]);
} finally { rmSync(tmp, { force: true }); rmSync(png, { force: true }); }
console.log(`capa: ${saida}`);
