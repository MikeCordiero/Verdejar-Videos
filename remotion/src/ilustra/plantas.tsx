// Plantas em vaso, caras e pessoas do estilo «ilustrado». Tudo com a base em 0,0 (o que pousa na
// mesa), a crescer para cima. Para outra planta, desenha-a no ficheiro da cena com a mesma receita:
// gradiente + contorno escuro fino + nervuras claras + um brilho.
import React from 'react';
import { cl, lerp, rng } from './arte';
import type { BeatEdu } from '../explica/tipos';

/* a boca enquanto fala: 0 fechada, 1 aberta */
export const boca = (b: BeatEdu, t: number) => {
  if (t < b.t0 || t > b.t1) return 0;
  const i = b.palavras.findIndex(([, x], k) => t >= x && t < (b.palavras[k + 1]?.[1] ?? b.t1));
  if (i < 0) return 0;
  const a = b.palavras[i][1], f = b.palavras[i + 1]?.[1] ?? b.t1, silabas = Math.max(1, Math.round(b.palavras[i][0].length / 3.2));
  return t - a > 0.75 ? 0 : 0.25 + 0.75 * Math.abs(Math.sin(((t - a) / Math.min(0.75, f - a)) * Math.PI * silabas));
};

/* uma cara desenhada para as plantas que falam (centro em 0,0; ~260 de largura) */
export const Cara: React.FC<{ t: number; abre?: number; olha?: [number, number]; humor?: 'feliz' | 'preocupada' | 'pisca'; s?: number; tinta?: string }> = ({ t, abre = 0, olha = [0, 0], humor = 'feliz', s = 1, tinta = '#2A0A22' }) => {
  const fecha = (t * 0.31) % 1 > 0.965 ? 0.08 : 1, pre = humor === 'preocupada';
  return (
    <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx={-112} cy={52} rx={34} ry={22} fill="#FF8FA3" opacity={0.55} /><ellipse cx={112} cy={52} rx={34} ry={22} fill="#FF8FA3" opacity={0.55} />
      {[-1, 1].map((d) => (humor === 'pisca' && d === 1) ? <path key={d} d="M34 -4 Q64 -34 96 -2" fill="none" stroke={tinta} strokeWidth={11} /> : (
        <g key={d} transform={`translate(${d * 64} -8) scale(1 ${fecha})`}>
          <ellipse rx={40} ry={46} fill="#FFFDF6" stroke={tinta} strokeWidth={6} />
          <g transform={`translate(${olha[0] * 13} ${olha[1] * 13 + 3})`}><circle r={26} fill="#6B3F1F" /><circle r={26} fill="none" stroke="#C98B45" strokeWidth={5} opacity={0.7} /><circle r={15} fill="#160A10" /><circle cx={-9} cy={-11} r={9} fill="#fff" /><circle cx={9} cy={9} r={4} fill="#fff" opacity={0.8} /></g>
          <path d="M-42 -14 Q-30 -52 2 -50 Q34 -50 42 -14" fill="none" stroke={tinta} strokeWidth={9} /><path d={`M${d * 40} -22 l${d * 16} -14 M${d * 30} -36 l${d * 12} -16`} stroke={tinta} strokeWidth={7} />
        </g>))}
      <path d={pre ? 'M-104 -66 Q-74 -96 -36 -92 M104 -66 Q74 -96 36 -92' : 'M-102 -80 Q-70 -104 -36 -88 M102 -80 Q70 -104 36 -88'} fill="none" stroke={tinta} strokeWidth={10} />
      {abre > 0.06
        ? <g><path d={`M-42 62 Q0 ${70 - abre * 6} 42 62 Q38 ${78 + abre * 56} 0 ${80 + abre * 58} Q-38 ${78 + abre * 56} -42 62 Z`} fill="#5A0F2A" stroke={tinta} strokeWidth={6} /><path d={`M-22 ${74 + abre * 40} Q0 ${58 + abre * 34} 22 ${74 + abre * 40} Q0 ${84 + abre * 54} -22 ${74 + abre * 40} Z`} fill="#F27A90" /></g>
        : <path d={pre ? 'M-34 82 Q0 58 34 82' : 'M-42 62 Q0 100 42 62'} fill="none" stroke={tinta} strokeWidth={9} />}
    </g>
  );
};

/* ---------- vaso de barro vidrado ---------- */
export const Vaso: React.FC<{ w?: number; h?: number; cor?: [string, string, string]; id?: string; liso?: boolean }> = ({ w = 300, h = 240, cor = ['#8E3B2E', '#E58A63', '#A94B38'], id = 'vz', liso }) => {
  const a = w / 2, b = a * 0.72;
  return (
    <g><defs><linearGradient id={id} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor={cor[0]} /><stop offset=".28" stopColor={cor[1]} /><stop offset="1" stopColor={cor[2]} /></linearGradient></defs>
      <ellipse cy={4} rx={a * 1.2} ry={24} fill="url(#sombra)" />
      <ellipse cy={-h} rx={a - 8} ry={26} fill="#2B1712" />
      <path d={`M${-a + 14} ${-h + 30} L${-b} -14 Q0 14 ${b} -14 L${a - 14} ${-h + 30} Z`} fill={`url(#${id})`} stroke="#4A1D16" strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${-a} ${-h} Q0 ${-h + 46} ${a} ${-h} L${a - 6} ${-h + 40} Q0 ${-h + 88} ${-a + 6} ${-h + 40} Z`} fill={`url(#${id})`} stroke="#4A1D16" strokeWidth={4} strokeLinejoin="round" />
      {!liso && <path d={Array.from({ length: 21 }, (_, i) => { const q = (i - 10) / 10; return `${i ? 'L' : 'M'}${q * a * 0.8} ${-h * 0.42 + (1 - q * q) * 14 + (i % 2 ? 12 : -12)}`; }).join(' ')} fill="none" stroke="#FFF1D6" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" opacity={0.9} />}
      <path d={`M${-a + 34} ${-h + 66} L${-b + 14} -40`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} />
    </g>
  );
};

/* ---------- plantas ---------- */
const G = [['#B7DE82', '#57A357', '#1F5B3F', '#E2F3B4'], ['#8CC777', '#3B8250', '#174A3A', '#C6E6A2'], ['#6FAE72', '#2C6547', '#123A33', '#A9D39B']];
const FLORES: Record<string, [string, string, string]> = { roxo: ['#C9A2EE', '#8755BF', '#4A2A78'], rosa: ['#FFC0D4', '#EC6E9A', '#99305A'], branco: ['#FFFFFF', '#F3EADB', '#B7A78E'], amarelo: ['#FFEB9A', '#F8C22F', '#A8700A'], laranja: ['#FFD08A', '#F58A2C', '#9C4306'], vermelho: ['#FF9C8E', '#DE3F3F', '#7E1420'], azul: ['#B9DBFF', '#5C93E0', '#264C8E'] };
/* folha oval com nervuras, a crescer para cima a partir de 0,0 (100 de alto) */
export const Folha: React.FC<{ tom?: number; larga?: number; cor?: string[] }> = ({ tom = 0, larga = 1, cor }) => {
  const c = cor ?? G[tom % 3], w = 36 * larga;
  return (
    <g strokeLinecap="round"><path d={`M0 0 C${-w * 1.3} -22 ${-w * 1.15} -74 0 -106 C${w * 1.15} -74 ${w * 1.3} -22 0 0 Z`} fill={c[1]} stroke={c[2]} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M0 -2 C${w * 1.3} -22 ${w * 1.15} -74 0 -106 Z`} fill={c[2]} opacity={0.32} /><path d={`M${-w * 0.2} -14 C${-w * 0.95} -34 ${-w * 0.8} -70 ${-w * 0.12} -94 Q${-w * 0.35} -54 ${-w * 0.2} -14 Z`} fill={c[0]} opacity={0.75} />
      <path d={`M0 0 V-98 M0 -24 L${-w * 0.7} -42 M0 -24 L${w * 0.7} -42 M0 -46 L${-w * 0.68} -64 M0 -46 L${w * 0.68} -64 M0 -68 L${-w * 0.44} -82 M0 -68 L${w * 0.44} -82`} stroke={c[3]} strokeWidth={2.4} fill="none" opacity={0.75} /></g>
  );
};
export type Forma = 'folhas' | 'erva' | 'espiga' | 'suculenta' | 'flor';
/* a planta sem vaso: raiz em 0,0; cerca de 400 de alto com s=1. cresce: 0..1; murcha: 0..1 */
export const Planta: React.FC<{ forma: Forma; cor?: string; t: number; cresce?: number; murcha?: number; s?: number; semente?: number }> = ({ forma, cor = 'roxo', t, cresce = 1, murcha = 0, s = 1, semente = 3 }) => {
  const r = rng(semente), f = FLORES[cor] ?? FLORES.roxo;
  if (forma === 'suculenta') return (
    <g transform={`scale(${s * cresce})`}>{Array.from({ length: 13 }, (_, i) => { const q = [-6, 6, -5, 5, -4, 4, -3, 3, -2, 2, -1, 1, 0][i], h = 380 - Math.abs(q) * 24 - (i % 3) * 16, c = G[i % 2 ? 1 : 2]; return (
      <g key={i} transform={`rotate(${q * 11 * (1 + murcha * 0.5) + Math.sin(t * 1.1 + i) * 0.8})`}><path d={`M-34 0 C-46 ${-h * 0.4} -20 ${-h * 0.8} ${q * 3} ${-h} C24 ${-h * 0.8} 46 ${-h * 0.4} 34 0 Z`} fill={c[1]} stroke={c[2]} strokeWidth={4} strokeLinejoin="round" /><path d={`M4 0 C24 ${-h * 0.4} 16 ${-h * 0.8} ${q * 3} ${-h} C24 ${-h * 0.8} 46 ${-h * 0.4} 34 0 Z`} fill={c[2]} opacity={0.4} /><path d={`M-20 -10 C-28 ${-h * 0.4} -12 ${-h * 0.75} 0 ${-h * 0.9}`} stroke={c[3]} strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} />
        {[0.25, 0.42, 0.59, 0.75].map((y) => <g key={y}><path d={`M${-37 + y * 18} ${-h * y} l-9 -9`} stroke={c[3]} strokeWidth={5} strokeLinecap="round" /><path d={`M${37 - y * 18} ${-h * y} l9 -9`} stroke={c[3]} strokeWidth={5} strokeLinecap="round" /></g>)}</g>); })}</g>
  );
  const n = forma === 'espiga' ? 15 : forma === 'erva' ? 13 : 11;
  const hastes = Array.from({ length: n }, (_, i) => ({ q: ((i * 7) % n) / (n - 1) - 0.5, h: 300 + r() * 130, a: r() * 6.3, tz: i })).map((x) => ({ ...x, h: x.h * (1 - Math.abs(x.q) * 0.35) }));
  return (
    <g transform={`scale(${s})`}>{hastes.map(({ q, h, a, tz }) => {
      const H = h * cresce, ang = q * (forma === 'espiga' ? 62 : 78) * (1 + murcha * 0.9) + Math.sin(t * 1.4 + a) * 1.8;
      const pares = forma === 'erva' ? 11 : forma === 'espiga' ? 4 : forma === 'flor' ? 4 : 5, fim = forma === 'espiga' ? 0.55 : 1;
      return (
        <g key={tz} transform={`rotate(${ang})`}><path d={`M0 0 Q${q * 40} ${-H * 0.5} 0 ${-H}`} stroke="#1F5B3F" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M0 0 Q${q * 40} ${-H * 0.5} 0 ${-H}`} stroke="#79B565" strokeWidth={5} fill="none" strokeLinecap="round" />
          {Array.from({ length: pares }, (_, j) => { const y = lerp(0.2, fim, j / pares), e = cl(cresce * 1.6 - y * 0.6) * (forma === 'erva' ? 0.62 : forma === 'espiga' ? 0.7 : forma === 'flor' ? 0.75 : 1.12 - y * 0.25); return [-1, 1].map((d) => <g key={`${j}${d}`} transform={`translate(${q * 40 * 2 * y * (1 - y)} ${-H * y}) rotate(${d * (58 - y * 20 + murcha * 60) + Math.sin(t * 1.8 + a + j) * 3}) scale(${e})`}><Folha tom={(tz + j) % 3} larga={forma === 'erva' || forma === 'espiga' ? 0.34 : 1} /></g>); })}
          {forma !== 'espiga' && forma !== 'flor' && <g transform={`translate(0 ${-H}) scale(${cl(cresce * 1.6 - 0.6) * 0.62})`}><g transform="rotate(-26)"><Folha tom={0} larga={forma === 'erva' ? 0.4 : 1} /></g><g transform="rotate(26)"><Folha tom={1} larga={forma === 'erva' ? 0.4 : 1} /></g><Folha tom={0} larga={forma === 'erva' ? 0.4 : 0.9} /></g>}
          {forma === 'espiga' && Array.from({ length: 8 }, (_, j) => { const y = -H * (0.6 + j * 0.055), e = cl(cresce * 2 - 1) * (1 - j * 0.06); return <g key={j}>{[-13, 13, 0].map((x) => <ellipse key={x} cx={x * e} cy={y - (x ? 0 : 6)} rx={11 * e} ry={14 * e} fill={x ? f[1] : f[0]} stroke={f[2]} strokeWidth={2.5} />)}</g>; })}
          {forma === 'flor' && <g transform={`translate(0 ${-H}) rotate(${-ang * 0.5}) scale(${cl(cresce * 2 - 1) * (0.75 + (tz % 3) * 0.14)})`}>{Array.from({ length: 13 }, (_, j) => <ellipse key={j} cy={-42} rx={13} ry={30} fill={j % 2 ? f[0] : f[1]} stroke={f[2]} strokeWidth={2.5} transform={`rotate(${j * 27.7})`} />)}<circle r={23} fill="#F6B52C" stroke="#9A5A08" strokeWidth={4} />{Array.from({ length: 9 }, (_, j) => <circle key={j} cx={Math.cos(j * 2.4) * Math.sqrt(j) * 6} cy={Math.sin(j * 2.4) * Math.sqrt(j) * 6} r={3} fill="#9A5A08" />)}</g>}
        </g>
      );
    })}</g>
  );
};
export const PlantaVaso: React.FC<React.ComponentProps<typeof Planta> & { vaso?: [string, string, string]; id?: string }> = ({ vaso, id = 'vp', ...p }) => (
  <g><g transform="translate(0 -236)"><Planta {...p} /></g><Vaso cor={vaso} id={id} /></g>
);

/* ---------- a pessoa (busto; o queixo fica perto de 0,200) ---------- */
export const Pessoa: React.FC<{ t: number; olhos?: 'fechados' | 'abertos'; abre?: number; camisola?: [string, string]; cabelo?: [string, string]; estilo?: 'caracois' | 'liso' }> = ({ t, olhos = 'fechados', abre = 0, camisola = ['#F2B33D', '#8F4C10'], cabelo = ['#2B1322', '#3A1C2C'], estilo = 'caracois' }) => (
  <g>
    {estilo === 'caracois' ? [[-190, -160, 110], [-215, -20, 105], [-175, 110, 95], [190, -160, 110], [215, -20, 105], [175, 110, 95], [-100, -260, 115], [100, -260, 115], [0, -295, 120]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + Math.sin(t * 1.4 + i) * 3} r={r} fill={cabelo[i % 2]} stroke="#1B0A16" strokeWidth={4} />)
      : <path d="M-200 300 C-250 40 -240 -290 0 -296 C240 -290 250 40 200 300 Q120 330 0 320 Q-120 330 -200 300 Z" fill={cabelo[0]} stroke="#1B0A16" strokeWidth={4} />}
    <path d="M-440 1300 C-430 460 -270 300 -80 280 H80 C270 300 430 460 440 1300 Z" fill={camisola[0]} stroke={camisola[1]} strokeWidth={5} />
    <path d="M-300 420 Q-320 560 -310 760 M300 420 Q320 560 310 760" stroke={camisola[1]} strokeWidth={6} fill="none" opacity={0.7} />
    <path d="M-78 160 V286 Q0 350 78 286 V160 Z" fill="#9A5834" /><path d="M-104 286 Q0 390 104 286" fill="none" stroke={camisola[1]} strokeWidth={22} strokeLinecap="round" opacity={0.8} />
    <path d="M-160 -80 C-164 -200 -90 -236 0 -236 C90 -236 164 -200 160 -80 C160 70 96 200 0 206 C-96 200 -160 70 -160 -80 Z" fill="url(#pele)" stroke="#6E3A22" strokeWidth={5} />
    <path d="M-162 -90 C-150 -190 -40 -170 40 -214 C80 -176 140 -170 162 -90 C190 -230 90 -286 0 -286 C-90 -286 -190 -230 -162 -90 Z" fill={cabelo[0]} />
    {olhos === 'fechados' ? <path d="M-104 -20 Q-70 -56 -36 -20 M36 -20 Q70 -56 104 -20" fill="none" stroke="#2B1322" strokeWidth={10} strokeLinecap="round" />
      : [-70, 70].map((x) => <g key={x} transform={`translate(${x} -30) scale(1 ${(t * 0.33) % 1 > 0.96 ? 0.1 : 1})`}><ellipse rx={33} ry={22} fill="#FFFDF6" stroke="#2B1322" strokeWidth={5} /><circle r={15} fill="#4A2817" /><circle cx={-5} cy={-6} r={5} fill="#fff" /></g>)}
    <path d="M-108 -84 Q-70 -108 -34 -88 M34 -88 Q70 -108 108 -84" fill="none" stroke="#2B1322" strokeWidth={9} strokeLinecap="round" />
    <circle cx={-98} cy={50} r={36} fill="#EE7C5E" opacity={0.45} /><circle cx={98} cy={50} r={36} fill="#EE7C5E" opacity={0.45} />
    <path d="M0 -10 Q22 40 -8 48" fill="none" stroke="#7A4128" strokeWidth={8} strokeLinecap="round" />
    <path d={`M-52 96 Q0 ${128 + abre * 40} 52 96 Q0 ${112 - abre * 6} -52 96 Z`} fill="#8C2F3D" stroke="#6E2430" strokeWidth={5} strokeLinejoin="round" />
    <circle cx={-164} cy={30} r={15} fill="#FFC94D" stroke="#A8660F" strokeWidth={4} /><circle cx={164} cy={30} r={15} fill="#FFC94D" stroke="#A8660F" strokeWidth={4} />
  </g>
);
