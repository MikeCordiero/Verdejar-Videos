// As peças do estilo «ilustrado»: desenho rico em SVG (volume, luz de recorte, nervuras), tudo
// feito em código. As plantas nascem de regras com acaso fixo (rng), por isso são densas e iguais
// em todos os fotogramas; o vento e o crescimento vêm do tempo.
import React from 'react';

export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const pr = (t: number, a: number, d: number) => { const k = cl((t - a) / d); return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
export const mo = (t: number, a: number, d = 0.45) => { const k = cl((t - a) / d); if (k <= 0) return 0; const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const rng = (s: number) => () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };

const TONS = [ // [claro, meio, escuro, nervura]
  ['#A9D67A', '#4F9A56', '#1F5B3F', '#D9EFAE'],
  ['#8CC777', '#3B8250', '#174A3A', '#C6E6A2'],
  ['#C48BC0', '#8A4488', '#4A1D55', '#F0C4E4'],
  ['#5F9E68', '#2C6547', '#123A33', '#93C48C'],
  ['#8F5B96', '#5A2B63', '#2E1238', '#C493C6'],
];

export const Defs: React.FC = () => (
  <defs>
    {TONS.map((c, i) => (
      <linearGradient key={i} id={`fl${i}`} x1="0" y1="0" x2="1" y2="0.55"><stop offset="0" stopColor={c[2]} /><stop offset=".5" stopColor={c[1]} /><stop offset="1" stopColor={c[0]} /></linearGradient>
    ))}
    <radialGradient id="orbe" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#FFF3B8" /><stop offset=".35" stopColor="#FFC23D" /><stop offset="1" stopColor="#E8650F" /></radialGradient>
    <radialGradient id="halo"><stop offset="0" stopColor="#FFD36B" stopOpacity=".85" /><stop offset="1" stopColor="#FFB02E" stopOpacity="0" /></radialGradient>
    <radialGradient id="luz"><stop offset="0" stopColor="#FFF6D8" stopOpacity=".9" /><stop offset="1" stopColor="#FFF6D8" stopOpacity="0" /></radialGradient>
    <radialGradient id="sombra"><stop offset="0" stopColor="#1B0A1E" stopOpacity=".55" /><stop offset=".6" stopColor="#1B0A1E" stopOpacity=".28" /><stop offset="1" stopColor="#1B0A1E" stopOpacity="0" /></radialGradient>
    <linearGradient id="vidrado" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C97717" /><stop offset=".22" stopColor="#F7BE45" /><stop offset=".55" stopColor="#F0A92F" /><stop offset="1" stopColor="#A8560F" /></linearGradient>
    <linearGradient id="vidradoB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#DD9226" /><stop offset=".25" stopColor="#FFDD80" /><stop offset="1" stopColor="#C97717" /></linearGradient>
    <linearGradient id="terra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2B1712" /><stop offset="1" stopColor="#5A3526" /></linearGradient>
    <linearGradient id="agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFF0F5" stopOpacity=".95" /><stop offset="1" stopColor="#3DA6C9" stopOpacity=".95" /></linearGradient>
    <linearGradient id="madeira" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E3A266" /><stop offset=".12" stopColor="#C97F47" /><stop offset="1" stopColor="#7E4426" /></linearGradient>
    <linearGradient id="madeiraE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8E5638" /><stop offset="1" stopColor="#3F2119" /></linearGradient>
    <linearGradient id="caixilho" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFF8EA" /><stop offset=".7" stopColor="#F0DFC4" /><stop offset="1" stopColor="#C9AE8B" /></linearGradient>
    <linearGradient id="raio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4C9" stopOpacity=".55" /><stop offset="1" stopColor="#FFF4C9" stopOpacity="0" /></linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".45" stopColor="#B9C6CF" /><stop offset="1" stopColor="#64757F" /></linearGradient>
    <radialGradient id="couve" cx=".38" cy=".28" r=".85"><stop offset="0" stopColor="#D77FC0" /><stop offset=".4" stopColor="#98408F" /><stop offset=".8" stopColor="#5C1F63" /><stop offset="1" stopColor="#371043" /></radialGradient>
    <linearGradient id="couveF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#C889C0" /><stop offset=".5" stopColor="#7F4A86" /><stop offset="1" stopColor="#3C2550" /></linearGradient>
    <linearGradient id="couveG" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A5B98F" /><stop offset=".45" stopColor="#7A5E88" /><stop offset="1" stopColor="#402453" /></linearGradient>
    <linearGradient id="loica" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2E7F86" /><stop offset=".3" stopColor="#77C6C2" /><stop offset="1" stopColor="#1C565F" /></linearGradient>
    <linearGradient id="branco" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E8D9C6" /><stop offset=".3" stopColor="#FFFDF6" /><stop offset="1" stopColor="#C4AE96" /></linearGradient>
    <radialGradient id="pele" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#D99A6C" /><stop offset=".6" stopColor="#B97449" /><stop offset="1" stopColor="#8A4D2E" /></radialGradient>
    <linearGradient id="escTopo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#160A1C" stopOpacity=".82" /><stop offset=".55" stopColor="#160A1C" stopOpacity=".5" /><stop offset="1" stopColor="#160A1C" stopOpacity="0" /></linearGradient>
  </defs>
);

/* ---------- a folhinha (cotilédone) em coração, a crescer para a direita a partir de 0,0 ---------- */
const FOLHA = 'M0 0 C14 -26 52 -44 82 -34 C102 -27 104 -9 90 0 C106 7 106 27 84 34 C54 43 15 25 0 0 Z';
export const Folhinha: React.FC<{ tom: number; det?: boolean }> = ({ tom, det = true }) => {
  const c = TONS[tom];
  return (
    <g>
      <path d={FOLHA} fill={`url(#fl${tom})`} stroke={c[2]} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M8 -6 C26 -27 56 -38 80 -31 C92 -27 95 -16 88 -7 C70 -20 40 -20 8 -6 Z" fill={c[0]} opacity={0.5} />
      {det && <path d="M2 0 Q45 -3 88 0 M26 -2 Q40 -16 58 -25 M48 -2 Q62 -12 80 -18 M26 0 Q40 14 58 24 M48 0 Q62 10 80 17" fill="none" stroke={c[3]} strokeWidth={2} strokeLinecap="round" opacity={0.75} />}
    </g>
  );
};

export type PRebento = { x: number; y: number; h: number; s?: number; inc?: number; fase?: number; tom?: number; abre?: number; t: number; det?: boolean; caule?: string; murcha?: number };
export const Rebento: React.FC<PRebento> = ({ x, y, h, s = 1, inc = 0, fase = 0, tom = 0, abre = 1, t, det = true, caule = '#A8408A', murcha = 0 }) => {
  if (h < 2) return null;
  const v = Math.sin(t * 1.5 + fase) * 1.6 + Math.sin(t * 2.7 + fase * 2) * 0.6;
  const dx = inc * h, r = -16 - (1 - abre) * 62 + murcha * 70 + Math.sin(t * 1.9 + fase) * 2.5;
  const d = `M0 0 C${dx * 0.05} ${-h * 0.4} ${dx * 0.5} ${-h * 0.7} ${dx} ${-h}`;
  const e = s * (0.35 + 0.65 * abre);
  return (
    <g transform={`translate(${x} ${y}) rotate(${v + murcha * 25 * Math.sign(inc || 1)})`}>
      <path d={d} fill="none" stroke="#5B1B52" strokeWidth={11 * s} strokeLinecap="round" />
      <path d={d} fill="none" stroke={caule} strokeWidth={7.5 * s} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#F0A6D2" strokeWidth={2.2 * s} strokeLinecap="round" transform={`translate(${-1.8 * s} 0)`} opacity={0.8} />
      <g transform={`translate(${dx} ${-h}) rotate(${inc * 30}) scale(${e})`}>
        <g transform={`scale(-1 1) rotate(${r + 5})`}><Folhinha tom={tom} det={det} /></g>
        <g transform={`rotate(${r})`}><Folhinha tom={tom} det={det} /></g>
        <ellipse cx={0} cy={-3} rx={7} ry={9} fill="#C46AAE" stroke="#5B1B52" strokeWidth={2} />
      </g>
    </g>
  );
};

/* um campo denso de rebentos, de trás para a frente */
export const Campo: React.FC<{ x0: number; x1: number; y: number; prof?: number; filas?: number; n?: number; h: number; s?: number; t: number; cresce?: number; semente?: number; leque?: number; corte?: number }> =
  ({ x0, x1, y, prof = 50, filas = 4, n = 13, h, s = 1, t, cresce = 1, semente = 7, leque = 0.35 }) => {
    const r = rng(semente); const out: React.ReactNode[] = [];
    for (let f = 0; f < filas; f++) for (let i = 0; i < n; i++) {
      const q = (i + 0.5 + (r() - 0.5) * 0.7) / n, z = f / Math.max(1, filas - 1);
      const a = r(), b = r(), c = r(), d = r();
      const g = cl(cresce * 1.35 - a * 0.35);
      out.push(<Rebento key={f * 100 + i} t={t} x={lerp(x0, x1, q)} y={y - prof * (1 - z)} h={h * (0.78 + 0.4 * b) * (1.12 - 0.3 * z) * g}
        s={s * (0.8 + 0.28 * c)} inc={(q - 0.5) * leque * 2 + (d - 0.5) * 0.12} fase={a * 6.3} abre={cl(g * 1.6 - 0.6)}
        tom={z < 0.3 ? (c > 0.55 ? 4 : 3) : c > 0.72 ? 2 : c > 0.35 ? 0 : 1} det={z > 0.25} />);
    }
    return <g>{out}</g>;
  };

/* ---------- o tabuleiro vidrado ---------- */
export const Tabuleiro: React.FC<{ w?: number; h?: number; terra?: number; children?: React.ReactNode; furos?: number; prato?: boolean; agua?: number }> = ({ w = 640, h = 150, terra = 1, children, furos = 0, prato = true, agua = 0 }) => {
  const a = w / 2, b = a - 44;
  return (
    <g>
      <ellipse cx={0} cy={h + 26} rx={a * 1.25} ry={46} fill="url(#sombra)" />
      {prato && <>
        <path d={`M${-a - 34} ${h - 22} H${a + 34} L${a - 6} ${h + 24} Q0 ${h + 34} ${-a + 6} ${h + 24} Z`} fill="url(#loica)" stroke="#123F47" strokeWidth={3} />
        <ellipse cx={0} cy={h - 22} rx={a + 34} ry={20} fill="#1B525B" stroke="#8AD3CD" strokeWidth={4} />
        {agua > 0 && <ellipse cx={0} cy={h - 20} rx={(a + 24) * (0.6 + 0.4 * agua)} ry={15} fill="url(#agua)" opacity={cl(agua * 2)} />}
      </>}
      <ellipse cx={0} cy={0} rx={a} ry={44} fill="#7A3E0C" />
      <ellipse cx={0} cy={4} rx={a - 16} ry={36} fill="#3D1D10" />
      {terra > 0 && <g><ellipse cx={0} cy={lerp(30, 6, terra)} rx={(a - 20) * (0.75 + 0.25 * terra)} ry={33 * terra} fill="url(#terra)" />
        {Array.from({ length: 34 }, (_, i) => { const q = (i * 0.618) % 1, r = Math.sqrt((i * 0.37) % 1); return <ellipse key={i} cx={Math.cos(q * 6.28) * r * (a - 40) * terra} cy={lerp(30, 6, terra) + Math.sin(q * 6.28) * r * 26 * terra} rx={7} ry={4} fill={i % 3 ? '#6E4432' : '#1D0E0B'} opacity={0.8} />; })}</g>}
      {children}
      <path d={`M${-a} 0 C${-a} 58 ${a} 58 ${a} 0 L${b} ${h - 14} Q${b - 6} ${h + 6} ${b - 40} ${h + 8} Q0 ${h + 22} ${-b + 40} ${h + 8} Q${-b + 6} ${h + 6} ${-b} ${h - 14} Z`} fill="url(#vidrado)" stroke="#7A3E0C" strokeWidth={3.5} strokeLinejoin="round" />
      <path d={`M${-a} 0 C${-a} 58 ${a} 58 ${a} 0 L${a - 3} 14 C${a - 6} 74 ${-a + 6} 74 ${-a + 3} 14 Z`} fill="url(#vidradoB)" stroke="#8F4C10" strokeWidth={2} />
      {Array.from({ length: 9 }, (_, i) => { const q = (i - 4) / 4.6, yy = 88 + (1 - q * q) * 18; return <g key={i} transform={`translate(${q * b} ${yy}) rotate(${-q * 8})`} opacity={0.95}><path d="M0 18 C-15 6 -12 -12 0 -20 C12 -12 15 6 0 18 Z" fill="#FFF3D6" /><path d="M0 14 V-12" stroke="#D98A1E" strokeWidth={3} strokeLinecap="round" /></g>; })}
      <path d={`M${-a + 40} 60 Q${-a + 58} 100 ${-b + 26} ${h - 24}`} stroke="#FFF1C2" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.65} />
      {furos > 0 && [-0.6, -0.2, 0.2, 0.6].map((q, i) => { const k = mo(furos, i * 0.12, 0.5); return <g key={i} transform={`translate(${q * b} ${h + 2})`}><ellipse rx={20 * k} ry={9 * k} fill="#2B1208" stroke="#FFF3D6" strokeWidth={5} /></g>; })}
    </g>
  );
};

/* ---------- vitamina C ---------- */
export const OrbeC: React.FC<{ x: number; y: number; k: number; r?: number; t?: number }> = ({ x, y, k, r = 46, t = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.2 + x) * 5}) scale(${k})`}>
    <circle r={r * 2} fill="url(#halo)" />
    <circle r={r} fill="url(#orbe)" stroke="#B9480A" strokeWidth={r * 0.06} />
    <ellipse cx={-r * 0.34} cy={-r * 0.46} rx={r * 0.28} ry={r * 0.16} fill="#fff" opacity={0.85} transform={`rotate(-32 ${-r * 0.34} ${-r * 0.46})`} />
    <text textAnchor="middle" y={r * 0.37} fontFamily="Jakarta" fontWeight={800} fontSize={r * 1.05} fill="#7A2C05">C</text>
  </g>
);

/* ---------- a couve-roxa adulta ---------- */
const folhaCouve = 'M0 0 C-60 -30 -190 -60 -236 -170 C-262 -214 -236 -250 -248 -286 C-226 -318 -196 -304 -172 -336 C-140 -350 -124 -322 -92 -332 C-60 -318 -40 -280 -30 -230 C-6 -150 10 -70 0 0 Z';
export const Couve: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={232} rx={330} ry={44} fill="url(#sombra)" />
    {[[-1, 24], [1, 24], [-1, -4], [1, -4]].map(([sx, rot], i) => (
      <g key={i} transform={`translate(${sx * 22} 222) scale(${sx} 1) rotate(${-rot - 8}) scale(${i < 2 ? 1.12 : 1.05})`}>
        <path d={folhaCouve} fill={i % 2 ? 'url(#couveG)' : 'url(#couveF)'} stroke="#2D1140" strokeWidth={5} strokeLinejoin="round" />
        <path d="M-4 -10 C-60 -90 -120 -190 -168 -300 M-50 -88 Q-120 -100 -190 -150 M-86 -146 Q-150 -170 -226 -220 M-60 -106 Q-60 -170 -76 -240 M-104 -180 Q-104 -240 -112 -300" fill="none" stroke="#E9B9DE" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
      </g>
    ))}
    <path d="M0 226 C-120 230 -216 140 -216 14 C-216 -120 -120 -210 0 -210 C120 -210 216 -120 216 14 C216 140 120 230 0 226 Z" fill="url(#couve)" stroke="#2D0C3A" strokeWidth={5} />
    <path d="M0 224 C-22 120 -30 0 -8 -150 M-14 130 C-70 90 -120 30 -150 -50 M-24 60 C-60 10 -84 -50 -92 -122 M-60 88 C-110 78 -160 66 -196 40 M4 120 C60 90 116 40 150 -30 M-8 40 C40 0 74 -60 84 -130 M56 82 C110 84 160 76 200 50 M-104 16 C-140 6 -170 -6 -190 -30 M104 38 C140 30 166 16 190 -10" fill="none" stroke="#F1BDE4" strokeWidth={6.5} strokeLinecap="round" opacity={0.7} />
    <path d="M0 226 C96 206 190 110 176 -10 C170 -90 110 -170 30 -206 C150 -200 216 -112 216 14 C216 140 120 230 0 226 Z" fill="#2B0A3A" opacity={0.42} />
    <path d="M30 -206 C110 -168 172 -92 178 -8 C182 80 120 190 6 224" fill="none" stroke="#D88CC8" strokeWidth={6} opacity={0.85} />
    <path d="M-176 -40 C-160 -110 -110 -160 -50 -178" fill="none" stroke="#FFE3F6" strokeWidth={14} strokeLinecap="round" opacity={0.55} />
  </g>
);

/* ---------- cenários ---------- */
export const Janela: React.FC<{ modo: 'sol' | 'neve' | 'tarde'; t: number; x?: number; y?: number; w?: number; h?: number }> = ({ modo, t, x = 110, y = 60, w = 860, h = 1150 }) => {
  const ceu = { sol: ['#BFE6EA', '#F9F0C4'], neve: ['#2B3C6B', '#8FA7CF'], tarde: ['#7C5A9B', '#FFC58A'] }[modo];
  const id = `ceu-${modo}`;
  const arv = modo === 'sol' ? ['#9CCB8F', '#6FB07A', '#4B9468'] : modo === 'neve' ? ['#AFC2E2', '#C9D7EE', '#E6EEFA'] : ['#A86E86', '#7E4F7A', '#563A66'];
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={ceu[0]} /><stop offset="1" stopColor={ceu[1]} /></linearGradient>
        <clipPath id={`v-${modo}`}><rect x={x} y={y} width={w} height={h} rx={14} /></clipPath></defs>
      <g clipPath={`url(#v-${modo})`}>
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
        <circle cx={x + w * 0.76} cy={y + h * 0.36} r={330} fill="url(#luz)" opacity={modo === 'neve' ? 0.35 : 0.95} />
        {modo !== 'sol' && <circle cx={x + w * 0.76} cy={y + h * 0.42} r={modo === 'tarde' ? 74 : 46} fill={modo === 'tarde' ? '#FFE3A8' : '#F4F6FF'} />}
        {[0, 1, 2].map((c) => <path key={c} d={`M${x - 20} ${y + h} V${y + h * (0.6 + c * 0.1)} C${x + w * 0.2} ${y + h * (0.48 + c * 0.13)} ${x + w * 0.38} ${y + h * (0.68 + c * 0.07)} ${x + w * 0.56} ${y + h * (0.6 + c * 0.1)} S${x + w * 0.88} ${y + h * (0.52 + c * 0.12)} ${x + w + 20} ${y + h * (0.62 + c * 0.1)} V${y + h} Z`} fill={arv[c]} opacity={0.9} />)}
        {[0.08, 0.2, 0.34, 0.6, 0.9].map((q, i) => { const s = 0.8 + (i % 3) * 0.35, px = x + w * q, py = y + h * (0.76 + (i % 2) * 0.05); return modo === 'sol'
          ? <g key={i} opacity={0.75}><circle cx={px} cy={py - 90 * s} r={70 * s} fill="#5DA274" /><circle cx={px - 40 * s} cy={py - 50 * s} r={52 * s} fill="#7DBB83" /><circle cx={px + 44 * s} cy={py - 46 * s} r={50 * s} fill="#4B9468" /></g>
          : <g key={i} transform={`translate(${px} ${py}) scale(${s})`}>{[0, 1, 2].map((k) => <path key={k} d={`M${-70 + k * 16} ${-k * 56} L0 ${-110 - k * 56} L${70 - k * 16} ${-k * 56} Q0 ${20 - k * 56} ${-70 + k * 16} ${-k * 56} Z`} fill={modo === 'neve' ? ['#3E5A86', '#52709C', '#7E98C2'][k] : ['#3E2B55', '#4B3462', '#5C3F70'][k]} />)}{modo === 'neve' && <path d="M-26 -190 L0 -224 L26 -190 Q12 -198 0 -188 Q-12 -198 -26 -190 Z" fill="#fff" />}</g>; })}
        {modo === 'neve' && Array.from({ length: 70 }, (_, i) => { const v = 60 + (i % 5) * 26, r = 3 + (i % 4) * 1.9; return <circle key={i} cx={x + ((i * 137.5) % w) + Math.sin(t * 0.9 + i) * 18} cy={y + ((i * 89 + t * v) % (h + 30)) - 15} r={r} fill="#fff" opacity={0.55 + (i % 3) * 0.2} />; })}
        <path d={`M${x} ${y + h * 0.5} L${x + w * 0.5} ${y} H${x + w * 0.66} L${x} ${y + h * 0.7} Z`} fill="#fff" opacity={0.1} />
      </g>
      <path d={`M${x - 34} ${y - 34} h${w + 68} v${h + 68} h${-w - 68} Z M${x} ${y} v${h} h${w} v${-h} Z`} fillRule="evenodd" fill="url(#caixilho)" stroke="#A78A66" strokeWidth={3} />
      <rect x={x + w / 2 - 15} y={y} width={30} height={h} fill="url(#caixilho)" stroke="#A78A66" strokeWidth={2.5} />
      <rect x={x} y={y + h * 0.4} width={w} height={24} fill="#F6E8D0" stroke="#A78A66" strokeWidth={2.5} />
      {modo === 'neve' && <path d={`M${x} ${y + h} v-34 Q${x + 90} ${y + h - 74} ${x + 190} ${y + h - 40} T${x + 420} ${y + h - 36} T${x + 660} ${y + h - 42} T${x + w} ${y + h - 30} v30 Z`} fill="#F7FAFF" stroke="#C3D2EC" strokeWidth={3} />}
    </g>
  );
};

export const Cortina: React.FC<{ lado: 1 | -1; t: number; cor: [string, string, string] }> = ({ lado, t, cor }) => (
  <g transform={lado === 1 ? undefined : 'translate(1080 0) scale(-1 1)'}>
    {Array.from({ length: 5 }, (_, i) => { const b = Math.sin(t * 0.9 + i * 0.7) * 6; return <path key={i} d={`M${-40 + i * 38} -40 C${-30 + i * 38} 400 ${-60 + i * 36 + b} 900 ${-50 + i * 40 + b} 1330 Q${-20 + i * 40 + b} 1348 ${4 + i * 40 + b} 1326 C${6 + i * 38 + b} 900 ${10 + i * 38} 400 ${8 + i * 38} -40 Z`} fill={cor[i % 2]} stroke={cor[2]} strokeWidth={2.5} />; })}
  </g>
);

export const Tampo: React.FC<{ y: number; escuro?: boolean }> = ({ y, escuro }) => (
  <g>
    <rect x={-300} y={y} width={1680} height={1920 - y + 400} fill={escuro ? 'url(#madeiraE)' : 'url(#madeira)'} />
    <rect x={-300} y={y} width={1680} height={16} fill="#FFE0B0" opacity={escuro ? 0.25 : 0.7} />
    {Array.from({ length: 12 }, (_, i) => { const yy = y + 50 + i * 58, x = (i * 311) % 900 - 100; return <path key={i} d={`M${x} ${yy} q160 ${i % 2 ? 14 : -12} 330 0 t260 6`} stroke="#4A2417" strokeWidth={3.5} fill="none" opacity={0.28} strokeLinecap="round" />; })}
  </g>
);

export const Raios: React.FC<{ t: number; k?: number }> = ({ t, k = 1 }) => (
  <g opacity={k}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${880 - i * 190} -60 h${90 + (i % 2) * 50} L${430 - i * 210 + Math.sin(t * 0.4 + i) * 20} 1750 h-190 Z`} fill="url(#raio)" opacity={0.55 + 0.3 * Math.sin(t * 0.7 + i * 1.7)} />)}</g>
);
export const Po: React.FC<{ t: number; n?: number; cor?: string }> = ({ t, n = 26, cor = '#FFF3C4' }) => (
  <g>{Array.from({ length: n }, (_, i) => { const y = 1700 - ((i * 167 + t * (18 + (i % 4) * 9)) % 1400); return <circle key={i} cx={(i * 211.7) % 1080 + Math.sin(t * 0.7 + i) * 26} cy={y} r={2.5 + (i % 4) * 1.6} fill={cor} opacity={0.25 + 0.45 * Math.abs(Math.sin(t * 1.1 + i * 1.3))} />; })}</g>
);

/* ---------- autocolantes ---------- */
export const Selo: React.FC<{ x: number; y: number; k: number; tipo: 'sim' | 'nao' }> = ({ x, y, k, tipo }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k}) rotate(${(1 - k) * -40})`}>
    <circle r={78} fill="#fff" /><circle r={66} fill={tipo === 'sim' ? '#2F9A5B' : '#E4483A'} />
    <path d={tipo === 'sim' ? 'M-30 2 L-8 26 L34 -24' : 'M-25 -25 L25 25 M25 -25 L-25 25'} fill="none" stroke="#fff" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const Etiqueta: React.FC<{ x: number; y: number; k: number; children: string; cor?: string; tinta?: string; tam?: number }> = ({ x, y, k, children, cor = '#3B1547', tinta = '#fff', tam = 44 }) => {
  if (k <= 0) return null; const w = children.length * tam * 0.575 + 60;
  return <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-tam * 0.86} width={w} height={tam * 1.72} rx={tam * 0.42} fill={cor} /><text textAnchor="middle" y={tam * 0.35} fontFamily="Jakarta" fontWeight={800} fontSize={tam} fill={tinta}>{children}</text></g>;
};

/* ---------- mão, tesoura, jarro ---------- */
// a mão a largar sementes: vem de cima, à direita; a ponta dos dedos está em 0,0
export const MaoPinca: React.FC<{ manga?: string }> = ({ manga = '#2F8F8A' }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M176 -330 L430 -650 L650 -480 L344 -180 Z" fill={manga} stroke="#134B4C" strokeWidth={5} />
    <path d="M236 -300 L470 -590 M290 -240 L560 -540" stroke="#1F6B6B" strokeWidth={6} fill="none" />
    {/* dedos fechados, atrás */}
    <path d="M250 -150 C236 -96 196 -60 160 -58 C134 -58 128 -82 146 -100 L190 -170 Z" fill="#A5653F" stroke="#6E3A22" strokeWidth={5} />
    <path d="M214 -160 C196 -92 146 -46 108 -42 C80 -42 76 -68 92 -86 L150 -180 Z" fill="#B0704A" stroke="#6E3A22" strokeWidth={5} />
    {/* palma e indicador numa só forma */}
    <path d="M190 -330 C130 -318 84 -270 60 -206 C42 -156 16 -96 -8 -46 C-20 -18 4 0 24 -16 C62 -50 92 -96 122 -128 C150 -92 214 -96 262 -128 C300 -150 330 -176 340 -196 Z" fill="url(#pele)" stroke="#6E3A22" strokeWidth={5} />
    {/* polegar por cima */}
    <path d="M196 -240 C150 -246 112 -206 88 -150 C70 -108 40 -66 14 -34 C4 -10 30 2 48 -14 C92 -50 126 -90 150 -124 C176 -150 206 -160 226 -180" fill="#C98456" stroke="#6E3A22" strokeWidth={5} />
    <path d="M22 -30 q4 -18 20 -26 q10 10 -2 24 q-10 10 -18 2 Z" fill="#F7D5BC" stroke="#8A4D2E" strokeWidth={2.5} />
    <path d="M176 -304 C132 -286 106 -250 90 -212 M180 -222 C150 -222 126 -192 110 -160" stroke="#F0BE96" strokeWidth={9} fill="none" opacity={0.75} />
    <path d="M160 -324 L198 -366 L376 -196 L334 -152 Z" fill="#56B5AC" stroke="#134B4C" strokeWidth={5} />
  </g>
);
export const Tesoura: React.FC<{ a: number }> = ({ a }) => ( // aponta para a esquerda; o eixo está em 0,0
  <g>
    {[1, -1].map((s) => (
      <g key={s} transform={`scale(1 ${s}) rotate(${a})`}>
        <path d="M30 -16 L-330 -6 Q-350 4 -326 10 L30 18 Z" fill="url(#metal)" stroke="#3E4D57" strokeWidth={4} strokeLinejoin="round" />
        <path d="M10 -14 C70 -20 90 30 140 34" fill="none" stroke="#7E1F4D" strokeWidth={36} strokeLinecap="round" />
        <path d="M10 -14 C70 -20 90 30 140 34" fill="none" stroke="#E2578F" strokeWidth={26} strokeLinecap="round" />
        <ellipse cx={216} cy={66} rx={84} ry={52} fill="none" stroke="#7E1F4D" strokeWidth={38} transform="rotate(14 216 66)" />
        <ellipse cx={216} cy={66} rx={84} ry={52} fill="none" stroke="#E2578F" strokeWidth={27} transform="rotate(14 216 66)" />
        <path d="M150 40 Q190 6 240 20" stroke="#FFB9D4" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
    ))}
    <circle r={17} fill="url(#metal)" stroke="#3E4D57" strokeWidth={4} />
  </g>
);
export const Jarro: React.FC = () => ( // o bico está em 0,0, à esquerda
  <g>
    <path d="M250 -50 C380 -60 380 130 240 130" fill="none" stroke="#123F47" strokeWidth={38} /><path d="M250 -50 C380 -60 380 130 240 130" fill="none" stroke="#4FA9A8" strokeWidth={27} />
    <path d="M0 0 Q50 -14 70 -70 H262 L276 170 Q276 210 236 210 H90 Q56 210 58 170 L64 60 Q40 40 0 0 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={5} strokeLinejoin="round" />
    <path d="M70 -70 Q166 -40 262 -70 Q166 -100 70 -70 Z" fill="#123F47" /><path d="M94 -20 V160" stroke="#D3F4EE" strokeWidth={13} strokeLinecap="round" opacity={0.55} />
    {[0, 1, 2].map((i) => <circle key={i} cx={130 + i * 46} cy={86} r={12} fill="#FFF3D6" />)}
  </g>
);

/* ---------- a gata (tartaruga-cinza, sentada) ---------- */
export const Gata: React.FC<{ t: number; olha?: number }> = ({ t, olha = 0 }) => {
  const pisca = (t * 0.37) % 1 > 0.955 ? 0.1 : 1, r = Math.sin(t * 1.6) * 5;
  return (
    <g stroke="#2B2536" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M96 -20 C210 -6 226 -120 180 ${-168 + r * 2}`} fill="none" stroke="#2B2536" strokeWidth={48} /><path d={`M96 -20 C210 -6 226 -120 180 ${-168 + r * 2}`} fill="none" stroke="#7D7790" strokeWidth={38} />
      <path d="M-112 0 C-140 -130 -96 -250 0 -256 C96 -250 140 -130 112 0 Q0 18 -112 0 Z" fill="#8A849E" />
      <path d="M-46 -4 C-70 -90 -50 -190 0 -196 C50 -190 70 -90 46 -4 Q0 8 -46 -4 Z" fill="#F4EEE8" stroke="none" />
      <path d="M-62 2 V-60 M62 2 V-60" stroke="#2B2536" /><ellipse cx={-44} cy={-2} rx={36} ry={20} fill="#F4EEE8" /><ellipse cx={44} cy={-2} rx={36} ry={20} fill="#F4EEE8" />
      <g transform={`translate(0 -300) rotate(${olha * 9 + r * 0.3})`}>
        <path d="M-100 -36 L-104 -136 L-34 -92 Z M100 -36 L104 -136 L34 -92 Z" fill="#8A849E" /><path d="M-88 -60 L-90 -110 L-52 -86 Z M88 -60 L90 -110 L52 -86 Z" fill="#F2A7A7" stroke="none" />
        <path d="M-116 0 C-116 -78 -62 -106 0 -106 C62 -106 116 -78 116 0 C116 64 62 88 0 88 C-62 88 -116 64 -116 0 Z" fill="#8A849E" />
        <path d="M0 -104 C-22 -60 -20 -20 -60 20 C-70 70 -30 86 0 86 C30 86 70 70 60 20 C20 -20 22 -60 0 -104 Z" fill="#F4EEE8" stroke="none" />
        <g transform={`translate(${olha * 8} 0)`}>{[-48, 48].map((x) => <g key={x} transform={`translate(${x} -8) scale(1 ${pisca})`}><ellipse rx={24} ry={25} fill="#F6C945" /><ellipse cx={olha * 7} rx={10} ry={20} fill="#1F1829" stroke="none" /><circle cx={-7} cy={-9} r={6} fill="#fff" stroke="none" /></g>)}</g>
        <path d="M-11 26 H11 L0 38 Z" fill="#E98A8F" strokeWidth={3} /><path d="M0 38 Q-4 56 -24 52 M0 38 Q4 56 24 52" fill="none" strokeWidth={4} />
        <path d="M-70 34 L-136 24 M-70 46 L-134 54 M70 34 L136 24 M70 46 L134 54" stroke="#fff" strokeWidth={3.5} />
      </g>
      <path d="M-74 -226 Q0 -196 74 -226" fill="none" stroke="#E2578F" strokeWidth={20} /><circle cx={0} cy={-200} r={13} fill="#FFC23D" />
    </g>
  );
};
