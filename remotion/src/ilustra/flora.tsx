// As plantas dos vídeos dos artigos, por «forma» do plano (folhagem, espada, palmeira, cato, arvore,
// flor e a poinsétia), sem vaso: a raiz em 0,0, a crescer para cima (~450 de alto com s=1).
// murcha 0..1 (cai e amarelece), cresce 0..1. Os nomes conhecidos afinam o desenho (monstera, jade, abeto…).
import React from 'react';
import type { PlantaCfg } from '../cartoon/tipos';
import { cl, lerp, rng } from './arte';
import { Planta } from './plantas';

export type PropsFlora = { t: number; murcha?: number; cresce?: number };
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mistura = (a: string, b: string, k: number) => { const x = hex(a), y = hex(b); return `#${x.map((v, i) => Math.round(lerp(v, y[i], cl(k))).toString(16).padStart(2, '0')).join('')}`; };
const seca = (c: string[], m: number) => c.map((x, i) => mistura(x, ['#E8D089', '#C99A45', '#7A5320', '#F2E2B0'][i], m * 0.75)); // [claro, meio, escuro, nervura]
const VERDES = [['#B7DE82', '#57A357', '#1F5B3F', '#E2F3B4'], ['#8CC777', '#3B8250', '#174A3A', '#C6E6A2'], ['#6FAE72', '#2C6547', '#123A33', '#A9D39B']];

/* folha grande em coração; com «cortes», a da monstera. O pé em 0,0, a ponta em 0,-200 */
export const FolhaGrande: React.FC<{ c: string[]; cortes?: boolean }> = ({ c, cortes }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d={cortes
      ? 'M0 0 C-22 22 -78 14 -94 -26 L-44 -44 L-106 -48 C-114 -72 -112 -92 -104 -110 L-48 -88 L-96 -128 C-86 -150 -72 -164 -56 -176 L-30 -128 L-42 -186 C-28 -196 -12 -202 0 -212 C12 -202 28 -196 42 -186 L30 -128 L56 -176 C72 -164 86 -150 96 -128 L48 -88 L104 -110 C112 -92 114 -72 106 -48 L44 -44 L94 -26 C78 14 22 22 0 0 Z'
      : 'M0 0 C-26 24 -92 12 -96 -48 C-100 -116 -40 -164 0 -212 C40 -164 100 -116 96 -48 C92 12 26 24 0 0 Z'} fill={c[1]} stroke={c[2]} strokeWidth={4.5} />
    {cortes ? <path d="M0 0 C22 22 78 14 94 -26 L44 -44 L106 -48 C114 -72 112 -92 104 -110 L48 -88 L96 -128 C86 -150 72 -164 56 -176 L30 -128 L42 -186 C28 -196 12 -202 0 -212 Z" fill={c[2]} opacity={0.3} />
      : <path d="M0 0 C26 24 92 12 96 -48 C100 -116 40 -164 0 -212 Z" fill={c[2]} opacity={0.3} />}
    <path d="M-20 -14 C-60 -14 -78 -34 -76 -62 C-60 -46 -40 -34 -20 -14 Z M-12 -96 C-34 -108 -50 -124 -40 -150 C-26 -140 -14 -124 -12 -96 Z" fill={c[0]} opacity={0.7} />
    <path d="M0 0 V-198 M0 -34 Q-36 -44 -66 -30 M0 -34 Q36 -44 66 -30 M0 -82 Q-34 -92 -62 -84 M0 -82 Q34 -92 62 -84 M0 -128 Q-20 -138 -40 -142 M0 -128 Q20 -138 40 -142" fill="none" stroke={c[3]} strokeWidth={4} opacity={0.8} />
  </g>
);
const Folhagem: React.FC<PropsFlora & { cortes?: boolean }> = ({ t, murcha: m = 0, cresce = 1, cortes }) => {
  const r = rng(11);
  const fs = Array.from({ length: 13 }, (_, i) => ({ q: (((i * 5) % 13) / 12 - 0.5) * 2, a: r(), z: i / 12 }));
  return <g strokeLinecap="round">{fs.map(({ q, a, z }, i) => {
    const g = cl(cresce * 1.5 - (1 - z) * 0.3 - a * 0.2), H = (400 - Math.abs(q) * 130 - z * 120 + a * 40) * g, ang = q * (48 + m * 34) + Math.sin(t * 1.2 + a * 6) * 1.6, c = seca(VERDES[i % 3], m * (0.6 + a * 0.6));
    return <g key={i} transform={`rotate(${ang})`}><path d={`M0 0 Q${q * 34} ${-H * 0.55} 0 ${-H}`} fill="none" stroke={c[2]} strokeWidth={13} /><path d={`M0 0 Q${q * 34} ${-H * 0.55} 0 ${-H}`} fill="none" stroke={c[0]} strokeWidth={6} />
      <g transform={`translate(0 ${-H}) rotate(${q * 42 + (q < 0 ? -1 : 1) * m * 105 + Math.sin(t * 1.7 + a * 9) * 3}) scale(${(0.74 + a * 0.22) * g})`}><FolhaGrande c={c} cortes={cortes} /></g></g>; })}</g>;
};
const Espada: React.FC<PropsFlora> = ({ t, murcha: m = 0, cresce = 1 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">{[-5, 5, -4, 4, -3, 3, -1.6, 1.6, 0].map((q, i) => {
    const H = (500 - Math.abs(q) * 34 - (i % 3) * 26) * cresce, c = seca(['#8FC489', '#3F7F56', '#1A4636', '#CFE8B0'], m), v = q * (7 + m * 9) + Math.sin(t + i) * 0.7, x = q * 4;
    const d = `M-26 0 C-46 ${-H * 0.35} -36 ${-H * 0.8} ${x} ${-H} C36 ${-H * 0.8} 46 ${-H * 0.35} 26 0 Z`;
    return <g key={i} transform={`translate(${q * 13} 0) rotate(${v})`}><defs><clipPath id={`esp${i}`}><path d={d} /></clipPath></defs><path d={d} fill={c[1]} />
      <g clipPath={`url(#esp${i})`}>{Array.from({ length: 13 }, (_, k) => <path key={k} d={`M-60 ${-k * 42} q15 -20 30 0 t30 0 t30 0 t30 0 v13 q-15 20 -30 0 t-30 0 t-30 0 t-30 0 Z`} fill={k % 2 ? c[0] : c[2]} opacity={0.5} />)}</g>
      <path d={d} fill="none" stroke={mistura('#F2D45C', '#C99A45', m)} strokeWidth={11} /><path d={d} fill="none" stroke={c[2]} strokeWidth={3.5} /><path d={`M-14 -20 C-26 ${-H * 0.35} -18 ${-H * 0.7} -4 ${-H * 0.86}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.35} /></g>; })}</g>
);
const Palmeira: React.FC<PropsFlora> = ({ t, murcha: m = 0, cresce = 1 }) => (
  <g strokeLinecap="round" strokeLinejoin="round">{[-1, 1, -0.76, 0.76, -0.52, 0.52, -0.28, 0.28, 0.04].map((q, i) => {
    const H = (560 - Math.abs(q) * 60 - (i % 2) * 30) * cresce, bx = q * (260 + m * 90), cai = Math.abs(q) * 170 + m * 230, c = seca(VERDES[i % 3], m * 0.9), vv = Math.sin(t * 1.1 + i) * 8;
    const pt = (u: number) => { const a = 1 - u; return [2 * a * u * bx * 0.35 + u * u * (bx + vv), -(2 * a * u * H * 1.05 + u * u * (H - cai))]; };
    const [ex, ey] = pt(1);
    return <g key={i}><path d={`M0 0 Q${bx * 0.35} ${-H * 1.05} ${ex} ${ey}`} fill="none" stroke={c[2]} strokeWidth={11} /><path d={`M0 0 Q${bx * 0.35} ${-H * 1.05} ${ex} ${ey}`} fill="none" stroke={c[0]} strokeWidth={5} />
      {Array.from({ length: 13 }, (_, k) => { const u = 0.34 + k * 0.053, [x, y] = pt(u), [x2, y2] = pt(u + 0.01), dir = (Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 90, L = (150 - Math.abs(k - 5) * 9) * cresce; return [-1, 1].map((s) => <g key={`${k}${s}`} transform={`translate(${x} ${y}) rotate(${dir + s * (48 - k * 2 + m * 26) + Math.sin(t * 2 + k + i) * 2})`}><path d={`M0 0 C-13 ${-L * 0.3} -11 ${-L * 0.7} 0 ${-L} C11 ${-L * 0.7} 13 ${-L * 0.3} 0 0 Z`} fill={s > 0 ? c[1] : mistura(c[1], c[0], 0.4)} stroke={c[2]} strokeWidth={2.5} /><path d={`M0 ${-L * 0.72} L0 ${-L}`} stroke="#9A6428" strokeWidth={6} opacity={m} /></g>); })}</g>; })}</g>
);
const Cato: React.FC<PropsFlora & { flor?: string[] }> = ({ t, murcha: m = 0, cresce = 1, flor }) => {
  const c = seca(['#A6D58A', '#4E9A62', '#1E5A42', '#E0F2BE'], m);
  const Corpo: React.FC<{ w: number; h: number }> = ({ w, h }) => <g><path d={`M${-w} 0 C${-w * 1.18} ${-h * 0.5} ${-w} ${-h} 0 ${-h} C${w} ${-h} ${w * 1.18} ${-h * 0.5} ${w} 0 Z`} fill={c[1]} stroke={c[2]} strokeWidth={5} /><path d={`M${w * 0.25} 0 C${w * 0.4} ${-h * 0.5} ${w * 0.3} ${-h * 0.9} 0 ${-h} C${w} ${-h} ${w * 1.18} ${-h * 0.5} ${w} 0 Z`} fill={c[2]} opacity={0.3} />
    {[-0.6, -0.2, 0.2, 0.6].map((q) => <g key={q}><path d={`M${q * w} -4 C${q * w * 1.3} ${-h * 0.5} ${q * w * 1.1} ${-h * 0.85} ${q * w * 0.4} ${-h * 0.97}`} fill="none" stroke={c[2]} strokeWidth={4} opacity={0.6} />{Array.from({ length: Math.floor(h / 52) }, (_, k) => <path key={k} d={`M${q * w * 1.2} ${-26 - k * 50} l-11 -9 M${q * w * 1.2} ${-26 - k * 50} l11 -9 M${q * w * 1.2} ${-26 - k * 50} v-14`} stroke="#FFF6D8" strokeWidth={4} />)}</g>)}
    <path d={`M${-w * 0.8} ${-h * 0.2} C${-w * 0.9} ${-h * 0.5} ${-w * 0.8} ${-h * 0.75} ${-w * 0.5} ${-h * 0.88}`} fill="none" stroke={c[0]} strokeWidth={11} opacity={0.7} /></g>;
  const Fl = () => <g>{[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M0 0 C-22 -26 -16 -58 0 -72 C16 -58 22 -26 0 0 Z" transform={`rotate(${a})`} fill={flor?.[Math.abs(a) % 60 ? 0 : 1]} stroke={flor?.[2]} strokeWidth={3} />)}<circle r={12} fill="#F6B52C" /></g>;
  return <g transform={`rotate(${m * 9 + Math.sin(t * 0.9) * 0.6}) scale(${cresce} ${cresce * (1 - m * 0.12)})`} strokeLinecap="round" strokeLinejoin="round">
    <g transform="translate(-80 -170) rotate(-72)"><Corpo w={34} h={90} /></g><g transform="translate(-158 -186)"><Corpo w={42} h={150} />{flor && <g transform="translate(0 -146) scale(.8)"><Fl /></g>}</g>
    <g transform="translate(78 -230) rotate(72)"><Corpo w={32} h={80} /></g><g transform="translate(146 -246)"><Corpo w={38} h={120} /></g>
    <Corpo w={92} h={450} />{flor && <g transform="translate(0 -444)"><Fl /></g>}</g>;
};
const Arvore: React.FC<PropsFlora & { abeto?: boolean }> = ({ t, murcha: m = 0, cresce = 1, abeto }) => {
  const r = rng(5), v = Math.sin(t * 0.9) * 0.8;
  if (abeto) return <g transform={`rotate(${v}) scale(${cresce})`} strokeLinejoin="round"><rect x={-22} y={-90} width={44} height={96} fill="#7A4A2C" stroke="#432417" strokeWidth={4} />{[0, 1, 2, 3, 4].map((k) => { const w = 220 - k * 40, y = -60 - k * 98, c = seca(VERDES[2 - (k % 2)], m); return <g key={k}><path d={`M${-w} ${y + m * 26} ${Array.from({ length: 6 }, (_, j) => `Q${-w + (j + 0.5) * (w / 3)} ${y + 34 + m * 20} ${-w + (j + 1) * (w / 3)} ${y}`).join(' ')} Q${w * 0.3} ${y - 80} 0 ${y - 175} Q${-w * 0.3} ${y - 80} ${-w} ${y + m * 26} Z`} fill={c[1]} stroke={c[2]} strokeWidth={5} /><path d={`M${-w * 0.66} ${y - 14} Q${-w * 0.24} ${y - 70} -8 ${y - 140}`} fill="none" stroke={c[0]} strokeWidth={12} strokeLinecap="round" opacity={0.6} /></g>; })}</g>;
  return <g transform={`rotate(${v}) scale(${cresce})`} strokeLinecap="round" strokeLinejoin="round"><path d="M-20 0 C-26 -90 6 -130 -8 -250 M12 0 C10 -90 -18 -150 14 -260 M0 -170 Q60 -220 90 -280 M-6 -190 Q-60 -230 -84 -280" fill="none" stroke="#432417" strokeWidth={30} /><path d="M-20 0 C-26 -90 6 -130 -8 -250 M12 0 C10 -90 -18 -150 14 -260 M0 -170 Q60 -220 90 -280 M-6 -190 Q-60 -230 -84 -280" fill="none" stroke="#A06A42" strokeWidth={20} />
    {Array.from({ length: 74 }, (_, i) => { const a = r() * 6.283, d = Math.sqrt(r()), x = Math.cos(a) * d * 205, y = -350 + Math.sin(a) * d * 150, c = seca(VERDES[i < 24 ? 2 : i % 2], m * (0.5 + r() * 0.8)); return m > 0.3 && i % 4 === 0 ? null : <g key={i} transform={`translate(${x} ${y + m * 24}) rotate(${x * 0.35 + (r() - 0.5) * 70 + m * 80 * Math.sign(x) + Math.sin(t * 1.8 + i) * 4}) scale(.82)`}><path d="M0 10 C-34 -14 -30 -66 0 -92 C30 -66 34 -14 0 10 Z" fill={c[1]} stroke={c[2]} strokeWidth={3.5} /><path d="M0 4 V-80" stroke={c[3]} strokeWidth={3} opacity={0.7} /><path d="M-14 -18 Q-20 -46 -6 -66" stroke={c[0]} strokeWidth={7} fill="none" opacity={0.7} /></g>; })}</g>;
};
/* poinsétia: brácteas (folhas coloridas) em estrela por cima das verdes; cor 0..1 = quanto já corou */
export const Poinsetia: React.FC<PropsFlora & { cor?: number; tinta?: string[] }> = ({ t, murcha: m = 0, cresce = 1, cor = 1, tinta = ['#FF8B7A', '#DE2F3C', '#7E1026'] }) => {
  const Bractea: React.FC<{ c: string[] }> = ({ c }) => <g><path d="M0 0 C-24 -18 -46 -44 -34 -66 C-46 -74 -30 -100 0 -136 C30 -100 46 -74 34 -66 C46 -44 24 -18 0 0 Z" fill={c[1]} stroke={c[2]} strokeWidth={4} strokeLinejoin="round" /><path d="M0 -4 V-120 M0 -36 L-22 -56 M0 -36 L22 -56 M0 -70 L-18 -88 M0 -70 L18 -88" stroke={c[0]} strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
  const cabecas: [number, number, number][] = [[-150, -250, 0.8], [150, -250, 0.8], [-78, -350, 0.92], [84, -356, 0.92], [0, -262, 1.08]];
  return <g strokeLinecap="round">{cabecas.map(([x, y, s], i) => { const X = x * cresce, Y = (y + m * 70) * cresce, vv = seca(VERDES[1 + (i % 2)], m), cc = vv.slice(0, 3).map((v, k) => mistura(v, seca([...tinta, '#ffffff'], m * 0.6)[k], cl(cor * 1.5 - i * 0.12))); return <g key={i}>
    <path d={`M0 0 Q${X * 0.4} ${Y * 0.6} ${X} ${Y}`} fill="none" stroke="#1F5B3F" strokeWidth={12} /><path d={`M0 0 Q${X * 0.4} ${Y * 0.6} ${X} ${Y}`} fill="none" stroke="#79B565" strokeWidth={6} />
    <g transform={`translate(${X} ${Y}) rotate(${Math.sin(t * 1.2 + i) * 2 + m * x * 0.2}) scale(${s * cresce} ${s * cresce * (1 - m * 0.25)})`}>{[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a + 14}) scale(1.16)`}><Bractea c={vv} /></g>)}{[0, 51, 103, 154, 206, 257, 309].map((a) => <g key={a} transform={`rotate(${a})`}><Bractea c={cc} /></g>)}{[20, 92, 164, 236, 308].map((a) => <g key={a} transform={`rotate(${a}) scale(.62)`}><Bractea c={cc} /></g>)}{[[0, -9], [11, 6], [-11, 6], [0, 14], [14, -8], [-14, -8]].map(([p, q], k) => <circle key={k} cx={p} cy={q} r={9} fill={k % 2 ? '#F6C531' : '#B7D257'} stroke="#8A6A0C" strokeWidth={2.5} />)}</g></g>; })}</g>;
};
const Jade: React.FC<PropsFlora> = ({ t, murcha: m = 0, cresce = 1 }) => {
  const ramos: [number, number][] = [[-170, -250], [165, -262], [-92, -372], [98, -380], [0, -440], [-215, -140], [212, -150], [4, -270]];
  const c = seca(['#BFE39A', '#5FA868', '#25603F', '#EAF7C8'], m);
  return <g transform={`rotate(${Math.sin(t * 0.8) * 0.6}) scale(${cresce} ${cresce * (1 - m * 0.18)})`} strokeLinecap="round">{ramos.map(([x, y], i) => <g key={i}><path d={`M0 0 Q${x * 0.2} ${y * 0.7} ${x} ${y}`} fill="none" stroke="#4A2A1A" strokeWidth={34 - i * 2} /><path d={`M0 0 Q${x * 0.2} ${y * 0.7} ${x} ${y}`} fill="none" stroke="#A87A52" strokeWidth={24 - i * 2} /></g>)}
    {ramos.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${x * 0.12 + Math.sin(t * 1.3 + i) * 2})`}>{[-128, 128, -84, 84, -44, 44, 0].map((a, k) => <g key={a} transform={`rotate(${a + (a ? Math.sign(a) * m * 30 : 0)})`}><path d="M0 6 C-46 -12 -48 -84 0 -96 C48 -84 46 -12 0 6 Z" fill={k % 2 ? c[1] : mistura(c[1], c[0], 0.3)} stroke={c[2]} strokeWidth={4} /><path d="M-26 -78 Q0 -104 26 -78" fill="none" stroke="#E0584A" strokeWidth={6} opacity={0.75 * (1 - m)} /><path d="M-22 -26 Q-28 -54 -12 -74" fill="none" stroke="#fff" strokeWidth={9} opacity={0.5} /></g>)}</g>)}</g>;
};

const PETALAS: Record<string, string[]> = { vermelho: ['#FF9C8E', '#DE3F3F', '#7E1420'], rosa: ['#FFC0D4', '#EC6E9A', '#99305A'], branco: ['#FFFFFF', '#F3EADB', '#B7A78E'], roxo: ['#C9A2EE', '#8755BF', '#4A2A78'], amarelo: ['#FFEB9A', '#F8C22F', '#A8700A'], laranja: ['#FFD08A', '#F58A2C', '#9C4306'] };
export const Flora: React.FC<PropsFlora & { cfg: PlantaCfg; nome?: string }> = ({ cfg, nome = '', ...p }) => {
  const n = `${cfg.nome ?? ''} ${nome}`.toLowerCase();
  if (cfg.bracteas || /poinsettia/.test(n)) return <Poinsetia {...p} tinta={PETALAS[cfg.corFlor ?? 'vermelho'] && cfg.corFlor !== 'vermelho' ? PETALAS[cfg.corFlor ?? ''] : undefined} />;
  if (/\bjade\b|crassula/.test(n)) return <Jade {...p} />;
  if (/\baloe|agave|echeveria|haworthia/.test(n)) return <Planta forma="suculenta" {...p} s={1.15} />;
  if (/rosemary|thyme|asparagus fern/.test(n)) return <Planta forma="erva" {...p} s={1.1} />;
  if (cfg.forma === 'espada') return <Espada {...p} />;
  if (cfg.forma === 'palmeira') return <Palmeira {...p} />;
  if (cfg.forma === 'cato') return <Cato {...p} flor={cfg.corFlor ? PETALAS[cfg.corFlor] : undefined} />;
  if (cfg.forma === 'arvore') return <Arvore {...p} abeto={/fir\b|spruce|pine\b|conifer|christmas tree|cypress/.test(n)} />;
  if (cfg.forma === 'flor') return <Planta forma="flor" cor={cfg.corFlor ?? 'rosa'} {...p} s={1.08} />;
  return <Folhagem {...p} cortes={/monstera|philodendron|swiss cheese/.test(n)} />;
};
