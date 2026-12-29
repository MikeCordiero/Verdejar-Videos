// «Your tomato sauce beats raw tomatoes at one thing!»: um quadro por fala.
import React from 'react';
import { Etiqueta, Gata, OrbeC, Po, Raios, Selo, Tampo, cl, lerp, mo, pr, rng } from '../arte';
import { Folha, Pessoa, Vaso } from '../plantas';
import { AMEIXA, Azulejo, Cam, DAMASCO, Fundo, Guardar, Medalhao, Mesa, Painel, Seguir, type Cena } from '../palco';

const Tinta: React.FC = () => <defs>
  <radialGradient id="tm" cx=".36" cy=".3" r=".85"><stop offset="0" stopColor="#FF8A5E" /><stop offset=".4" stopColor="#E63B2E" /><stop offset=".8" stopColor="#B01A22" /><stop offset="1" stopColor="#7A0D1B" /></radialGradient>
  <radialGradient id="tmv" cx=".36" cy=".3" r=".85"><stop offset="0" stopColor="#EEF3B4" /><stop offset=".45" stopColor="#B9CF72" /><stop offset="1" stopColor="#6B8A3C" /></radialGradient>
  <radialGradient id="lico" cx=".36" cy=".3" r=".8"><stop offset="0" stopColor="#FFD0B0" /><stop offset=".35" stopColor="#FF5A3C" /><stop offset="1" stopColor="#B80F24" /></radialGradient>
  <linearGradient id="azeite" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#B88A12" /><stop offset=".3" stopColor="#F6D24A" /><stop offset="1" stopColor="#C99A18" /></linearGradient>
  <linearGradient id="molho" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F0512F" /><stop offset="1" stopColor="#B81F22" /></linearGradient>
  <linearGradient id="esmalte" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#C98B1E" /><stop offset=".25" stopColor="#FFDD80" /><stop offset="1" stopColor="#B87412" /></linearGradient>
</defs>;

/* o tomate: base em 0,0; ~300 de largura e 260 de alto. v: 1 = ainda verde */
const Tomate: React.FC<{ s?: number; v?: number; pe?: boolean }> = ({ s = 1, v = 0, pe = true }) => {
  const d = 'M0 -232 C40 -256 156 -250 158 -128 C160 -34 78 4 0 2 C-78 4 -160 -34 -158 -128 C-156 -250 -40 -256 0 -232 Z';
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={d} fill="url(#tm)" stroke="#5E0A14" strokeWidth={5} />{v > 0 && <path d={d} fill="url(#tmv)" stroke="#4A6228" strokeWidth={5} opacity={v} />}
      <path d="M-60 -222 C-92 -170 -96 -80 -66 -14 M60 -222 C94 -170 98 -80 66 -14" stroke="#5E0A14" strokeWidth={6} fill="none" opacity={0.16} />
      <path d="M-122 -120 Q-124 -186 -76 -206" stroke="#fff" strokeWidth={17} fill="none" opacity={0.6} /><circle cx={-116} cy={-86} r={9} fill="#fff" opacity={0.6} />
      {pe && <g transform="translate(0 -226)">{[-100, -52, 0, 52, 100].map((a) => <path key={a} d="M0 6 C-26 -14 -24 -56 6 -88 C22 -56 24 -14 0 6 Z" fill="#4C9A50" stroke="#1F5B3F" strokeWidth={4} transform={`rotate(${a}) scale(1 ${a ? 1 : 0.7})`} />)}<path d="M0 0 Q4 -40 26 -62" stroke="#1F5B3F" strokeWidth={21} fill="none" /><path d="M0 0 Q4 -40 26 -62" stroke="#79B565" strokeWidth={12} fill="none" /></g>}
    </g>
  );
};
/* metade de tomate, corte virado para nós (centro em 0,0; raio ~150) */
const Metade: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><circle r={150} fill="url(#tm)" stroke="#5E0A14" strokeWidth={5} /><circle r={128} fill="#F4694A" />
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M-10 -34 C-62 -54 -58 -112 0 -114 C58 -112 62 -54 10 -34 Q0 -28 -10 -34 Z" fill="#C92A24" stroke="#FF9B77" strokeWidth={5} />{[[-24, -72], [0, -92], [24, -72], [0, -58]].map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx={7} ry={11} fill="#FFE7A8" stroke="#C98B1E" strokeWidth={2.5} />)}</g>)}
    <circle r={24} fill="#FF9B77" /><path d="M-118 -60 Q-98 -106 -56 -124" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.55} /></g>
);
/* o licopeno: uma conta vermelha a brilhar, com a sua cadeia em ziguezague */
const Lico: React.FC<{ x: number; y: number; k?: number; r?: number }> = ({ x, y, k = 1, r = 40 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k * r / 40})`}><circle r={78} fill="url(#halo)" opacity={0.7} /><circle r={40} fill="url(#lico)" stroke="#FFE3C4" strokeWidth={4} /><path d="M-24 6 l8 -12 l8 12 l8 -12 l8 12 l8 -12 l8 12" stroke="#FFF1DC" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx={-14} cy={-22} rx={11} ry={6} fill="#fff" opacity={0.8} transform="rotate(-30 -14 -22)" /></g>
);
const Vapor: React.FC<{ t: number; x: number; y: number; n?: number; e?: number }> = ({ t, x, y, n = 5, e = 90 }) => <g>{Array.from({ length: n }, (_, i) => { const q = (t * 0.4 + i / n) % 1; return <path key={i} d={`M${x + (i - (n - 1) / 2) * e} ${y - q * 230} q${40 * Math.sin(t + i)} -55 0 -110 t0 -110`} stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.4 * Math.sin(q * Math.PI)} />; })}</g>;
const manjericao = (x: number, y: number, s = 1, k = 1) => <g transform={`translate(${x} ${y}) scale(${s * k})`}><g transform="rotate(-62)"><Folha tom={0} larga={1.2} /></g><g transform="rotate(58)"><Folha tom={1} larga={1.2} /></g><g transform="rotate(-4) scale(.85)"><Folha tom={0} larga={1.2} /></g></g>;
/* tacho esmaltado: boca em 0,0 (raio 300), 330 de alto */
const Tacho: React.FC<{ t: number; children?: React.ReactNode; bolhas?: number }> = ({ t, children, bolhas = 1 }) => (
  <g strokeLinejoin="round"><ellipse cy={336} rx={340} ry={42} fill="url(#sombra)" /><path d="M-296 76 C-380 60 -380 150 -290 146 M296 76 C380 60 380 150 290 146" stroke="#7A3E0C" strokeWidth={36} fill="none" strokeLinecap="round" /><path d="M-296 76 C-380 60 -380 150 -290 146 M296 76 C380 60 380 150 290 146" stroke="#F0B23A" strokeWidth={24} fill="none" strokeLinecap="round" />
    <path d="M-304 0 C-310 150 -300 330 -190 334 H190 C300 330 310 150 304 0 Z" fill="url(#esmalte)" stroke="#7A3E0C" strokeWidth={6} /><path d="M-262 70 Q-262 220 -196 288" stroke="#FFF6D6" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.7} />
    <ellipse rx={306} ry={78} fill="#FFE9B0" stroke="#7A3E0C" strokeWidth={6} /><ellipse cy={6} rx={276} ry={62} fill="url(#molho)" stroke="#7E1420" strokeWidth={4} /><path d="M-200 -8 Q-90 -44 30 -34 T210 -4" stroke="#FFA37A" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.8} />
    {Array.from({ length: 12 }, (_, i) => { const q = (t * 0.9 + i * 0.37) % 1; return <ellipse key={i} cx={-220 + ((i * 137) % 440)} cy={-8 + ((i * 23) % 40)} rx={26 * q * bolhas} ry={15 * q * bolhas} fill="#F87A4E" stroke="#8C1420" strokeWidth={4} opacity={1 - q * q} />; })}{children}</g>
);
/* azeite: garrafa com a base em 0,0, ~520 de alto */
const Garrafa: React.FC<{ s?: number; nivel?: number; rolha?: boolean }> = ({ s = 1, nivel = 0.75, rolha = true }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M-40 -470 H40 V-370 C96 -330 104 -290 104 -240 V-22 Q104 0 82 0 H-82 Q-104 0 -104 -22 V-240 C-104 -290 -96 -330 -40 -370 Z" fill="#E9F4D2" stroke="#4A5A1E" strokeWidth={6} />
    <path d={`M-96 ${-20 - 270 * nivel} H96 V-24 Q96 -8 80 -8 H-80 Q-96 -8 -96 -24 Z`} fill="url(#azeite)" />{rolha ? <rect x={-30} y={-520} width={60} height={60} rx={10} fill="#C97F47" stroke="#6E3A16" strokeWidth={5} /> : <rect x={-48} y={-482} width={96} height={30} rx={12} fill="#E9F4D2" stroke="#4A5A1E" strokeWidth={6} />}
    <rect x={-84} y={-196} width={168} height={120} rx={12} fill="#FFFDF4" stroke="#4A5A1E" strokeWidth={4} /><path d="M-56 -112 Q0 -150 56 -160" stroke="#6E7F2C" strokeWidth={6} fill="none" strokeLinecap="round" />{[[-26, -128, 20], [14, -142, -160], [30, -152, 10]].map(([x, y, a], i) => <ellipse key={i} cx={x} cy={y + (i % 2 ? 16 : -14)} rx={19} ry={11} fill={i === 1 ? '#5A6B22' : '#9DB04A'} stroke="#3E4A16" strokeWidth={3} transform={`rotate(${a} ${x} ${y})`} />)}
    <path d="M-80 -220 V-250 Q-78 -310 -44 -336" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.85} /></g>
);
const Fogao: React.FC<{ t: number; x: number; y: number; w?: number }> = ({ t, x, y, w = 420 }) => <g>{Array.from({ length: 7 }, (_, i) => { const X = x - w / 2 + (i * w) / 6, h = 62 + 14 * Math.sin(t * 13 + i * 2); return <g key={i}><path d={`M${X - 30} ${y} Q${X - 28} ${y - h * 0.6} ${X + Math.sin(t * 9 + i) * 6} ${y - h} Q${X + 28} ${y - h * 0.6} ${X + 30} ${y} Z`} fill="#F26B2C" /><path d={`M${X - 15} ${y} Q${X - 14} ${y - h * 0.4} ${X} ${y - h * 0.62} Q${X + 14} ${y - h * 0.4} ${X + 15} ${y} Z`} fill="#FFD25E" /></g>; })}<rect x={x - w / 2 - 50} y={y - 6} width={w + 100} height={32} rx={16} fill="#2A1C26" stroke="#0F0A10" strokeWidth={4} /></g>;
const Colher: React.FC = () => <g strokeLinecap="round" strokeLinejoin="round"><path d="M0 -30 L40 -520" stroke="#6E3A16" strokeWidth={40} /><path d="M0 -30 L40 -520" stroke="#D9A05B" strokeWidth={28} /><ellipse cy={6} rx={56} ry={72} fill="#D9A05B" stroke="#6E3A16" strokeWidth={6} /><ellipse cy={10} rx={36} ry={50} fill="#B97B3C" /></g>;

/* 0. o hook: o tacho a borbulhar ganha a coroa ao tomate cru */
const Hook: Cena = ({ t, w }) => {
  const c = w('beats') - 0.05, k = mo(t, c, 0.5);
  return (
    <Cam de={[430, 1170, 1.8]} a={[540, 1030, 1.02]} k={pr(t, 0.5, 1.7)} t={t}>
      <Tinta /><Azulejo a="#5DB6B0" b="#4FA8A4" junta="#2C7578" /><Tampo y={1470} />
      <circle cx={410} cy={1130} r={520} fill="url(#halo)" opacity={0.45} />
      <Fogao t={t} x={400} y={1540} /><g transform="translate(400 1180)"><Tacho t={t} />{manjericao(-60, 6, 0.9)}</g>
      <Vapor t={t} x={400} y={1090} />
      {Array.from({ length: 6 }, (_, i) => { const q = (t * 0.45 + i / 6) % 1; return <Lico key={i} x={210 + i * 76 + Math.sin(t * 2 + i) * 18} y={1140 - q * 330} k={Math.sin(q * Math.PI)} r={38} />; })}
      <g transform={`translate(400 ${lerp(560, 1090, cl(k, 0, 1.05))}) rotate(${-8 + Math.sin(t * 3) * 2}) scale(1.25)`} opacity={cl(k * 3)}><path d="M-120 0 L-144 -130 L-72 -66 L0 -160 L72 -66 L144 -130 L120 0 Z" fill="#FFC23D" stroke="#fff" strokeWidth={11} strokeLinejoin="round" /><path d="M-104 -22 H104" stroke="#E2578F" strokeWidth={14} strokeLinecap="round" />{[[-144, -134], [0, -166], [144, -134]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={18} fill="#E2578F" stroke="#fff" strokeWidth={7} />)}</g>
      <ellipse cx={880} cy={1604} rx={170} ry={24} fill="url(#sombra)" /><g transform={`translate(880 1600) rotate(${pr(t, c, 0.4) * 9 + Math.sin(t * 2) * 1.5})`}><Tomate s={0.98} /></g>
    </Cam>
  );
};

/* 1. o vermelho sobe no tomate; o licopeno salta e viaja */
const Pigmento: Cena = ({ t, w }) => {
  const re = pr(t, w('pigment') - 0.2, 1.2), l = w('lycopene') - 0.1, co = w('cooking') - 0.2;
  return (
    <Cam de={[540, 1110, 1.45]} a={[540, 1040, 1.0]} k={pr(t, l, 2.6)} t={t}>
      <Tinta /><Fundo id="t1" c={['#FFE9A8', '#F7BE4E', '#C26A24']} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 -400 L46 -1300 H-46 Z" fill="#FFF3CC" opacity={0.28} transform={`translate(540 1110) rotate(${i * 25.7 + t * 5})`} />)}
      <Tampo y={1440} /><ellipse cx={540} cy={1500} rx={330} ry={40} fill="url(#sombra)" />
      <g transform={`translate(540 ${1496 + Math.sin(t * 2.4) * 3})`}><Tomate s={1.95} v={1 - re} /></g>
      {Array.from({ length: 9 }, (_, i) => { const a = (-168 + i * 19.5) * Math.PI / 180, k = mo(t, l + 0.3 + i * 0.08, 0.5), R = 440 + Math.sin(t * 2 + i) * 14 + pr(t, co, 1.4) * 26; return <Lico key={i} x={540 + Math.cos(a) * R * cl(k)} y={1190 + Math.sin(a) * R * 0.98 * cl(k)} k={k} r={t > co ? 50 : 40} />; })}
      <Etiqueta x={540} y={1610} k={mo(t, l)} tam={62} cor="#9A1220">Lycopene</Etiqueta><Po t={t} />
    </Cam>
  );
};

/* as células do tomate: paredes grossas com o licopeno lá dentro; q: 0 intactas, 1 desfeitas */
const CEL = [[540, 1060], [220, 960], [860, 950], [380, 730], [710, 720], [210, 1290], [870, 1290], [540, 1400], [-90, 1120], [1170, 1120], [60, 700], [1030, 690], [300, 1610], [780, 1620]];
const Celulas: React.FC<{ t: number; q: number }> = ({ t, q }) => (
  <g>{CEL.map(([x, y], i) => {
    const pts = Array.from({ length: 7 }, (_, j) => { const a = (j / 7) * 6.283 + i, R = 158 + 14 * Math.sin(i * 3 + j * 2.1) + Math.sin(t * (1.4 + q * 5) + j + i) * (4 + q * 12); return [x + Math.cos(a) * R, y + Math.sin(a) * R]; });
    const m = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const d = pts.map((p, j) => { const n = pts[(j + 1) % 7], f = m(p, n); return `${j ? '' : `M${m(pts[6], p).join(' ')}`} Q${p.join(' ')} ${f.join(' ')}`; }).join(' ') + ' Z';
    return <g key={i} strokeLinecap="round"><path d={d} fill="#FF9F78" opacity={0.75 - q * 0.45} /><path d={d} fill="none" stroke="#8C1A22" strokeWidth={30 - q * 14} strokeDasharray={q > 0.02 ? `${lerp(150, 46, q)} ${lerp(0, 92, q)}` : undefined} /><path d={d} fill="none" stroke="#FFD9B4" strokeWidth={18 - q * 9} strokeDasharray={q > 0.02 ? `${lerp(150, 46, q)} ${lerp(0, 92, q)}` : undefined} /></g>;
  })}{CEL.map(([x, y], i) => [0, 1, 2].map((j) => { const a = j * 2.1 + i * 1.3 + Math.sin(t * 1.3 + i + j) * 0.25, R = lerp(58, 150 + ((i * 37 + j * 61) % 90), q); return <Lico key={`${i}${j}`} x={x + Math.cos(a) * R} y={y + Math.sin(a) * R + Math.sin(t * 2 + i + j) * 6} r={36} />; }))}</g>
);

/* 2. dentro do tomate cru: tudo fechado à chave */
const Presas: Cena = ({ t, w }) => {
  const z = pr(t, w('tomato') + 0.15, 1.1), k = mo(t, w('locked') - 0.05, 0.5);
  return (
    <g><Cam de={[540, 1060, 0.62]} a={[540, 1080, 1.08]} k={z} t={t}><Tinta /><Fundo id="t2" c={['#F98A63', '#D9402F', '#7A1020']} /><Celulas t={t} q={0} />
      <g transform={`translate(540 1060) scale(${k * 1.25})`} strokeLinejoin="round"><circle r={165} fill="url(#luz)" /><path d="M-50 -14 V-62 C-50 -128 50 -128 50 -62 V-14" fill="none" stroke="#3E4D57" strokeWidth={36} /><path d="M-50 -14 V-62 C-50 -128 50 -128 50 -62 V-14" fill="none" stroke="#DCE6EC" strokeWidth={21} /><rect x={-90} y={-22} width={180} height={138} rx={24} fill="#FFC23D" stroke="#7A3E0C" strokeWidth={7} /><circle cy={32} r={19} fill="#5A2A08" /><path d="M0 38 V76" stroke="#5A2A08" strokeWidth={15} strokeLinecap="round" /><path d="M-66 4 V84" stroke="#FFF1C2" strokeWidth={11} strokeLinecap="round" /></g>
      <Etiqueta x={540} y={1560} k={mo(t, w('cells') - 0.1)} tam={48}>Tomato cells</Etiqueta></Cam>
      {z < 0.75 && <g opacity={cl((0.75 - z) * 4)}><rect x={-10} y={-10} width={1100} height={1940} fill="#F3C98B" /><circle cx={540} cy={1060} r={620} fill="#FFE9BE" opacity={0.6} /><g transform={`translate(540 1060) rotate(${t * 3})`}><Metade s={2.6 + z * 5} /></g></g>}
    </g>
  );
};

/* 3. o calor desfaz as paredes */
const Calor: Cena = ({ t, w }) => {
  const q = pr(t, w('softens') - 0.2, 2.1);
  return (
    <Cam de={[540, 1080, 1.35]} a={[540, 1060, 0.98]} k={pr(t, w('heat'), 3)} t={t}>
      <Tinta /><Fundo id="t3" c={['#FFC65E', '#F0702E', '#8C1F1A']} cy={0.7} /><Celulas t={t} q={q} />
      <circle cx={540} cy={1800} r={760} fill="url(#halo)" opacity={0.8} />
      {Array.from({ length: 11 }, (_, i) => { const X = -60 + i * 120, h = (230 + 60 * Math.sin(t * 8 + i * 2)) * pr(t, w('heat') - 0.3, 0.6), b = Math.sin(t * 6 + i) * 22; return <g key={i}><path d={`M${X - 86} 2100 Q${X - 80} ${1880 - h * 0.6} ${X + b} ${1800 - h} Q${X + 80} ${1880 - h * 0.6} ${X + 86} 2100 Z`} fill="#F2571F" stroke="#B02A10" strokeWidth={5} /><path d={`M${X - 44} 2100 Q${X - 40} ${1900 - h * 0.4} ${X + b * 0.6} ${1850 - h * 0.55} Q${X + 40} ${1900 - h * 0.4} ${X + 44} 2100 Z`} fill="#FFD25E" /></g>; })}
    </Cam>
  );
};

/* 4. na água fica de fora; no azeite dissolve-se */
const Azeite: Cena = ({ t, w }) => {
  const d = w('dissolves') - 0.2, v = w('spoon') - 0.4, g = pr(t, v, 0.7), n = pr(t, v + 0.5, 1.8), topo = 1180 - 130 * n;
  return (
    <Cam de={[540, 1230, 1.35]} a={[540, 1070, 1.0]} k={pr(t, v - 0.8, 1.6)} t={t}>
      <Tinta /><Fundo id="t4" c={['#9FD8E8', '#3F9DBB', '#174E70']} /><Tampo y={1560} /><ellipse cx={540} cy={1640} rx={330} ry={38} fill="url(#sombra)" />
      <path d="M270 830 L318 1590 Q322 1630 362 1630 H718 Q758 1630 762 1590 L810 830 Z" fill="#E8FAFF" opacity={0.45} />
      <path d="M293 1180 L318 1590 Q322 1622 362 1622 H718 Q758 1622 762 1590 L787 1180 Z" fill="url(#agua)" opacity={0.9} />
      {n > 0 && <path d={`M${293 - (1180 - topo) * 0.063} ${topo} H${787 + (1180 - topo) * 0.063} L787 1180 Q540 ${1206 + Math.sin(t * 3) * 8} 293 1180 Z`} fill="url(#azeite)" />}
      <ellipse cx={540} cy={topo} rx={247 + (1180 - topo) * 0.063} ry={30} fill={n > 0.02 ? '#FFE680' : '#D3F6FA'} stroke="#fff" strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => { const e = pr(t, v + 1 + i * 0.12, 0.8), x = 350 + ((i * 163) % 380); return <Lico key={i} x={x} y={lerp(1330 + ((i * 71) % 220) + Math.sin(t * 2.4 + i) * 12, topo + 62 + (i % 2) * 28 + Math.sin(t * 2 + i) * 6, e)} k={mo(t, d - 0.4 + i * 0.05, 0.4) * (1 + 0.12 * e)} r={36} />; })}
      <path d="M270 830 L318 1590 Q322 1630 362 1630 H718 Q758 1630 762 1590 L810 830" fill="none" stroke="#fff" strokeWidth={12} strokeLinejoin="round" opacity={0.95} /><path d="M318 900 L352 1500" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.6} />
      <Selo x={540} y={1440} k={mo(t, w('water') - 0.05) * (1 - pr(t, v - 0.1, 0.3))} tipo="nao" />
      {t > v + 0.45 && n < 1 && <path d={`M628 786 Q552 800 545 ${topo}`} stroke="url(#azeite)" strokeWidth={26} strokeLinecap="round" fill="none" />}
      <g transform={`translate(${lerp(1500, 1010, g)} ${lerp(560, 580, g)}) rotate(${-g * 118})`}><Garrafa s={0.92} nivel={0.8 - n * 0.2} rolha={false} /></g>
      <Etiqueta x={540} y={1712} k={mo(t, w('absorb') - 0.1)} tam={46} cor="#7A5A08">Dissolved in oil</Etiqueta>
    </Cam>
  );
};

/* 5. do molho para a pele */
const Pele: Cena = ({ t, w }) => {
  const s = w('settles') - 0.2;
  return (
    <Cam de={[540, 1240, 1.3]} a={[540, 1030, 1.0]} k={pr(t, w("it's"), 2.8)} t={t}>
      <Tinta /><Fundo id="t5" c={['#D8C4F2', '#8E6CC4', '#3C2470']} />
      {[600, 450].map((r, i) => <circle key={r} cx={540} cy={1090} r={r + Math.sin(t * 1.6 + i) * 10} fill="#FFE1B8" opacity={0.16} />)}
      <g transform="translate(540 1130)"><Pessoa t={t} camisola={['#F6C445', '#96600A']} />
        {[-98, 98, 0].map((x, i) => <circle key={x} cx={x} cy={i === 2 ? -140 : 40} r={120} fill="url(#halo)" opacity={0.95 * pr(t, s, 1)} />)}
        {Array.from({ length: 10 }, (_, i) => { const e = pr(t, s - 0.7 + i * 0.09, 1.2), a = [[-116, 40], [116, 40], [-80, 110], [80, 110], [-56, -140], [56, -140], [0, -164], [-128, -30], [128, -30], [0, 162]][i]; return <Lico key={i} x={lerp((i % 5 - 2) * 40, a[0], e)} y={lerp(560 + (i % 3) * 30 + Math.sin(t * 3 + i) * 8, a[1], e)} k={cl((t - s + 1) * 3) * (1 - pr(t, s + 0.3 + i * 0.09, 0.6))} r={30} />; })}
        <g transform="translate(0 540)"><path d="M-230 0 H230 Q190 170 0 174 Q-190 170 -230 0 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} /><ellipse rx={230} ry={46} fill="#D9F2EE" stroke="#123F47" strokeWidth={6} /><ellipse cy={4} rx={204} ry={34} fill="url(#molho)" />{manjericao(0, 14, 0.6)}<path d="M-184 40 Q-160 110 -90 136" stroke="#D3F4EE" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.6} /></g></g>
      <Medalhao x={220} y={690} t={t} em={w('antioxidant')} cor="#FFE2A8" rotulo="Antioxidant"><path d="M0 -74 L62 -48 V6 C62 46 30 68 0 80 C-30 68 -62 46 -62 6 V-48 Z" fill="#E63B2E" stroke="#fff" strokeWidth={9} strokeLinejoin="round" /><path d="M-26 0 L-6 22 L30 -20" fill="none" stroke="#FFE08A" strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /></Medalhao>
      <Medalhao x={860} y={690} t={t} em={w('skin')} cor="#F7D3BC" rotulo="Your skin"><g strokeLinejoin="round"><path d="M-88 -20 Q-44 -44 0 -20 T88 -20 V14 H-88 Z" fill="#E9A27C" stroke="#8A4D2E" strokeWidth={5} /><path d="M-90 14 H90 L72 58 H-72 Z" fill="#F27A7A" stroke="#8A4D2E" strokeWidth={5} /></g><Lico x={-36} y={14} r={17} /><Lico x={34} y={22} r={17} /></Medalhao>
    </Cam>
  );
};

/* 6. os dois: o cru guarda a vitamina C, o cozinhado dá o licopeno */
const Taca: React.FC<{ children?: React.ReactNode; cor?: string }> = ({ children, cor = 'url(#branco)' }) => <g><ellipse cy={232} rx={250} ry={32} fill="url(#sombra)" /><ellipse rx={260} ry={60} fill="#CDBBA6" stroke="#8D7358" strokeWidth={5} />{children}<path d="M-260 0 Q0 104 260 0 C250 140 150 226 0 226 C-150 226 -250 140 -260 0 Z" fill={cor} stroke="#8D7358" strokeWidth={5} /><path d="M-214 54 Q-190 140 -110 182" stroke="#fff" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.75} /></g>;
const Dois: Cena = ({ t, w }) => {
  const c = w('cooking') - 0.2, a = w('enjoy') - 0.1;
  return (
    <Cam de={[290, 1230, 1.45]} a={[540, 1050, 1.0]} k={pr(t, c - 0.6, 1.2)} t={t}>
      <Tinta /><rect x={-400} y={-400} width={940} height={2720} fill="#8CC98A" /><rect x={540} y={-400} width={940} height={2720} fill="#F2A24A" /><circle cx={270} cy={1080} r={420} fill="url(#luz)" opacity={0.6} /><circle cx={820} cy={1080} r={420} fill="url(#luz)" opacity={0.6} /><path d="M540 -300 V1500" stroke="#FFF6DE" strokeWidth={16} />
      <Tampo y={1440} />
      <g transform="translate(272 1330) scale(.95)"><Taca>{manjericao(-170, 10, 1.3)}{manjericao(170, 14, 1.3)}<g transform="translate(-96 -46) rotate(-14)"><Metade s={0.72} /></g><g transform="translate(110 -40) rotate(20)"><Metade s={0.68} /></g><g transform="translate(6 40)"><Tomate s={0.62} /></g></Taca></g>
      <g transform="translate(808 1320) scale(.66)"><Tacho t={t} /></g><Vapor t={t} x={815} y={1220} n={4} e={80} />
      {[[-150, 960], [0, 880], [150, 960]].map(([x, y], i) => <OrbeC key={i} x={272 + x} y={y} k={mo(t, w('raw') + i * 0.12, 0.5)} r={56} t={t} />)}
      {[[-130, 930], [0, 850], [130, 930]].map(([x, y], i) => <Lico key={i} x={815 + x} y={y + Math.sin(t * 2 + i) * 8} k={mo(t, c + i * 0.12, 0.5)} r={50} />)}
      {[0, 1].map((i) => { const q = cl((t - w('loses') - i * 0.3) / 1.4); return q > 0 && q < 1 && <g key={i} opacity={1 - q}><OrbeC x={740 + i * 150} y={1150 - q * 480} k={0.75} r={46} /></g>; })}
      <Selo x={272} y={690} k={mo(t, a, 0.5) * 1.15} tipo="sim" /><Selo x={815} y={690} k={mo(t, a + 0.2, 0.5) * 1.15} tipo="sim" />
      <Etiqueta x={272} y={1650} k={mo(t, w('raw'))} tam={50} cor="#1F6B45">Raw</Etiqueta><Etiqueta x={815} y={1650} k={mo(t, c)} tam={50} cor="#9A1220">Cooked</Etiqueta>
    </Cam>
  );
};

/* 7. os tomates chegam à cozinha, com neve lá fora */
const Semana: Cena = ({ t, b, w }) => (
  <Cam de={[540, 900, 0.98]} a={[540, 1190, 1.28]} k={pr(t, b.t0, 2.4)} t={t}>
    <Tinta /><Mesa modo="neve" t={t} cor={AMEIXA} parede="#4A2A5C" /><circle cx={540} cy={1260} r={560} fill="url(#halo)" opacity={0.45} />
    <ellipse cx={540} cy={1560} rx={400} ry={44} fill="url(#sombra)" />
    {[[380, 1330, 0.85, 0], [700, 1330, 0.85, 1], [540, 1290, 0.95, 2], [450, 1400, 0.8, 3], [640, 1400, 0.8, 4]].map(([x, y, s, i]) => { const q = mo(t, b.t0 - 0.2 + i * 0.13, 0.55); return <g key={i} transform={`translate(${x} ${lerp(y - 900, y, cl(q, 0, 1.04))}) rotate(${(i % 2 ? 10 : -10) + Math.sin(t * 2 + i) * 1.5})`}><Tomate s={s} /></g>; })}
    <g strokeLinejoin="round"><path d="M200 1330 H880 L820 1550 Q540 1590 260 1550 Z" fill="#C98A4B" stroke="#5E3214" strokeWidth={6} />{[0, 1, 2, 3].map((l) => Array.from({ length: 13 }, (_, i) => <rect key={`${l}${i}`} x={226 + l * 14 + i * ((628 - l * 28) / 13)} y={1346 + l * 50} width={38} height={36} rx={11} fill={(i + l) % 2 ? '#E8B26E' : '#A86A32'} stroke="#5E3214" strokeWidth={3} />))}<rect x={186} y={1312} width={708} height={36} rx={18} fill="#E8B26E" stroke="#5E3214" strokeWidth={6} /></g>
    <g transform={`translate(${lerp(1300, 850, pr(t, w('use') - 0.5, 0.8))} 1660) scale(.86)`}><Gata t={t} olha={-0.9} /></g>
  </Cam>
);

/* 8. a frigideira: pedaços que se desfazem num molho espesso */
const Molho: Cena = ({ t, w }) => {
  const s = w('simmer') - 0.3, q = pr(t, w('until') - 0.5, 2), r = rng(17), P = Array.from({ length: 26 }, () => [r(), r(), r()]);
  const mx = Math.cos(t * 2.6) * 170, my = Math.sin(t * 2.6) * 70;
  return (
    <Cam de={[540, 1180, 1.02]} a={[540, 1150, 1.2]} k={pr(t, s, 3)} t={t}>
      <Tinta /><Azulejo a="#F3E1B6" b="#EBD5A2" junta="#C2A064" /><rect x={-300} y={860} width={1700} height={1500} fill="#37323F" /><rect x={-300} y={860} width={1700} height={14} fill="#8B8496" />
      <circle cx={540} cy={1200} r={520} fill="url(#halo)" opacity={0.6} /><ellipse cx={540} cy={1240} rx={470} ry={330} fill="#17131D" opacity={0.6} />
      <path d="M850 1420 L1220 1760" stroke="#120D14" strokeWidth={86} strokeLinecap="round" /><path d="M850 1420 L1220 1760" stroke="#7E4426" strokeWidth={62} strokeLinecap="round" />
      <ellipse cx={540} cy={1200} rx={440} ry={300} fill="url(#metal)" stroke="#1C2A33" strokeWidth={8} /><ellipse cx={540} cy={1206} rx={396} ry={262} fill="#2E2A33" />
      <ellipse cx={540} cy={1210} rx={350} ry={226} fill="#EBC23C" opacity={0.85} /><path d="M270 1130 Q380 1020 560 1010" stroke="#FFF3B0" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.8} />
      <ellipse cx={540} cy={1212} rx={372 * cl(0.3 + q)} ry={242 * cl(0.3 + q)} fill="url(#molho)" opacity={q} />
      {P.map(([a, b, c], i) => { const R = Math.sqrt(b), x = 540 + Math.cos(a * 6.283) * R * 300, y = 1210 + Math.sin(a * 6.283) * R * 188, k = cl((t - w('chopped') + 0.9 - i * 0.03) / 0.4); return k > 0 && <g key={i} transform={`translate(${x + Math.sin(t * 5 + i) * 3} ${lerp(y - 700, y, k * k)}) rotate(${c * 360}) scale(${lerp(1, 0.62, q)})`} opacity={lerp(1, 0.75, q)}><path d="M-52 -30 Q0 -58 52 -30 L40 34 Q0 50 -40 34 Z" fill="#E63B2E" stroke="#7E1420" strokeWidth={5} strokeLinejoin="round" /><path d="M-30 -12 Q0 -30 30 -12 L24 18 Q0 28 -24 18 Z" fill="#FF8A5E" /><ellipse cx={-6} cy={2} rx={6} ry={9} fill="#FFE7A8" /><ellipse cx={14} cy={4} rx={6} ry={9} fill="#FFE7A8" /></g>; })}
      {q > 0.3 && Array.from({ length: 10 }, (_, i) => { const u = (t * 0.8 + i * 0.31) % 1; return <ellipse key={i} cx={290 + ((i * 173) % 500)} cy={1090 + ((i * 67) % 240)} rx={28 * u} ry={20 * u} fill="#FA8455" stroke="#8C1420" strokeWidth={4} opacity={(1 - u) * q} />; })}
      <path d="M260 1240 Q330 1390 500 1412" stroke="#FFD0A8" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.85 * mo(t, w('glossy') - 0.2)} /><path d="M330 1090 Q420 1010 560 1004" stroke="#FFE2C4" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.85 * mo(t, w('glossy') - 0.2)} />
      {t > s && <g transform={`translate(${540 + mx} ${1200 + my}) rotate(${18 + Math.sin(t * 2.6) * 6})`}><Colher /></g>}
      <Vapor t={t} x={540} y={1060} />{manjericao(470, 1260, 1.1, mo(t, w('glossy') - 0.1))}
    </Cam>
  );
};

/* 9. o concentrado: do tubo para a colher, da colher para a sopa */
const Tubo: Cena = ({ t, w }) => {
  const p = w('paste') - 0.4, sp = pr(t, p, 1.8), f = w('fry') - 0.3, m = pr(t, w('then') - 0.2, 0.45);
  return (
    <g><Cam de={[540, 1020, 1.25]} a={[540, 1080, 1.0]} k={pr(t, p, 2)} t={t}>
      <Tinta /><Azulejo a="#E88C9C" b="#DE7C8E" junta="#A84660" /><Tampo y={1480} />
      <Fogao t={t} x={540} y={1590} w={460} />
      <path d="M850 1430 H1200" stroke="#120D14" strokeWidth={62} strokeLinecap="round" /><path d="M850 1430 H1200" stroke="#7E4426" strokeWidth={42} strokeLinecap="round" />
      <path d="M180 1360 H900 L850 1500 Q840 1516 810 1516 H270 Q240 1516 230 1500 Z" fill="#3B3542" stroke="#120D14" strokeWidth={6} strokeLinejoin="round" /><ellipse cx={540} cy={1360} rx={362} ry={62} fill="#59515F" stroke="#120D14" strokeWidth={6} /><ellipse cx={540} cy={1366} rx={300} ry={44} fill="url(#azeite)" />
      {t > f && Array.from({ length: 12 }, (_, i) => { const u = (t * 1.6 + i * 0.37) % 1; return <circle key={i} cx={320 + ((i * 131) % 440)} cy={1352 - Math.sin(u * Math.PI) * 74} r={8} fill="#FFE680" stroke="#A8780F" strokeWidth={2.5} opacity={1 - u * 0.5} />; })}
      {sp > 0 && <g fill="none" strokeLinecap="round" strokeLinejoin="round">{['#7E1420', '#D9302A', '#FF7A58'].map((c, i) => <path key={c} d={`M540 ${1040} V${lerp(1040, 1330, cl(sp * 3))} ${sp > 0.3 ? `q-120 6 -96 28 t150 6 t-40 -34 t-30 -20` : ''}`} stroke={c} strokeWidth={[62, 50, 12][i]} transform={i === 2 ? 'translate(-12 0)' : undefined} />)}</g>}
      <g transform={`translate(540 1030) scale(${1 - 0.05 * Math.sin(sp * 9)} 1)`} strokeLinejoin="round"><path d="M-34 -10 H34 V24 H-34 Z" fill="#C9D4DB" stroke="#3E4D57" strokeWidth={5} /><path d="M-60 -60 L-34 -4 H34 L60 -60 Z" fill="#E7EEF2" stroke="#3E4D57" strokeWidth={5} /><path d={`M-60 -58 C${-140 + sp * 40} -160 -146 -300 -140 -440 H140 C146 -300 ${140 - sp * 40} -160 60 -58 Z`} fill="#F9E9C8" stroke="#8C1A22" strokeWidth={6} /><path d="M-150 -486 H150 V-436 H-150 Z" fill="#C9D4DB" stroke="#3E4D57" strokeWidth={5} /><path d={`M-141 -400 H141 V-330 H-141 Z M-${120 - sp * 18} -160 H${120 - sp * 18} L98 -120 H-98 Z`} fill="#D9302A" /><g transform="translate(0 -196)"><Tomate s={0.42} /></g></g>
      <Etiqueta x={540} y={1690} k={mo(t, p + 0.2)} tam={50} cor="#9A1220">Tomato paste</Etiqueta>
    </Cam>
    {m > 0 && <g opacity={m}><Cam de={[540, 1180, 1.3]} a={[540, 1080, 1.0]} k={pr(t, w('then'), 1.8)} t={t}>
      <Fundo id="t9" c={['#BFE3C0', '#5FA88C', '#1F5560']} /><Tampo y={1500} />
      <g transform="translate(540 1130) scale(1.3)"><ellipse cy={300} rx={270} ry={38} fill="url(#sombra)" /><path d="M-300 0 C-290 170 -150 296 0 296 C150 296 290 170 300 0 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} /><ellipse rx={300} ry={92} fill="#D9F2EE" stroke="#123F47" strokeWidth={6} /><ellipse cy={6} rx={270} ry={74} fill="#F2B24A" /><ellipse cy={6} rx={270} ry={74} fill="#E85A34" opacity={pr(t, w('stir') + 0.1, 1.2)} />
        <g transform={`translate(0 6) scale(1 .28) rotate(${t * 130})`}><path d="M0 0 C60 -40 120 20 90 90 C50 170 -110 150 -150 40 C-190 -90 -40 -200 90 -180 C190 -160 236 -60 226 20" fill="none" stroke="#C4201F" strokeWidth={34} strokeLinecap="round" opacity={0.85} /></g>
        {[[-170, 0], [120, 32], [30, -36], [190, -8]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill={i % 2 ? '#7DBB5D' : '#F58A2C'} stroke="#7A3E0C" strokeWidth={4} />)}<path d="M-244 60 Q-210 190 -110 246" stroke="#D3F4EE" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.6} />
        <g transform={`translate(${Math.cos(t * 3) * 90} ${-6 + Math.sin(t * 3) * 26}) rotate(14)`}><Colher /></g></g>
      <Vapor t={t} x={540} y={1010} />
    </Cam></g>}</g>
  );
};

/* 10. a salada: rodelas, abacate e um fio de azeite */
const Salada: Cena = ({ t, w }) => {
  const o = w('olive') - 0.3, a = w('avocado') - 0.3, g = pr(t, o - 0.3, 0.5);
  const abac = (x: number, y: number, r: number, i: number) => { const k = mo(t, a + i * 0.12, 0.5); return <g key={i} transform={`translate(${x} ${lerp(y - 800, y, cl(k, 0, 1.05))}) rotate(${r})`} opacity={cl(k * 4)}><path d="M0 -140 C46 -140 58 -70 86 -10 C112 62 62 116 0 116 C-62 116 -112 62 -86 -10 C-58 -70 -46 -140 0 -140 Z" fill="#3F5A22" stroke="#22330F" strokeWidth={6} /><path d="M0 -120 C34 -120 44 -62 70 -6 C92 54 50 98 0 98 C-50 98 -92 54 -70 -6 C-44 -62 -34 -120 0 -120 Z" fill="#E7EE9A" stroke="#9DBB4A" strokeWidth={9} /><circle cy={34} r={42} fill="#8A4D22" stroke="#4A2410" strokeWidth={5} /><path d="M-20 22 Q-14 6 4 4" stroke="#E0A56E" strokeWidth={8} strokeLinecap="round" fill="none" /></g>; };
  return (
    <Cam de={[540, 1250, 1.4]} a={[540, 1080, 1.0]} k={pr(t, w('eating'), 2.2)} t={t}>
      <Tinta /><Mesa modo="sol" t={t} cor={DAMASCO} parede="#7FB7A0" /><Raios t={t} />
      <g transform="translate(540 1290) scale(1.55)"><Taca cor="url(#loica)">
        {Array.from({ length: 13 }, (_, i) => <g key={i} transform={`translate(${-210 + i * 35} ${10 - (i % 3) * 14}) rotate(${-60 + i * 10 + Math.sin(t * 1.5 + i) * 2}) scale(1.25)`}><Folha tom={i % 3} larga={1.5} /></g>)}
        {[[-140, -34, -10], [-30, -76, 8], [84, -52, 24], [-76, 8, 4], [40, 12, -16], [150, 0, 12]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><Metade s={0.44} /></g>)}
        {abac(-150, 0, -38, 0)}{abac(170, -10, 34, 1)}</Taca></g>
      {t > o + 0.1 && <path d={`M628 ${842} Q${590 + Math.sin(t * 4) * 20} 880 ${560 + Math.sin(t * 4) * 90} ${lerp(860, 1230, cl((t - o - 0.1) * 3))}`} stroke="url(#azeite)" strokeWidth={17} strokeLinecap="round" fill="none" />}
      <g transform={`translate(${lerp(1500, 1010, g)} 640) rotate(${-g * 118})`}><Garrafa s={0.86} nivel={0.65} rolha={false} /></g>
    </Cam>
  );
};

/* 11. o balcão amadurece-o; o frigorífico para tudo */
const Balcao: Cena = ({ t, w }) => {
  const c = w('leave') - 0.2, v = pr(t, c + 0.3, 1.8), f = w('cold') - 0.35, z = pr(t, f, 0.4), frio = Array.from({ length: 26 }, (_, i) => i);
  return (
    <g><Cam de={[540, 1240, 1.4]} a={[540, 1090, 1.02]} k={pr(t, c, 1.8)} t={t}>
      <Tinta /><Mesa modo="sol" t={t} cor={['#E8D27A', '#D9BE5C', '#8F7420']} parede="#E59A7A" /><Raios t={t} k={0.8} />
      <ellipse cx={540} cy={1566} rx={420} ry={44} fill="url(#sombra)" /><ellipse cx={540} cy={1530} rx={400} ry={60} fill="url(#branco)" stroke="#8D7358" strokeWidth={5} /><ellipse cx={540} cy={1520} rx={320} ry={38} fill="#EADBC6" />
      {[[360, 1500, 1], [720, 1500, 1.02], [540, 1546, 1.12]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i - 1) * 5})`}><Tomate s={s} v={1 - cl(v * 1.3 - i * 0.12)} /></g>)}
      <Selo x={540} y={1010} k={mo(t, w('counter') - 0.05) * 1.2} tipo="sim" />
    </Cam>
    {z > 0 && <g opacity={z}><Cam de={[540, 1000, 1.0]} a={[540, 1100, 1.14]} k={pr(t, f, 2.4)} t={t}>
      <Fundo id="t11" c={['#EAF8FF', '#A9D3EC', '#3E7BAE']} /><rect x={120} y={520} width={840} height={1300} rx={40} fill="#F4FBFF" stroke="#5E8FB4" strokeWidth={9} /><rect x={160} y={560} width={760} height={1220} rx={20} fill="#D3EAF7" /><circle cx={540} cy={640} r={420} fill="url(#luz)" />
      {[940, 1420, 1740].map((y) => <g key={y}><rect x={160} y={y} width={760} height={24} fill="#fff" opacity={0.95} stroke="#7FB0D0" strokeWidth={4} /></g>)}
      <g transform="translate(270 940)"><path d="M-56 0 V-190 L-30 -240 H30 L56 -190 V0 Z" fill="#fff" stroke="#5E8FB4" strokeWidth={6} strokeLinejoin="round" /><path d="M-56 -120 H56 V-50 H-56 Z" fill="#5CA7DB" /></g><g transform="translate(730 940)"><path d="M-150 0 L130 -30 L130 -130 Z" fill="#FFD25E" stroke="#A8660F" strokeWidth={6} strokeLinejoin="round" /><path d="M-150 0 H130 V-34 Z" fill="#F0B23A" stroke="#A8660F" strokeWidth={6} strokeLinejoin="round" />{[[60, -74, 15], [96, -44, 11], [10, -50, 11]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#D9931E" />)}</g>
      {[[340, 1418], [560, 1418], [770, 1418]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(t * 38 + i) * 3} ${y})`}><Tomate s={0.78} v={1} /></g>)}
      <rect x={160} y={560} width={760} height={1220} fill="#7FC0EA" opacity={0.2} />
      {frio.map((i) => <g key={i} transform={`translate(${170 + ((i * 137) % 740) + Math.sin(t + i) * 14} ${560 + ((i * 89 + t * 90) % 1200)}) rotate(${t * 40 + i * 30}) scale(${0.6 + (i % 3) * 0.3})`} stroke="#fff" strokeWidth={5} strokeLinecap="round">{[0, 60, 120].map((r) => <path key={r} d="M-20 0 H20" transform={`rotate(${r})`} />)}</g>)}
      <Selo x={540} y={1100} k={mo(t, w('stops') - 0.05) * 1.25} tipo="nao" />
    </Cam></g>}</g>
  );
};

/* o tomateiro-cereja: raiz em 0,0; ~720 de alto */
const Cacho: React.FC<{ x: number; y: number; k: number; lado: number; v?: number }> = ({ x, y, k, lado, v = 0 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k * lado} ${k})`}><path d="M0 0 Q70 -10 86 60 T96 200" stroke="#1F5B3F" strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M0 0 Q70 -10 86 60 T96 200" stroke="#79B565" strokeWidth={6} fill="none" strokeLinecap="round" />{[[56, 76], [122, 92], [64, 142], [128, 162], [94, 226]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><circle r={35} fill={i / 5 < 1 - v ? 'url(#tm)' : 'url(#tmv)'} stroke="#5E0A14" strokeWidth={4} /><path d="M-19 -10 Q-16 -22 -5 -25" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.7} /><path d="M0 -30 l-17 -7 M0 -30 l17 -7 M0 -30 v-14 M0 -30 l-11 9 M0 -30 l11 9" stroke="#2C7A40" strokeWidth={7} strokeLinecap="round" /></g>)}</g>;
const Tomateiro: React.FC<{ t: number; c?: number; s?: number; fruta?: number }> = ({ t, c = 1, s = 1, fruta = 1 }) => {
  const H = 720 * c, N = 9;
  return (
    <g transform={`scale(${s}) rotate(${Math.sin(t * 1.2) * 0.8})`} strokeLinecap="round"><path d={`M34 30 V${-H * 1.02 - 60}`} stroke="#6E3A16" strokeWidth={20} /><path d={`M34 30 V${-H * 1.02 - 60}`} stroke="#D9A05B" strokeWidth={12} />
      <path d={`M0 0 Q${-26 * c} ${-H * 0.4} ${10 * c} ${-H * 0.7} T${6 * c} ${-H}`} stroke="#1F5B3F" strokeWidth={24} fill="none" /><path d={`M0 0 Q${-26 * c} ${-H * 0.4} ${10 * c} ${-H * 0.7} T${6 * c} ${-H}`} stroke="#6FAE5C" strokeWidth={15} fill="none" />
      {Array.from({ length: N }, (_, i) => { const q = (i + 1.2) / (N + 0.4), k = cl(c * 1.7 - q), d = i % 2 ? 1 : -1; return <g key={i} transform={`translate(0 ${-H * q}) rotate(${d * (74 - q * 38) + Math.sin(t * 1.6 + i) * 2.5}) scale(${k * (1.28 - q * 0.45)})`}><path d="M0 0 V-210" stroke="#1F5B3F" strokeWidth={11} /><path d="M0 0 V-210" stroke="#79B565" strokeWidth={6} />{[60, 125, 185].map((y, j) => [-1, 1].map((l) => <g key={`${j}${l}`} transform={`translate(0 ${-y}) rotate(${l * 62}) scale(${1.08 - j * 0.14})`}><Folha tom={(i + j) % 3} larga={0.95} /></g>))}<g transform="translate(0 -200) scale(1.2)"><Folha tom={i % 3} larga={1} /></g></g>; })}
      <g transform={`translate(${6 * c} ${-H}) scale(${lerp(1.25, 0.8, c)})`}><g transform="rotate(-64)"><Folha tom={0} larga={1.1} /></g><g transform="rotate(60)"><Folha tom={1} larga={1.1} /></g><g transform="rotate(-6) scale(.8)"><Folha tom={0} /></g></g>
      <Cacho x={0} y={-H * 0.74} k={cl(fruta * 1.6) * 1.0} lado={-1} /><Cacho x={0} y={-H * 0.52} k={cl(fruta * 1.6 - 0.3)} lado={1} v={0.2} /><Cacho x={0} y={-H * 0.36} k={cl(fruta * 1.6 - 0.6) * 0.9} lado={-1} v={0.4} /></g>
  );
};

/* 12. a varanda ao sol: o tomateiro cresce num vaso grande */
const Varanda: Cena = ({ t, w, b }) => {
  const c = pr(t, w('give') - 0.6, 2.6), so = mo(t, w('sunniest') - 0.2, 0.6);
  return (
    <Cam de={[540, 1340, 1.4]} a={[540, 1060, 0.98]} k={pr(t, w('give') - 0.5, 2.6)} t={t}>
      <Tinta /><defs><linearGradient id="ceuv" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#5FB6E6" /><stop offset="1" stopColor="#E9F6D8" /></linearGradient></defs><rect x={-400} y={-400} width={1880} height={2720} fill="url(#ceuv)" />
      <circle cx={860} cy={650} r={lerp(200, 420, so)} fill="url(#halo)" /><g transform={`translate(860 650) scale(${0.75 + 0.35 * so})`}>{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -118 V-158" stroke="#FFC23D" strokeWidth={17} strokeLinecap="round" transform={`rotate(${i * 30 + t * 14})`} />)}<circle r={92} fill="#FFD25E" stroke="#fff" strokeWidth={10} /></g>
      {[[60, 1010, 240, '#E8A07C'], [310, 1100, 200, '#F3C08E'], [520, 970, 210, '#D98A78'], [740, 1080, 230, '#F0B48A'], [980, 1000, 260, '#E59A7A']].map(([x, y, l, c2], i) => <g key={i}><rect x={(x as number) - 100} y={y as number} width={l as number} height={800} fill={c2 as string} stroke="#B56A50" strokeWidth={4} /><path d={`M${(x as number) - 116} ${y} L${(x as number) - 100 + (l as number) / 2} ${(y as number) - 76} L${(x as number) - 84 + (l as number)} ${y} Z`} fill="#B8523E" stroke="#7E2E22" strokeWidth={4} strokeLinejoin="round" />{[0, 1].map((j) => <rect key={j} x={(x as number) - 66 + j * 92} y={(y as number) + 60} width={46} height={70} rx={8} fill="#6E93A8" stroke="#fff" strokeWidth={6} />)}</g>)}
      <g stroke="#2C4A5A" strokeLinecap="round">{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-90 + i * 84} 1250 V1580`} strokeWidth={13} />)}<path d="M-300 1246 H1400" strokeWidth={26} /></g>
      <rect x={-300} y={1570} width={1700} height={900} fill="#D98A5E" />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-200 + i * 110} 1570 l${(i - 7) * 26} 600`} stroke="#A85A38" strokeWidth={5} />)}{[1650, 1760].map((y) => <path key={y} d={`M-300 ${y} H1400`} stroke="#A85A38" strokeWidth={5} />)}
      <g transform="translate(540 1640)"><g transform="translate(0 -290)"><Tomateiro t={t} c={Math.max(0.2, c)} fruta={pr(t, w('pot') - 0.5, 1.6)} /></g><Vaso w={420} h={300} cor={['#2E6F8E', '#7CC3DE', '#235470']} id="vt" /></g>
      {t > b.t0 && <Po t={t} n={14} />}
    </Cam>
  );
};

/* 13. o resumo */
const Resumo: Cena = ({ t, w, b }) => (
  <Cam de={[540, 1010, 1.0]} a={[540, 1010, 1.03]} k={pr(t, b.t0, 3.5)} t={t}>
    <Tinta /><Fundo id="t13" c={['#E8663C', '#A3262E', '#3E0C26']} /><Po t={t} />
    <Painel t={t} i={0} em={w('cook')} cor="#2A8C93" txt="Cook|some"><g transform="translate(0 -60) scale(.44)"><Tacho t={t} /></g><Vapor t={t} x={0} y={-70} n={3} e={70} /></Painel>
    <Painel t={t} i={1} em={w('add')} cor="#7A9A35" txt="Add olive|oil"><g transform="translate(40 86) rotate(10)"><Garrafa s={0.52} /></g><path d="M-120 -30 C-96 0 -86 18 -86 36 C-86 62 -102 74 -120 74 C-138 74 -154 62 -154 36 C-154 18 -144 0 -120 -30 Z" fill="url(#azeite)" stroke="#fff" strokeWidth={6} transform={`translate(0 ${Math.sin(t * 3) * 8 - 40})`} /></Painel>
    <Painel t={t} i={2} em={w('keep')} cor="#E0A030" txt="Keep some|raw"><g transform="translate(-84 -44)"><Metade s={0.72} /></g><g transform="translate(96 78)"><Tomate s={0.74} /></g></Painel>
  </Cam>
);

/* 14. o fim */
const Fim: Cena = ({ t, w }) => (
  <Cam de={[330, 1160, 1.4]} a={[540, 1010, 1.03]} k={pr(t, w('save') - 0.2, 2.8)} t={t}>
    <Tinta /><Mesa modo="tarde" t={t} cor={['#4C8C8A', '#3F7A7B', '#1F4A52']} parede="#5B3A6B" /><Raios t={t} k={0.6} />
    <g transform="translate(330 1510)"><g transform="translate(0 -210)"><Tomateiro t={t} s={0.82} /></g><Vaso w={300} h={220} cor={['#C98B1E', '#FFDD80', '#B87412']} id="vf" /></g>
    <g transform={`translate(${lerp(1250, 830, pr(t, w('next') - 0.7, 1))} 1510)`}><ellipse cy={6} rx={190} ry={28} fill="url(#sombra)" /><Gata t={t} olha={-0.9 + 0.9 * pr(t, w('and') - 0.2, 0.5)} /></g>
    <g transform="translate(590 1530)"><ellipse cy={2} rx={80} ry={14} fill="url(#sombra)" /><Tomate s={0.46} /></g>
    <Guardar x={800} y={790} t={t} em={w('save')} /><Seguir t={t} em={w('follow')} /><Po t={t} cor="#FFE0A8" />
  </Cam>
);

const cenas: Cena[] = [Hook, Pigmento, Presas, Calor, Azeite, Pele, Dois, Semana, Molho, Tubo, Salada, Balcao, Varanda, Resumo, Fim];
export default cenas;
