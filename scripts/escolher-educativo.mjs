// Escolhe o plano educativo que sai hoje (fluxo .github/workflows/educativos.yml, execuções agendadas).
// Uso: node scripts/escolher-educativo.mjs <releases.json>   (a lista de releases do GitHub)
// Escreve o endereço escolhido (ou nada) no stdout; as explicações vão para o stderr.
//
// - Só entre as 15:00 e as 23:59 de Portugal (o GitHub às vezes dispara um agendamento com horas
//   de atraso: antes tarde que nunca, mas um disparo de madrugada ou de manhã não publica nada).
// - O plano com "data" de hoje, se ainda não saiu.
// - Se hoje não há plano nenhum, o mais antigo que ficou por publicar, desde que hoje ainda não
//   tenha saído nenhum por essa via (nunca dois atrasados no mesmo dia).
import { readFileSync, readdirSync } from 'node:fs';

const lisboa = (d) => d.toLocaleString('sv-SE', { timeZone: 'Europe/Lisbon' }); // «2026-12-16 21:30:00»
const agora = lisboa(process.env.AGORA ? new Date(process.env.AGORA) : new Date()); // AGORA: só para testar
const hoje = agora.slice(0, 10);
const hora = agora.slice(11, 16);
const diz = (m) => console.error(m);

if (hora < '15:00') { diz(`São ${hora} em Portugal: fora da janela da noite, não publico.`); process.exit(0); }

const releases = JSON.parse(readFileSync(process.argv[2], 'utf8')).filter((r) => r.tag_name.startsWith('edu-'));
const publicados = new Set(releases.filter((r) => !r.prerelease).map((r) => r.tag_name.slice(4)));
const planos = readdirSync('educativos').filter((f) => f.endsWith('.json')).map((f) => {
  const p = JSON.parse(readFileSync(`educativos/${f}`, 'utf8'));
  return { e: f.slice(0, -5), data: p.data || '' };
}).filter((p) => p.data);

const deHoje = planos.filter((p) => p.data === hoje);
if (deHoje.length) {
  const falta = deHoje.find((p) => !publicados.has(p.e));
  if (falta) console.log(falta.e);
  else diz(`O plano de hoje (${deHoje.map((p) => p.e).join(', ')}) já saiu.`);
  process.exit(0);
}
diz(`::warning::Não há plano educativo com "data": "${hoje}".`);
const atrasados = planos.filter((p) => p.data < hoje && !publicados.has(p.e)).sort((a, b) => a.data.localeCompare(b.data));
const atrasadoHoje = releases.some((r) => !r.prerelease && lisboa(new Date(r.published_at || r.created_at)).slice(0, 10) === hoje);
if (atrasados[0] && !atrasadoHoje) console.log(atrasados[0].e);
else diz('Nada para publicar hoje.');
