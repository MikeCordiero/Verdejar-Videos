// Tira do plano o guião do segundo vídeo (estilo cartoon, a planta fala na primeira pessoa).
// Uso: node scripts/plano-cartoon.mjs planos/<endereco>.json saida/<endereco>/cartoon/plano.json
// Escreve um plano igual ao original mas com as falas de "cartoon.beats" (o resto — planta,
// lugar, legenda, título, pronúncia — é o mesmo). Sai com 2 se o plano não tiver cartoon.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const [entrada, saida] = process.argv.slice(2);
const p = JSON.parse(readFileSync(entrada, 'utf8'));
if (!p.cartoon || !Array.isArray(p.cartoon.beats)) { console.log('Sem guião cartoon neste plano.'); process.exit(2); }
const { cartoon, ...resto } = p;
const sub = { ...resto, ...cartoon, beats: cartoon.beats, estilo: 'cartoon' };
mkdirSync(dirname(saida), { recursive: true });
writeFileSync(saida, JSON.stringify(sub, null, 1));
console.log(`cartoon: ${sub.beats.length} falas`);
