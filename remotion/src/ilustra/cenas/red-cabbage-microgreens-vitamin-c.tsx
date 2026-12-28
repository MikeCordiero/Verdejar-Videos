// «Six times the vitamin C, from your own windowsill!»: um quadro por fala.
import React from 'react';
import { Campo, Cortina, Couve, Etiqueta, Folhinha, Gata, Janela, Jarro, MaoPinca, OrbeC, Po, Raios, Rebento, Selo, Tabuleiro, Tampo, Tesoura, cl, lerp, mo, pr, rng } from '../arte';
import type { PropsCena } from '../Ilustra';

type C = React.FC<PropsCena>;
/* câmara: de (x,y,z) a (x,y,z), o ponto olhado fica no centro do quadro útil (540, 1010) */
const Cam: React.FC<{ de: [number, number, number]; a: [number, number, number]; k: number; t: number; children: React.ReactNode }> = ({ de, a, k, t, children }) => {
  const x = lerp(de[0], a[0], k) + Math.sin(t * 0.5) * 5, y = lerp(de[1], a[1], k) + Math.sin(t * 0.37) * 5, z = lerp(de[2], a[2], k);
  return <g transform={`translate(540 1010) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
};
const Fundo: React.FC<{ id: string; c: [string, string, string]; cy?: number }> = ({ id, c, cy = 0.55 }) => (
  <g><defs><radialGradient id={id} cx=".5" cy={cy} r=".75"><stop offset="0" stopColor={c[0]} /><stop offset=".55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient></defs><rect x={-400} y={-400} width={1880} height={2720} fill={`url(#${id})`} /></g>
);
const Mesa: React.FC<{ modo: 'sol' | 'neve' | 'tarde'; t: number; cor: [string, string, string]; parede: string }> = ({ modo, t, cor, parede }) => (
  <g><rect x={-400} y={-400} width={1880} height={2720} fill={parede} /><Janela modo={modo} t={t} /><Cortina lado={1} t={t} cor={cor} /><Cortina lado={-1} t={t + 2} cor={cor} />
    <rect x={-300} y={1244} width={1680} height={90} fill="url(#caixilho)" stroke="#A78A66" strokeWidth={3} /><Tampo y={1326} /></g>
);
const DAMASCO: [string, string, string] = ['#F6B184', '#EC9A6C', '#B8623F'], AMEIXA: [string, string, string] = ['#7C3F7D', '#68316B', '#3E1845'];

/* 0. o hook: o molho denso à luz da janela; a câmara abre e seis C saltam */
const Hook: C = ({ t, w }) => {
  const ca = w("from") + 0.75;
  return (
    <Cam de={[540, 1130, 1.95]} a={[540, 1010, 1.06]} k={pr(t, 0.7, 2.3)} t={t}>
      <Mesa modo="sol" t={t} cor={DAMASCO} parede="#D9805A" />
      <Raios t={t} />
      <g transform="translate(540 1330)"><Tabuleiro w={700} h={170}><Campo x0={-315} x1={315} y={34} h={330} s={1.12} t={t} n={14} filas={5} /></Tabuleiro></g>
      {Array.from({ length: 6 }, (_, i) => { const a = (-160 + i * 28) * Math.PI / 180, k = mo(t, ca - 0.75 + i * 0.13, 0.5); return <OrbeC key={i} x={540 + Math.cos(a) * 400 * cl(k)} y={1090 + Math.sin(a) * 400 * cl(k)} k={k} r={50} t={t} />; })}
      <Po t={t} />
    </Cam>
  );
};

/* 1. a couve adulta encolhe até ao bebé, com uma régua */
const Bebe: C = ({ t, w }) => {
  const b = w('baby') - 0.25, k = pr(t, b, 0.8), r = mo(t, w('few') - 0.1, 0.5);
  return (
    <Cam de={[540, 1010, 1.12]} a={[540, 1010, 1.0]} k={pr(t, w("it's"), 5)} t={t}>
      <Fundo id="f1" c={['#F7C98B', '#E28F62', '#8E3F4C']} />
      <circle cx={540} cy={1010} r={450} fill="#FFE7B0" opacity={0.35} /><circle cx={540} cy={1010} r={360} fill="#FFF1CC" opacity={0.4} />
      <Tampo y={1330} />
      <g transform={`translate(${lerp(540, 270, k)} ${lerp(1080, 1235, k)})`}><Couve s={lerp(1.35, 0.52, k) * (1 + 0.012 * Math.sin(t * 2))} /></g>
      {k > 0.2 && <g><ellipse cx={690} cy={1344} rx={170} ry={26} fill="url(#sombra)" />
        <path d="M560 1346 Q690 1270 830 1346 Z" fill="url(#terra)" stroke="#1D0E0B" strokeWidth={4} />
        <Rebento t={t} x={690} y={1318} h={380 * mo(t, b + 0.3, 0.9)} s={1.75} inc={0.04} tom={0} abre={pr(t, b + 0.5, 0.7)} /></g>}
      <g transform={`translate(${900 + (1 - r) * 300} 1345)`} opacity={cl(r)}>
        <rect x={-34} y={-440} width={74} height={440} rx={8} fill="#FFD25E" stroke="#A8660F" strokeWidth={4} />
        {Array.from({ length: 17 }, (_, i) => <path key={i} d={`M-34 ${-20 - i * 25} h${i % 4 ? 18 : 36}`} stroke="#6B3A08" strokeWidth={4} />)}
        {[1, 2, 3, 4].map((n) => <text key={n} x={20} y={-10 - n * 100} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={27} fill="#6B3A08">{n * 2}</text>)}
      </g>
    </Cam>
  );
};

/* 2. a balança: o mesmo peso dos dois lados; 1 C contra 6 C */
const Balanca: C = ({ t, w }) => {
  const g0 = w('gram'), a = Math.sin((t - g0) * 3) * 7 * Math.exp(-(t - g0) * 0.9), six = w('six');
  const prato = (x: number, f: React.ReactNode) => { const y = Math.sin((a * Math.PI) / 180) * x; return (
    <g transform={`translate(${540 + x} ${960 + y})`}><path d="M0 0 L-150 330 M0 0 L150 330" stroke="#FFE19A" strokeWidth={5} />{f}
      <path d="M-190 330 H190 Q150 410 0 410 Q-150 410 -190 330 Z" fill="url(#vidrado)" stroke="#7A3E0C" strokeWidth={4} /><path d="M-160 344 Q-130 384 -40 394" stroke="#FFF1C2" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} /></g>); };
  return (
    <Cam de={[540, 1080, 1.16]} a={[540, 1010, 0.98]} k={pr(t, g0, 3)} t={t}>
      <Fundo id="f2" c={['#4FB3A6', '#1F7C7F', '#0B3A4A']} />
      <circle cx={540} cy={1020} r={520} fill="url(#luz)" opacity={0.35} />
      <Tampo y={1520} escuro />
      <ellipse cx={540} cy={1534} rx={280} ry={36} fill="url(#sombra)" />
      <path d="M520 930 L508 1480 H572 L560 930 Z" fill="url(#vidrado)" stroke="#7A3E0C" strokeWidth={4} /><path d="M370 1530 Q390 1470 540 1466 Q690 1470 710 1530 Z" fill="url(#vidrado)" stroke="#7A3E0C" strokeWidth={4} />
      {prato(-290, <g transform="translate(0 226)"><Couve s={0.48} /></g>)}
      {prato(290, <g><Campo x0={-120} x1={120} y={352} prof={26} filas={4} n={8} h={165} s={0.7} t={t} leque={0.3} semente={5} /></g>)}
      <g transform={`translate(540 960) rotate(${a})`}><rect x={-320} y={-15} width={640} height={30} rx={15} fill="url(#vidradoB)" stroke="#7A3E0C" strokeWidth={4} /><circle r={36} fill="url(#vidradoB)" stroke="#7A3E0C" strokeWidth={4} /></g>
      <OrbeC x={250} y={800} k={mo(t, w('hold'), 0.45)} r={54} t={t} />
      {Array.from({ length: 6 }, (_, i) => <OrbeC key={i} x={740 + (i % 2) * 124} y={850 - Math.floor(i / 2) * 122} k={mo(t, six - 0.1 + i * 0.13, 0.45)} r={54} t={t} />)}
      <Etiqueta x={250} y={1440} k={mo(t, w('grown') - 0.1)} tam={40}>Grown cabbage</Etiqueta>
      <Etiqueta x={830} y={1440} k={mo(t, w('tiny') - 0.1)} tam={40} cor="#1F6B45">Tiny leaves</Etiqueta>
    </Cam>
  );
};

/* 3. debaixo da terra: a semente acorda, enraíza, sobe, e os C aparecem */
const Semente: C = ({ t, w }) => {
  const ac = w('wakes') - 1.9, k = pr(t, ac, 1.2), sobe = pr(t, ac + 0.7, 2.2), r = rng(3);
  const pedras = Array.from({ length: 46 }, () => [r() * 1300 - 110, 1090 + r() * 900, 8 + r() * 30, r()]);
  const raiz = 400 * k, H = 520 * sobe, sy = 1330;
  return (
    <Cam de={[540, 1290, 1.9]} a={[540, 1040, 0.98]} k={pr(t, ac - 0.4, 2.2)} t={t}>
      <Fundo id="f3" c={['#FFE3A0', '#F4A877', '#A6526A']} cy={0.45} />
      <circle cx={800} cy={760} r={420} fill="url(#luz)" />
      <path d="M-300 1080 Q0 1040 300 1072 T900 1060 T1500 1080 V2400 H-300 Z" fill="url(#terra)" stroke="#8A553B" strokeWidth={10} />
      {pedras.map(([x, y, s, c], i) => <ellipse key={i} cx={x} cy={y + 40} rx={s * 1.3} ry={s * 0.8} fill={c > 0.7 ? '#9C7257' : c > 0.4 ? '#1C0D0A' : '#6A4233'} opacity={0.75} transform={`rotate(${c * 60} ${x} ${y})`} />)}
      <circle cx={540} cy={sy} r={330} fill="url(#halo)" opacity={0.25 + 0.55 * k} />
      <g fill="none" strokeLinecap="round">
        {[[0, 1], [-1, 0.6], [1, 0.72], [-1.6, 0.42], [1.7, 0.36]].map(([q, L], i) => { const d = `M540 ${sy + 40} C${540 + q * 20 * k} ${sy + 40 + raiz * L * 0.4} ${540 + q * 120 * k} ${sy + 40 + raiz * L * 0.5} ${540 + (q * 110 + 14) * k} ${sy + 40 + raiz * L}`; return k > 0.05 && <g key={i}><path d={d} stroke="#8C6B52" strokeWidth={i ? 12 : 19} /><path d={d} stroke="#FFF1DC" strokeWidth={i ? 7 : 12} /></g>; })}
      </g>
      <Rebento t={t} x={540} y={sy - 30} h={H} s={2.0} tom={0} abre={pr(t, ac + 1.9, 1)} />
      <g transform={`translate(540 ${sy}) scale(${1 + 0.02 * Math.sin(t * 5) * (k > 0 && k < 1 ? 4 : 1)})`}>
        <g transform={`translate(${-k * 26} 0) rotate(${-k * 26})`}><path d="M6 -66 C-46 -70 -76 -36 -74 6 C-72 46 -40 70 6 66 Z" fill="#7A4630" stroke="#2C140D" strokeWidth={5} /><path d="M-50 -16 C-46 -36 -30 -48 -14 -50" stroke="#D59A74" strokeWidth={9} strokeLinecap="round" fill="none" /></g>
        <g transform={`translate(${k * 26} 0) rotate(${k * 26})`}><path d="M-6 -66 C46 -70 76 -36 74 6 C72 46 40 70 -6 66 Z" fill="#5F3323" stroke="#2C140D" strokeWidth={5} /></g>
      </g>
      {/* vazia: um C só em tracejado */}
      <g transform="translate(715 1200)" opacity={cl((t - w('almost') + 0.2) * 5) * cl((ac + 0.5 - t) * 3)}><circle r={62} fill="#0008" stroke="#FFD98A" strokeWidth={6} strokeDasharray="16 12" /><text textAnchor="middle" y={24} fontFamily="Jakarta" fontWeight={800} fontSize={68} fill="#FFD98A" opacity={0.6}>C</text></g>
      {[[-250, 880], [-160, 700], [160, 690], [255, 870], [-300, 1010 - 290], [310, 720]].map(([x, y], i) => <OrbeC key={i} x={540 + x} y={y} k={mo(t, ac + 2.1 + i * 0.16, 0.5)} r={50} t={t} />)}
      <Po t={t} />
    </Cam>
  );
};

/* 4. a pessoa come; três medalhões: colagénio, defesas, ferro */
const Corpo: C = ({ t, w }) => {
  const m = (x: number, y: number, p: string, rot: string, cor: string, f: React.ReactNode) => { const k = mo(t, w(p) - 0.15, 0.55); return k > 0 && (
    <g transform={`translate(${x} ${y + Math.sin(t * 1.8 + x) * 7}) scale(${k})`}><circle r={150} fill="url(#halo)" opacity={0.8} /><circle r={116} fill="#FFF7E6" /><circle r={102} fill={cor} />{f}<Etiqueta x={0} y={138} k={1} tam={36}>{rot}</Etiqueta></g>); };
  const come = Math.sin(t * 7) * 0.5 + 0.5;
  return (
    <Cam de={[540, 1100, 1.25]} a={[540, 1010, 1]} k={pr(t, w('your'), 2.4)} t={t}>
      <Fundo id="f4" c={['#F9A58B', '#DD5F73', '#6A1F55']} />
      {[560, 430].map((r, i) => <circle key={r} cx={540} cy={1130} r={r + Math.sin(t * 1.5 + i) * 10} fill="#FFD9A8" opacity={0.17} />)}
      <g transform="translate(540 1180)">
        {/* cabelo por trás */}
        {[[-190, -160, 110], [-215, -20, 105], [-175, 110, 95], [190, -160, 110], [215, -20, 105], [175, 110, 95], [-100, -260, 115], [100, -260, 115], [0, -295, 120]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + Math.sin(t * 1.4 + i) * 3} r={r} fill={i % 2 ? '#3A1C2C' : '#2B1322'} stroke="#1B0A16" strokeWidth={4} />)}
        <path d="M-420 760 C-410 420 -260 300 -80 280 H80 C260 300 410 420 420 760 Z" fill="#F2B33D" stroke="#8F4C10" strokeWidth={5} />
        <path d="M-300 420 Q-320 560 -310 760 M300 420 Q320 560 310 760" stroke="#C97717" strokeWidth={7} fill="none" />
        <path d="M-78 160 V286 Q0 350 78 286 V160 Z" fill="#9A5834" /><path d="M-104 286 Q0 390 104 286" fill="none" stroke="#C97717" strokeWidth={26} strokeLinecap="round" />
        <path d="M-160 -80 C-164 -200 -90 -236 0 -236 C90 -236 164 -200 160 -80 C160 70 96 200 0 206 C-96 200 -160 70 -160 -80 Z" fill="url(#pele)" stroke="#6E3A22" strokeWidth={5} />
        <path d="M-162 -90 C-150 -190 -40 -170 40 -214 C80 -176 140 -170 162 -90 C190 -230 90 -286 0 -286 C-90 -286 -190 -230 -162 -90 Z" fill="#2B1322" />
        <path d="M-104 -20 Q-70 -56 -36 -20 M36 -20 Q70 -56 104 -20" fill="none" stroke="#2B1322" strokeWidth={10} strokeLinecap="round" />
        <path d="M-108 -84 Q-70 -108 -34 -88 M34 -88 Q70 -108 108 -84" fill="none" stroke="#2B1322" strokeWidth={9} strokeLinecap="round" />
        <circle cx={-98} cy={50} r={36} fill="#EE7C5E" opacity={0.45} /><circle cx={98} cy={50} r={36} fill="#EE7C5E" opacity={0.45} />
        <path d="M0 -10 Q22 40 -8 48" fill="none" stroke="#7A4128" strokeWidth={8} strokeLinecap="round" />
        <path d={`M-52 96 Q0 ${128 + come * 22} 52 96 Q0 ${112 - come * 6} -52 96 Z`} fill="#8C2F3D" stroke="#6E2430" strokeWidth={5} strokeLinejoin="round" />
        <circle cx={-164} cy={30} r={15} fill="#FFC94D" stroke="#A8660F" strokeWidth={4} /><circle cx={164} cy={30} r={15} fill="#FFC94D" stroke="#A8660F" strokeWidth={4} />
        {/* o C desce até ao peito */}
        {[0, 1, 2].map((i) => { const q = ((t * 0.5 + i / 3) % 1); return <g key={i} opacity={Math.sin(q * Math.PI)}><OrbeC x={0} y={150 + q * 330} k={0.8} r={34} /></g>; })}
        <g transform="translate(0 470)"><Campo x0={-140} x1={140} y={60} prof={30} filas={3} n={8} h={150} s={0.72} t={t} leque={0.5} semente={11} /><path d="M-230 50 H230 Q190 220 0 224 Q-190 220 -230 50 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={5} /><path d="M-190 78 Q-164 160 -90 186" stroke="#D3F4EE" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.6} />{[-90, 0, 90].map((x) => <circle key={x} cx={x} cy={128 - Math.abs(x) * 0.08} r={13} fill="#FFF3D6" />)}</g>
      </g>
      {m(200, 800, 'collagen', 'Collagen', '#F6B79E', <g fill="none" strokeLinecap="round">{[-34, 0, 34].map((y) => <g key={y}><path d={`M-66 ${y} q16 -26 33 0 t33 0 t33 0 t33 0`} stroke="#fff" strokeWidth={13} /><path d={`M-66 ${y} q16 26 33 0 t33 0 t33 0 t33 0`} stroke="#D9576B" strokeWidth={9} /></g>)}</g>)}
      {m(540, 670, 'defences', 'Defences', '#8AD0C3', <g><path d="M0 -68 L56 -46 V4 C56 40 28 60 0 72 C-28 60 -56 40 -56 4 V-46 Z" fill="#1F7C7F" stroke="#fff" strokeWidth={9} strokeLinejoin="round" /><path d="M-24 0 L-6 20 L28 -18" fill="none" stroke="#FFD25E" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>)}
      {m(880, 800, 'iron', 'Iron', '#F3C7CF', <g><path d="M0 -76 C38 -26 56 0 56 24 C56 56 30 76 0 76 C-30 76 -56 56 -56 24 C-56 0 -38 -26 0 -76 Z" fill="#D0344B" stroke="#7E1730" strokeWidth={5} /><text textAnchor="middle" y={42} fontFamily="Jakarta" fontWeight={800} fontSize={52} fill="#fff">Fe</text><path d="M-34 14 Q-32 -4 -20 -20" stroke="#FFC4CC" strokeWidth={9} strokeLinecap="round" fill="none" /></g>)}
    </Cam>
  );
};

/* 5. a taça de legumes continua; os rebentos são o bónus */
const Bonus: C = ({ t, w }) => {
  const h = w('handful') - 0.5, sel = mo(t, w('bonus') - 0.1, 0.5);
  const brocolo = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-26 0 L-34 110 H34 L26 0 Z" fill="#A8C978" stroke="#33602F" strokeWidth={5} />{[[-62, -10, 46], [62, -10, 46], [-34, -56, 50], [34, -56, 50], [0, -20, 56]].map(([a, b, r], i) => <g key={i}><circle cx={a} cy={b} r={r} fill={i % 2 ? '#3F8A46' : '#55A353'} stroke="#23522F" strokeWidth={5} />{[0, 1, 2, 3].map((q) => <circle key={q} cx={a - 16 + q * 11} cy={b - 18 + (q % 2) * 15} r={6} fill="#9AD380" opacity={0.7} />)}</g>)}</g>;
  return (
    <Cam de={[540, 1130, 1.3]} a={[540, 1010, 1.0]} k={pr(t, w('they'), 2.6)} t={t}>
      <Fundo id="f5" c={['#CFE2A6', '#7FB08A', '#2C5E5C']} />
      {Array.from({ length: 5 }, (_, i) => <g key={i} opacity={0.3}><rect x={-200 + i * 330} y={-200} width={14} height={1600} fill="#2C5E5C" /></g>)}
      <Tampo y={1370} />
      <ellipse cx={540} cy={1500} rx={500} ry={60} fill="url(#sombra)" />
      <g>
        <path d="M250 760 C330 800 420 960 440 1130 L340 1150 C270 1040 220 880 250 760 Z" fill="#F08A2E" stroke="#8F3F0A" strokeWidth={5} /><path d="M262 850 q30 14 56 2 M292 940 q34 12 62 -4 M322 1030 q34 10 60 -6" stroke="#B9540F" strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M250 762 C200 700 190 640 214 600 M250 762 C246 690 262 640 300 604 M250 762 C220 730 160 716 130 726" stroke="#4F9A56" strokeWidth={16} strokeLinecap="round" fill="none" />
        {brocolo(480, 950, 1.35)}
        <path d="M760 1130 C640 1100 640 860 720 840 C780 820 900 830 930 880 C980 980 900 1130 760 1130 Z" fill="#F4C22F" stroke="#96600A" strokeWidth={5} /><path d="M780 850 C740 930 740 1040 770 1120" stroke="#C98B12" strokeWidth={7} fill="none" /><path d="M790 842 C790 800 800 776 836 760" stroke="#3B8250" strokeWidth={24} strokeLinecap="round" fill="none" /><path d="M690 900 Q670 960 684 1020" stroke="#FFF1B0" strokeWidth={15} strokeLinecap="round" fill="none" />
        {[[330, 1130, 92], [660, 1120, 98]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill="#DB3F3C" stroke="#7E1420" strokeWidth={5} /><path d={`M${x - 58} ${y - 30} q14 -34 44 -40`} stroke="#FFB3A6" strokeWidth={14} strokeLinecap="round" fill="none" /><path d={`M${x} ${y - 88} l-34 -8 M${x} ${y - 88} l34 -10 M${x} ${y - 88} l-10 28 M${x} ${y - 88} l16 26`} stroke="#3B8250" strokeWidth={12} strokeLinecap="round" /></g>)}
      </g>
      {Array.from({ length: 22 }, (_, i) => { const q = pr(t, h + i * 0.05, 0.55), x = 300 + ((i * 97) % 480), y = 1080 - ((i * 53) % 210); return q > 0 && <g key={i} transform={`translate(${x} ${lerp(y - 900, y, q)}) rotate(${(i * 47) % 90 - 45 + (1 - q) * 200})`}><Rebento t={0} x={0} y={40} h={92} s={0.72} tom={i % 3} det={false} /></g>; })}
      <path d="M90 1120 Q540 1230 990 1120 C980 1370 800 1490 540 1490 C280 1490 100 1370 90 1120 Z" fill="url(#branco)" stroke="#8D7358" strokeWidth={5} />
      <path d="M90 1120 Q540 1230 990 1120 L984 1160 Q540 1272 96 1160 Z" fill="#3D8FA0" stroke="#1C565F" strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => { const q = (i - 3.5) / 4; return <path key={i} d="M0 26 C-20 8 -16 -14 0 -26 C16 -14 20 8 0 26 Z" fill="#E2578F" transform={`translate(${540 + q * 390} ${1330 - q * q * 50}) rotate(${-q * 14})`} />; })}
      <path d="M150 1210 Q190 1360 330 1430" stroke="#fff" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.7} />
      <Selo x={440} y={670} k={mo(t, w('vegetables') + 0.1)} tipo="sim" />
      <g transform={`translate(800 720) rotate(${-9 + (1 - cl(sel)) * 60}) scale(${sel})`}><path d={Array.from({ length: 28 }, (_, i) => { const a = (i / 28) * 6.283, r = i % 2 ? 152 : 178; return `${i ? 'L' : 'M'}${Math.cos(a) * r} ${Math.sin(a) * r}`; }).join(' ') + ' Z'} fill="#E2578F" stroke="#fff" strokeWidth={10} strokeLinejoin="round" /><text textAnchor="middle" y={22} fontFamily="Jakarta" fontWeight={800} fontSize={70} fill="#fff">bonus</text></g>
    </Cam>
  );
};

/* 6. o inverno lá fora, o verde cá dentro */
const Inverno: C = ({ t, w }) => (
  <Cam de={[540, 880, 1.0]} a={[540, 1130, 1.35]} k={pr(t, w('now'), 3.2)} t={t}>
    <Mesa modo="neve" t={t} cor={AMEIXA} parede="#43264F" />
    <circle cx={540} cy={1180} r={560} fill="url(#halo)" opacity={0.4} />
    <g transform="translate(540 1330)"><Tabuleiro w={600} h={150}><Campo x0={-265} x1={265} y={30} h={300} s={1.02} t={t} n={12} filas={5} semente={21} cresce={pr(t, w("here's") - 0.3, 2.2)} /></Tabuleiro></g>
    <g transform="translate(170 1500)"><ellipse cy={6} rx={110} ry={20} fill="url(#sombra)" /><rect x={-58} y={-130} width={116} height={132} rx={16} fill="#F7E3B8" stroke="#9A7440" strokeWidth={4} /><path d={`M0 -130 V-158`} stroke="#3A1C2C" strokeWidth={6} /><path d={`M0 ${-236 + Math.sin(t * 9) * 6} C26 -196 22 -160 0 -156 C-22 -160 -26 -196 0 ${-236 + Math.sin(t * 9) * 6} Z`} fill="#FFB02E" /><circle cy={-190} r={120} fill="url(#halo)" opacity={0.7 + 0.1 * Math.sin(t * 11)} /></g>
  </Cam>
);

/* azulejo da bancada */
const Azulejo: React.FC<{ a: string; b: string; junta: string }> = ({ a, b, junta }) => (
  <g><rect x={-400} y={-400} width={1880} height={2720} fill={junta} />{Array.from({ length: 10 * 11 }, (_, i) => { const c = i % 10, l = Math.floor(i / 10); return <rect key={i} x={-270 + c * 162} y={-120 + l * 162} width={154} height={154} rx={9} fill={(c + l) % 2 ? a : b} />; })}<rect x={-400} y={-400} width={1880} height={2720} fill="url(#luz)" opacity={0.3} /></g>
);

/* 7. o tabuleiro: furos, terra, sementes juntas */
const Semear: C = ({ t, w }) => {
  const terra = pr(t, w('potting') - 0.3, 0.8), s0 = w('scatter') - 0.35, m = pr(t, s0 - 0.35, 0.6), mx = 540 + Math.sin((t - s0) * 3.1) * 190;
  return (
    <Cam de={[540, 1230, 1.0]} a={[540, 1190, 1.32]} k={pr(t, w('scatter') - 0.4, 1.6)} t={t}>
      <Azulejo a="#F3A98F" b="#EE9A82" junta="#C9705E" /><Tampo y={1400} />
      <g transform={`translate(540 ${1330 - 500 * (1 - mo(t, w('take') - 0.3, 0.6))})`}>
        <Tabuleiro w={760} h={170} terra={terra} prato={false} furos={t - w('holes') + 0.25}>
          {Array.from({ length: 90 }, (_, i) => { const q = (i * 0.618) % 1, r = Math.sqrt((i * 0.377) % 1), x = Math.cos(q * 6.283) * r * 320, y = 4 + Math.sin(q * 6.283) * r * 24, a = s0 + 0.15 + ((i * 0.29) % 1) * 1.6, k = cl((t - a) / 0.32); return k > 0 && <ellipse key={i} cx={x} cy={lerp(y - 230, y, k * k)} rx={9} ry={7} fill="#A8573A" stroke="#4A1D12" strokeWidth={2.5} />; })}
        </Tabuleiro>
      </g>
      {/* a terra a cair */}
      {terra > 0 && terra < 1 && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={540 + ((i * 71) % 520) - 260} cy={760 + ((i * 97 + t * 1500) % 560)} r={7 + (i % 4) * 4} fill={i % 2 ? '#4A2A1E' : '#6E4432'} />)}
      {m > 0 && <g transform={`translate(${lerp(1150, mx, m)} ${lerp(500, 1085, m)}) rotate(${Math.sin(t * 13) * 2.5})`}><MaoPinca /></g>}
      <Etiqueta x={540} y={1600} k={mo(t, w('close') - 0.05)} tam={46}>Close together</Etiqueta>
    </Cam>
  );
};

/* 8. luz, água por baixo; e porque não por cima */
const Regar: C = ({ t, w }) => {
  const ag = w('water') - 0.2, wet = w('wet') - 0.3, z = pr(t, wet, 0.4), j = pr(t, ag - 0.3, 0.6), bol = pr(t, w('go') - 0.1, 0.9);
  return (
    <g>
      <Cam de={[540, 1010, 1.05]} a={[600, 1260, 1.3]} k={pr(t, ag - 0.3, 1.1)} t={t}>
        <Mesa modo="sol" t={t} cor={DAMASCO} parede="#D9805A" /><Raios t={t} k={mo(t, w('bright') - 0.2, 0.8)} />
        <g transform="translate(500 1340)"><Tabuleiro w={620} h={150} agua={pr(t, ag + 0.1, 0.9)}><Campo x0={-275} x1={275} y={32} h={190} s={0.86} t={t} n={13} filas={4} semente={31} /></Tabuleiro>
          {[-190, -64, 64, 190].map((x, i) => { const q = ((t * 0.9 + i * 0.25) % 1), on = cl((t - w('below') + 0.3) * 4); return <g key={x} transform={`translate(${x} ${134 - q * 100})`} opacity={on * Math.sin(q * Math.PI)}><path d="M0 -28 L26 4 H10 V30 H-10 V4 H-26 Z" fill="#7FDDF0" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /></g>; })}
        </g>
        <g transform={`translate(${lerp(1300, 880, j)} ${lerp(1100, 1290, j)}) rotate(${-j * 24})`}><Jarro /></g>
        {t > ag + 0.1 && t < w('below') + 0.6 && <path d="M880 1292 C860 1330 852 1390 850 1476" stroke="#9BE4F2" strokeWidth={17} fill="none" strokeLinecap="round" />}
      </Cam>
      {z > 0 && <g opacity={z}><Cam de={[540, 1010, 1.2]} a={[540, 1010, 1.0]} k={pr(t, wet, 2)} t={t}>
        <Fundo id="f8" c={['#86B6A6', '#3F6E74', '#1A2F45']} />
        {[[180, 1500, 0.9], [900, 1480, 1], [330, 760, 0.6]].map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={190 * s} fill="#A5D3B0" opacity={0.13} />)}
        <path d="M530 1240 C520 1450 540 1700 520 2100" stroke="#5B1B52" strokeWidth={60} fill="none" /><path d="M530 1240 C520 1450 540 1700 520 2100" stroke="#A8408A" strokeWidth={44} fill="none" /><path d="M520 1240 C510 1450 526 1700 508 2100" stroke="#F0A6D2" strokeWidth={9} fill="none" opacity={0.7} />
        <g transform="translate(530 1240) scale(-1 1) rotate(-24) scale(5)"><Folhinha tom={1} /></g><g transform="translate(530 1240) rotate(-24) scale(5)"><Folhinha tom={0} /></g>
        {[[290, 1010, 1.5], [420, 1130, 1], [700, 1110, 1.2], [820, 960, 1.7], [630, 1010, 0.8], [180, 1090, 0.9]].map(([x, y, s], i) => { const k = mo(t, wet + 0.15 + i * 0.09, 0.4) * (1 - 0.4 * bol); return <g key={i} transform={`translate(${x} ${y}) scale(${s * k})`}><path d="M0 -40 C22 -12 32 4 32 18 C32 36 18 46 0 46 C-18 46 -32 36 -32 18 C-32 4 -22 -12 0 -40 Z" fill="url(#agua)" stroke="#E8FBFF" strokeWidth={4} /><path d="M-15 18 Q-14 4 -5 -8" stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" /></g>; })}
        {bol > 0 && [[360, 1060, 95], [760, 1020, 110], [250, 960, 62], [860, 1080, 60]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) scale(${cl(bol * 1.5 - i * 0.14)})`}>{Array.from({ length: 34 }, (_, q) => { const a = q * 2.4, d = Math.sqrt(q / 34) * r; return <g key={q}><path d={`M${Math.cos(a) * d * 0.85} ${Math.sin(a) * d * 0.6} l${Math.cos(a) * 16} ${Math.sin(a) * 12 - 20}`} stroke="#E9EEE6" strokeWidth={3} /><circle cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.7} r={13 + (q % 3) * 5} fill={['#DDE5DC', '#B9C7BF', '#8FA39D'][q % 3]} opacity={0.93} /></g>; })}</g>)}
        <Selo x={540} y={760} k={mo(t, w('mouldy') - 0.05) * 1.25} tipo="nao" />
      </Cam></g>}
    </g>
  );
};

/* 9. o tempo passa, corta-se rente à terra, passa-se por água */
const Cortar: C = ({ t, w }) => {
  const g0 = w('in'), cr = pr(t, g0 - 0.2, 1.35), cx = w('snip'), ap = pr(t, cx - 0.45, 0.45), f = cl((t - cx) / 1.35), sobe = pr(t, w('soil') + 0.05, 0.6), lava = w('rinse') - 0.25;
  const ang = 5 + 13 * Math.abs(Math.cos((t - cx) * 9)) * (f < 1 ? 1 : 0.4), sx = lerp(1250, lerp(900, 420, f), ap), dia = 0.5 + 0.5 * Math.cos((t - g0) * 9);
  return (
    <Cam de={[540, 1080, 1.02]} a={[540, 1120, 1.22]} k={pr(t, cx - 0.6, 1)} t={t}>
      <Azulejo a="#5DB0A6" b="#52A399" junta="#2F7C78" /><Tampo y={1440} />
      <rect x={-400} y={-400} width={1880} height={2720} fill="#160A3C" opacity={cr < 1 ? 0.42 * dia * (1 - cr * 0.6) : 0} />
      <g transform="translate(540 1370)">
        <Tabuleiro w={720} h={160}>
          {/* os tocos que ficam */}
          {f > 0 && <Campo x0={-320} x1={320} y={34} h={36} s={0} t={0} n={15} filas={4} semente={41} />}
          {f > 0 && Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${-310 + i * 18.8} ${14 + (i % 3) * 9} v-40`} stroke={i % 2 ? '#A8408A' : '#7E2B6B'} strokeWidth={9} strokeLinecap="round" />)}
          <g transform={`translate(0 ${-sobe * 210 - f * 14}) rotate(${sobe * -4})`}><Campo x0={-320} x1={320} y={f > 0 ? 6 : 34} h={330} s={1.1} t={t} n={14} filas={5} semente={41} cresce={0.12 + 0.88 * cr} leque={0.35 + sobe * 0.25} /></g>
        </Tabuleiro>
      </g>
      {ap > 0 && sobe < 1 && <g transform={`translate(${sx + 330 + sobe * 700} ${1376})`}><Tesoura a={ang} /></g>}
      {t > lava && <g>{Array.from({ length: 44 }, (_, i) => { const q = (Math.sin(i * 91.7) * 4373.3) % 1, y = (Math.abs(q) * 900 + t * 1500) % 900; return <path key={i} d={`M${220 + ((i * 397) % 640)} ${560 + y} v${34 + (i % 3) * 14}`} stroke="#C9F3FB" strokeWidth={8} strokeLinecap="round" opacity={0.85 * cl((t - lava) * 5)} />; })}</g>}
      <Etiqueta x={540} y={1650} k={mo(t, w('one') - 0.1) * cl((cx - 0.3 - t) * 6)} tam={52}>1 to 3 weeks</Etiqueta>
    </Cam>
  );
};

/* 10. cru por cima de tudo; e o tacho que estraga */
const Comer: C = ({ t, w }) => {
  const eg = w('eggs') - 0.25, so = w('soup') - 0.25, sa = w('sandwich') - 0.3, lo = w('long') - 0.3, z = pr(t, lo, 0.4);
  const cai = (x: number, y: number, a: number, n: number, sp: number, sem: number) => Array.from({ length: n }, (_, i) => { const q = pr(t, a + i * 0.045, 0.45), px = x + (((i * 61 + sem) % 100) / 100 - 0.5) * sp, py = y + (((i * 37 + sem) % 100) / 100 - 0.5) * sp * 0.22; return q > 0 && <g key={i} transform={`translate(${px} ${lerp(py - 700, py, q)}) rotate(${(i * 71) % 140 - 70})`}><Rebento t={0} x={0} y={34} h={84} s={0.66} tom={i % 3} det={false} /></g>; });
  const v = w('wastes') - 0.3;
  return (
    <g>
      <Cam de={[540, 1010, 1.18]} a={[540, 1030, 1.0]} k={pr(t, eg, 2)} t={t}>
        <Fundo id="f10" c={['#8E5AA0', '#5B2F73', '#2A1240']} /><rect x={-300} y={640} width={1700} height={1700} fill="#F2C987" /><g opacity={0.5}>{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-300 + i * 160} 640 v1700`} stroke="#E2A95E" strokeWidth={62} />)}</g><rect x={-300} y={640} width={1700} height={26} fill="#FFE8BC" />
        {/* ovo na torrada */}
        <g transform={`translate(540 ${880}) scale(${0.6 + 0.4 * mo(t, w('then') - 0.3)})`}><ellipse cy={60} rx={340} ry={120} fill="url(#sombra)" /><ellipse cy={22} rx={310} ry={118} fill="url(#branco)" stroke="#8D7358" strokeWidth={4} /><ellipse cy={14} rx={236} ry={82} fill="#EFE2CF" /><path d="M-190 -8 C-210 -70 -80 -84 0 -78 C80 -84 210 -70 190 -8 L180 32 Q0 76 -180 32 Z" fill="#C77E3D" stroke="#6E3A16" strokeWidth={5} /><path d="M-176 -14 C-186 -62 -76 -74 0 -68 C76 -74 186 -62 176 -14 Q0 40 -176 -14 Z" fill="#F0BF78" /><path d="M-140 -24 C-150 -66 -60 -72 -20 -60 C40 -84 150 -60 132 -22 C110 14 40 0 0 12 C-60 16 -130 8 -140 -24 Z" fill="#FFFDF4" stroke="#DCCFB8" strokeWidth={4} /><ellipse cx={4} cy={-32} rx={54} ry={27} fill="#FFB321" stroke="#DB7A0B" strokeWidth={4} /><path d="M-26 -42 q14 -10 30 -8" stroke="#FFF1B8" strokeWidth={8} strokeLinecap="round" fill="none" />{cai(0, -44, eg, 11, 250, 7)}</g>
        {/* sopa */}
        <g transform={`translate(${lerp(-300, 285, pr(t, so - 0.3, 0.5))} 1290)`}><ellipse cy={150} rx={280} ry={50} fill="url(#sombra)" /><path d="M-240 0 C-230 120 -120 170 0 170 C120 170 230 120 240 0 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={5} /><ellipse rx={240} ry={76} fill="#2E7F86" stroke="#123F47" strokeWidth={5} /><ellipse cy={6} rx={212} ry={60} fill="#EF8630" /><path d="M-130 0 Q-40 -40 60 -10 T160 6" stroke="#FFD9A0" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.85} />{cai(0, -14, so, 9, 230, 23)}{[-70, 20, 100].map((x, i) => <path key={x} d={`M${x} -80 q${20 * Math.sin(t * 2 + i)} -50 0 -100 t0 -90`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.3} />)}</g>
        {/* sanduíche */}
        <g transform={`translate(${lerp(1400, 775, pr(t, sa - 0.3, 0.5))} 1370) scale(.94)`}><ellipse cy={104} rx={270} ry={44} fill="url(#sombra)" /><path d="M-220 60 H220 Q230 100 190 104 H-190 Q-230 100 -220 60 Z" fill="#C77E3D" stroke="#6E3A16" strokeWidth={5} /><path d="M-232 46 q30 34 58 0 t58 0 t58 0 t58 0 t58 0 t58 0 t58 0 t58 0 V20 H-232 Z" fill="#7DBB5D" stroke="#33602F" strokeWidth={4} /><rect x={-216} y={4} width={432} height={26} rx={12} fill="#E24B3F" stroke="#7E1420" strokeWidth={4} /><path d="M-226 8 L226 8 L200 -14 H-200 Z" fill="#FFD25E" stroke="#A8660F" strokeWidth={4} />
          {Array.from({ length: 13 }, (_, i) => { const k = mo(t, sa + 0.1 + i * 0.03, 0.4); return <g key={i} transform={`translate(${-190 + i * 32} -4) rotate(${-38 + i * 6.3})`}><Rebento t={t} x={0} y={0} h={66 * cl(k)} s={0.72} tom={i % 3} det={false} abre={cl(k)} /></g>; })}
          <path d={`M-226 ${-52 - 200 * (1 - pr(t, sa + 0.35, 0.35))} C-226 ${-170 - 200 * (1 - pr(t, sa + 0.35, 0.35))} 226 ${-170 - 200 * (1 - pr(t, sa + 0.35, 0.35))} 226 ${-52 - 200 * (1 - pr(t, sa + 0.35, 0.35))} Z`} fill="#D9924D" stroke="#6E3A16" strokeWidth={5} opacity={pr(t, sa + 0.2, 0.2)} /></g>
      </Cam>
      {z > 0 && <g opacity={z}><Cam de={[540, 1080, 1.2]} a={[540, 1010, 1]} k={pr(t, lo, 2.4)} t={t}>
        <Fundo id="f11" c={['#C6586A', '#77264F', '#2B0D33']} /><Tampo y={1480} escuro />
        <ellipse cx={540} cy={1450} rx={460} ry={130} fill="url(#halo)" opacity={0.8} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 282 + i * 86, h = 118 + 20 * Math.sin(t * 13 + i * 2), b = Math.sin(t * 9 + i) * 10; return <g key={i}><path d={`M${x} 1500 C${x - 58} 1490 ${x - 34} ${1500 - h * 0.6} ${x + b} ${1500 - h} C${x + 34} ${1500 - h * 0.6} ${x + 58} 1490 ${x} 1500 Z`} fill="#F26B2C" /><path d={`M${x} 1500 C${x - 28} 1494 ${x - 16} ${1500 - h * 0.4} ${x + b * 0.5} ${1500 - h * 0.62} C${x + 16} ${1500 - h * 0.4} ${x + 28} 1494 ${x} 1500 Z`} fill="#FFD25E" /></g>; })}
        <rect x={190} y={1488} width={700} height={34} rx={17} fill="#241823" stroke="#0F0A10" strokeWidth={4} />
        <path d="M150 1130 H90 M930 1130 H990" stroke="#2A3A44" strokeWidth={40} strokeLinecap="round" />
        <path d="M170 1050 H910 V1330 Q910 1430 800 1430 H280 Q170 1430 170 1330 Z" fill="url(#metal)" stroke="#2A3A44" strokeWidth={6} /><path d="M216 1100 V1330" stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.75} />
        <ellipse cx={540} cy={1050} rx={370} ry={84} fill="#53646F" stroke="#2A3A44" strokeWidth={6} /><ellipse cx={540} cy={1060} rx={334} ry={66} fill="url(#agua)" />
        {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={260 + ((i * 131) % 560)} cy={1050 + ((i * 29) % 46)} r={(7 + (i % 3) * 5) * Math.abs(Math.sin(t * 4 + i))} fill="#fff" opacity={0.65} />)}
        <g opacity={lerp(1, 0.7, pr(t, v, 1.6))}>{Array.from({ length: 15 }, (_, i) => <Rebento key={i} t={t * 2} x={290 + i * 36} y={1080 + (i % 3) * 14} h={150 - 60 * pr(t, v, 1.6)} s={0.9} inc={(i - 7) * 0.05} tom={i % 3 ? 3 : 4} murcha={pr(t, v, 1.6)} fase={i} />)}</g>
        {Array.from({ length: 6 }, (_, i) => { const q = cl((t - v - i * 0.16) / 1.9); return <g key={i} opacity={1 - q}><OrbeC x={320 + i * 88 + Math.sin(t * 3 + i) * 24} y={940 - q * 420} k={0.9 - 0.4 * q} r={50} /></g>; })}
        {Array.from({ length: 5 }, (_, i) => { const q = (t * 0.35 + i / 5) % 1; return <path key={i} d={`M${330 + i * 105} ${980 - q * 330} q${46 * Math.sin(t + i)} -60 0 -120 t0 -120`} stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.28 * Math.sin(q * Math.PI)} />; })}
        <Selo x={540} y={1250} k={mo(t, w('c') - 0.1) * 1.35} tipo="nao" />
      </Cam></g>}
    </g>
  );
};

/* 11. o resumo em três painéis */
const Resumo: C = ({ t, w }) => {
  const P = ({ i, em, cor, txt, children }: { i: number; em: number; cor: string; txt: string; children: React.ReactNode }) => { const k = mo(t, em - 0.25, 0.5), y = 540 + i * 345; return (
    <g transform={`translate(${(1 - cl(k, 0, 1.1)) * (i % 2 ? -1100 : 1100)} 0)`}><defs><clipPath id={`p${i}`}><rect x={70} y={y} width={940} height={318} rx={44} /></clipPath></defs>
      <g clipPath={`url(#p${i})`}><rect x={70} y={y} width={940} height={318} fill={cor} /><circle cx={330} cy={y + 150} r={330} fill="url(#luz)" opacity={0.45} /><g transform={`translate(330 ${y + 200})`}>{children}</g></g>
      <rect x={70} y={y} width={940} height={318} rx={44} fill="none" stroke="#FFF3D6" strokeWidth={8} />
      <circle cx={130} cy={y + 60} r={42} fill="#FFC94D" /><text x={130} y={y + 77} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={48} fill="#3A1430">{i + 1}</text>
      {txt.split('|').map((l, q, a) => <text key={q} x={625} y={y + 178 + (q - (a.length - 1) / 2) * 66} fontFamily="Jakarta" fontWeight={800} fontSize={58} letterSpacing={-1} fill="#fff">{l}</text>)}
    </g>); };
  return (
    <Cam de={[540, 1010, 1.0]} a={[540, 1010, 1.03]} k={pr(t, w('sow'), 3.5)} t={t}>
      <Fundo id="f12" c={['#8E4A92', '#54246A', '#230E38']} /><Po t={t} />
      <P i={0} em={w('sow')} cor="#D96C55" txt="Sow them|close"><g transform="scale(.62)"><Tabuleiro w={620} h={150} prato={false}>{Array.from({ length: 60 }, (_, i) => { const q = (i * 0.618) % 1, r = Math.sqrt((i * 0.377) % 1); return <ellipse key={i} cx={Math.cos(q * 6.283) * r * 260} cy={4 + Math.sin(q * 6.283) * r * 24} rx={10} ry={8} fill="#C77A52" stroke="#4A1D12" strokeWidth={2.5} />; })}</Tabuleiro></g></P>
      <P i={1} em={w('water')} cor="#2A8C93" txt="Water from|below"><g transform="translate(0 6) scale(.6)"><Tabuleiro w={560} h={150} agua={1}><Campo x0={-240} x1={240} y={30} h={170} s={0.85} t={t} n={11} filas={4} semente={31} /></Tabuleiro>{[-150, 0, 150].map((x, i) => { const q = (t * 0.9 + i / 3) % 1; return <g key={x} transform={`translate(${x} ${134 - q * 90}) scale(1.4)`} opacity={Math.sin(q * Math.PI)}><path d="M0 -28 L26 4 H10 V30 H-10 V4 H-26 Z" fill="#7FDDF0" stroke="#fff" strokeWidth={5} strokeLinejoin="round" /></g>; })}</g></P>
      <P i={2} em={w('snip')} cor="#7FA845" txt="Snip and|eat raw"><g transform="translate(-20 90) scale(.62)"><g transform="translate(-40 40) rotate(-8)"><Campo x0={-150} x1={150} y={0} prof={26} filas={4} n={9} h={290} s={1.1} t={t} leque={0.7} semente={51} /></g><g transform="translate(200 -10) rotate(12)"><Tesoura a={8 + 9 * Math.abs(Math.sin(t * 5))} /></g></g></P>
    </Cam>
  );
};

/* 12. o fim: ao fim da tarde, a gata espreita, guarda e segue */
const Fim: C = ({ t, w }) => {
  const s = mo(t, w('save') - 0.1, 0.5), f = mo(t, w('follow') - 0.75, 0.5), toque = w('follow') + 0.25, seg = t > toque, ap = 1 - 0.1 * cl(1 - Math.abs(t - toque) * 7);
  return (
    <Cam de={[540, 1120, 1.4]} a={[540, 1010, 1.03]} k={pr(t, w('save') - 0.2, 2.8)} t={t}>
      <Mesa modo="tarde" t={t} cor={['#4C8C8A', '#3F7A7B', '#1F4A52']} parede="#5B3A6B" /><Raios t={t} k={0.6} />
      <g transform="translate(330 1340)"><Tabuleiro w={520} h={140}><Campo x0={-225} x1={225} y={30} h={290} s={1} t={t} n={11} filas={5} semente={61} /></Tabuleiro></g>
      <g transform={`translate(${lerp(1250, 830, pr(t, w('next') - 0.7, 1))} 1500) scale(1.02)`}><ellipse cy={6} rx={190} ry={28} fill="url(#sombra)" /><Gata t={t} olha={-0.9 + 0.9 * pr(t, w('and') - 0.2, 0.5)} /></g>
      <g transform={`translate(330 780) scale(${s})`}><circle r={150} fill="url(#halo)" /><path d="M-54 -78 H54 V82 L0 38 L-54 82 Z" fill="#FFC94D" stroke="#fff" strokeWidth={13} strokeLinejoin="round" /></g>
      <g transform={`translate(540 1640) scale(${f * ap})`}><rect x={-240} y={-68} width={480} height={136} rx={68} fill={seg ? '#2F9A5B' : '#E2578F'} stroke="#fff" strokeWidth={9} /><text textAnchor="middle" y={22} fontFamily="Jakarta" fontWeight={800} fontSize={62} fill="#fff">{seg ? 'Following' : 'Follow'}</text></g>
      <Po t={t} cor="#FFE0A8" />
    </Cam>
  );
};

export const CENAS_COUVE: C[] = [Hook, Bebe, Balanca, Semente, Corpo, Bonus, Inverno, Semear, Regar, Cortar, Comer, Resumo, Fim];
