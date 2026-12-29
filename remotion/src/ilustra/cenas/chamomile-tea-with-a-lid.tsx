// «Mind racing at bedtime? Put a lid on me!»: a camomila conta, na 1.ª pessoa.
import React from 'react';
import { Etiqueta, Gata, MaoPinca, Po, Raios, Selo, Tampo, cl, lerp, mo, pr, rng } from '../arte';
import { Cara, Pessoa, Vaso, boca } from '../plantas';
import { AMEIXA, Azulejo, Cam, Fundo, Guardar, Medalhao, Mesa, Painel, Seguir, type Cena } from '../palco';

const NOITE: [string, string, string] = ['#4B5FA8', '#3D4F93', '#1F2A5C'], VERDE: [string, string, string] = ['#7DB08A', '#699E79', '#33604A'];
const Tintas: React.FC = () => <defs>
  <radialGradient id="cmC" cx=".38" cy=".28" r=".85"><stop offset="0" stopColor="#FFEE9A" /><stop offset=".5" stopColor="#F8C22F" /><stop offset="1" stopColor="#D9860E" /></radialGradient>
  <linearGradient id="cmP" x1="0" x2="1" y1="0" y2=".2"><stop offset="0" stopColor="#D9DDF0" /><stop offset=".4" stopColor="#FFFFFF" /><stop offset="1" stopColor="#EDE6F2" /></linearGradient>
  <linearGradient id="cmB" x1="0" x2="1"><stop offset="0" stopColor="#B8432F" /><stop offset=".25" stopColor="#FF9A72" /><stop offset="1" stopColor="#A63A2C" /></linearGradient>
  <linearGradient id="cmT" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFDF6B" /><stop offset="1" stopColor="#D98A1C" /></linearGradient>
</defs>;
/* a cabeça da camomila: centro em 0,0; as pétalas chegam a ~250 */
const Flor: React.FC<{ t: number; s?: number; cara?: React.ReactNode }> = ({ t, s = 1, cara }) => (
  <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    {[0, 1].map((f) => Array.from({ length: 11 }, (_, i) => <g key={`${f}${i}`} transform={`rotate(${i * 32.73 + f * 16.4 + Math.sin(t * 1.5 + i + f) * 1.6}) scale(${f ? 1 : 1.06})`}><path d="M-22 -130 C-54 -170 -52 -236 -22 -250 Q-8 -240 0 -248 Q12 -240 24 -250 C52 -234 54 -170 22 -130 Z" fill={f ? 'url(#cmP)' : '#D3D6EA'} stroke="#7A7599" strokeWidth={5} /><path d="M-8 -146 Q-16 -190 -10 -226 M10 -146 Q18 -190 12 -224" stroke="#B9B6D2" strokeWidth={4} fill="none" /></g>))}
    <circle r={154} fill="url(#cmC)" stroke="#8E5607" strokeWidth={6} />
    {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={Math.cos(i * 0.1848) * 140} cy={Math.sin(i * 0.1848) * 140} r={7} fill={i % 2 ? '#FFE58A' : '#E39A17'} stroke="#A8690C" strokeWidth={2} />)}
    <path d="M-104 -66 Q-70 -112 -22 -122" stroke="#FFF9DA" strokeWidth={14} fill="none" opacity={0.85} />
    <g transform="translate(0 -4) scale(.9)">{cara}</g>
  </g>
);
/* a flor pequena, sem cara */
const Mini: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{Array.from({ length: 12 }, (_, j) => <ellipse key={j} cy={-40} rx={12} ry={27} fill={j % 2 ? '#fff' : '#E6E3F2'} stroke="#7A7599" strokeWidth={2.5} transform={`rotate(${j * 30})`} />)}<circle r={23} fill="url(#cmC)" stroke="#8E5607" strokeWidth={4} /></g>;
const Braco: React.FC<{ d: string; mao: [number, number] }> = ({ d, mao }) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#1F5B3F" strokeWidth={29} /><path d={d} stroke="#79B565" strokeWidth={18} /><circle cx={mao[0]} cy={mao[1]} r={26} fill="#9BD081" stroke="#1F5B3F" strokeWidth={5} /></g>;
/* a caneca: base em 0,0; boca em y=-360; o que vai lá dentro fica entre o fundo e a frente */
const Caneca: React.FC<{ s?: number; children?: React.ReactNode }> = ({ s = 1, children }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={290} ry={36} fill="url(#sombra)" /><path d="M224 -290 C370 -320 380 -80 200 -90" fill="none" stroke="#6E1F18" strokeWidth={54} /><path d="M224 -290 C370 -320 380 -80 200 -90" fill="none" stroke="#E8694A" strokeWidth={41} />
    <ellipse cy={-360} rx={240} ry={50} fill="#7E2A1E" stroke="#6E1F18" strokeWidth={6} /><ellipse cy={-346} rx={216} ry={36} fill="url(#cmT)" />{children}
    <path d="M-240 -360 C-240 -294 240 -294 240 -360 L214 -40 Q208 0 160 0 H-160 Q-208 0 -214 -40 Z" fill="url(#cmB)" stroke="#6E1F18" strokeWidth={6} /><path d="M-206 -280 L-186 -60" stroke="#FFD9C2" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
    {[-120, 0, 120].map((x, i) => <g key={x}>{Array.from({ length: 8 }, (_, j) => <ellipse key={j} cx={x} cy={-160 + (i === 1 ? 10 : 0) - 24} rx={8} ry={16} fill="#FFF3D6" transform={`rotate(${j * 45} ${x} ${-160 + (i === 1 ? 10 : 0)})`} />)}<circle cx={x} cy={-160 + (i === 1 ? 10 : 0)} r={11} fill="#FFC94D" /></g>)}</g>
);
const Tampa: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round"><circle cy={-128} r={34} fill="#FFC94D" stroke="#8A540A" strokeWidth={6} /><path d="M-250 0 C-230 -130 230 -130 250 0 Q0 60 -250 0 Z" fill="url(#cmB)" stroke="#6E1F18" strokeWidth={6} /><path d="M-190 -30 Q-140 -84 -50 -92" stroke="#FFD9C2" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.8} /><path d="M-262 0 Q0 66 262 0 Q262 24 250 28 Q0 88 -250 28 Q-262 24 -262 0 Z" fill="#FFB08A" stroke="#6E1F18" strokeWidth={5} /></g>;
const Vapor: React.FC<{ t: number; x: number; y: number; n?: number; o?: number }> = ({ t, x, y, n = 4, o = 0.45 }) => <g>{Array.from({ length: n }, (_, i) => { const q = (t * 0.35 + i / n) % 1; return <path key={i} d={`M${x + (i - (n - 1) / 2) * 84} ${y - q * 260} q${42 * Math.sin(t + i)} -55 0 -110 t0 -110`} stroke="#fff" strokeWidth={22} strokeLinecap="round" fill="none" opacity={o * Math.sin(q * Math.PI)} />; })}</g>;
/* o óleo perfumado: uma gota dourada com brilho */
const Oleo: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><circle r={74} fill="url(#halo)" opacity={0.8} /><path d="M0 -46 C26 -14 36 4 36 20 C36 40 20 52 0 52 C-20 52 -36 40 -36 20 C-36 4 -26 -14 0 -46 Z" fill="#FFC23D" stroke="#fff" strokeWidth={6} /><path d="M-16 20 Q-16 4 -5 -8" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" /></g>;
/* a apigenina: três anéis numa cápsula */
const Api: React.FC<{ x: number; y: number; k?: number; r?: number }> = ({ x, y, k = 1, r = 0 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}><ellipse rx={130} ry={90} fill="url(#halo)" opacity={0.7} /><rect x={-86} y={-42} width={172} height={84} rx={42} fill="#FFF3B8" stroke="#A8660F" strokeWidth={6} />{[-46, -11, 45].map((c) => <polygon key={c} points={Array.from({ length: 6 }, (_, i) => `${c + Math.sin(i * 1.0472) * 21},${Math.cos(i * 1.0472) * 21}`).join(' ')} fill="none" stroke="#2F7A4B" strokeWidth={6} strokeLinejoin="round" />)}<path d="M8 10 L26 -10" stroke="#2F7A4B" strokeWidth={6} /></g>;
const Estrelas: React.FC<{ t: number; n?: number; h?: number }> = ({ t, n = 40, h = 1100 }) => <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={(i * 211.7) % 1180 - 50} cy={460 + (i * 137.3) % h} r={2.5 + (i % 4) * 1.6} fill="#FFF6D8" opacity={0.3 + 0.6 * Math.abs(Math.sin(t * 0.9 + i))} />)}</g>;
const Lua: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 90 }) => <g transform={`translate(${x} ${y})`}><circle r={r * 2.4} fill="url(#luz)" opacity={0.45} /><circle r={r} fill="#FFF1C4" stroke="#D9B65E" strokeWidth={5} />{[[-30, -20, 18], [26, 22, 24], [22, -42, 11]].map(([a, b, c]) => <circle key={a} cx={(a * r) / 90} cy={(b * r) / 90} r={(c * r) / 90} fill="#EBD699" />)}</g>;
const RABISCO: [number, number][] = (() => { const r = rng(17); return Array.from({ length: 34 }, () => { const a = r() * 6.283, d = 40 + r() * 75; return [Math.cos(a) * d * 1.35, Math.sin(a) * d]; }); })();
/* um novelo de pensamentos (n = 0 nervoso … 1 calmo) */
const Novelo: React.FC<{ t: number; k: number; s?: number; cor?: string }> = ({ t, k, s = 1, cor = '#FF8A7A' }) => <g transform={`scale(${s * k}) rotate(${Math.sin(t * 7) * 9})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{[13, 7].map((w, j) => <path key={w} d={RABISCO.map(([x, y], i, a) => { const [u, v] = a[(i + 1) % a.length], m = Math.sin(t * 6 + i) * 7; return `${i ? '' : `M${x} ${y} `}Q${x + m} ${y - m} ${(x + u) / 2} ${(y + v) / 2}`; }).join(' ')} stroke={j ? cor : '#3A1430'} strokeWidth={w} opacity={j ? 1 : 0.5} />)}</g>;

const Hook: Cena = ({ b, t, w }) => {
  const l = w('lid') - 0.25, k = pr(t, l - 0.1, 0.45), pum = Math.sin((t - l - 0.35) * 26) * 9 * Math.exp(-(t - l - 0.35) * 6) * (t > l + 0.35 ? 1 : 0);
  return (
    <Cam de={[540, 1130, 1.7]} a={[540, 1010, 1.0]} k={pr(t, 0.35, 1.8)} t={t}>
      <Mesa modo="neve" t={t} cor={AMEIXA} parede="#2E2A5E" /><Tintas /><circle cx={540} cy={1100} r={620} fill="url(#halo)" opacity={0.4} />
      <g transform={`translate(540 1570)`}><Caneca s={1.12}><g transform={`translate(0 ${-470 + pum}) rotate(${Math.sin(t * 2.4) * 2.5}) scale(${1 + pum * 0.003} ${1 - pum * 0.004})`}><Flor t={t} s={0.98} cara={<Cara t={1} abre={boca(b, t)} humor="preocupada" olha={[Math.sin(t * 5) * 0.7 * (1 - k), k > 0.3 ? -0.9 : -0.4]} />} /></g></Caneca></g>
      {[[230, 800, 1.1], [540, 690, 0.95], [850, 800, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 5 + i) * 12})`}><Novelo t={t + i * 3} k={mo(t, 0.1 + i * 0.2, 0.4) * (i === 1 ? 1 - k : 1)} s={s} cor={['#FF8A7A', '#FFC94D', '#7FDDF0'][i]} /></g>)}
      {k > 0 && <g transform={`translate(${lerp(640, 556, k)} ${lerp(200, 842 + pum, k)}) rotate(${lerp(-30, 9, k) + pum * 0.4})`}><Tampa s={0.98} /></g>}
      <Po t={t} />
    </Cam>
  );
};

const Foge: Cena = ({ b, t, w }) => {
  const f = w('part') - 0.5;
  return (
    <Cam de={[540, 1250, 1.35]} a={[540, 1010, 0.98]} k={pr(t, f - 0.4, 2)} t={t}>
      <Azulejo a="#6E8FC4" b="#6284BB" junta="#3E5A8C" /><Tintas /><Tampo y={1480} /><circle cx={540} cy={900} r={520} fill="url(#luz)" opacity={0.35} />
      <g transform="translate(540 1590)"><Braco d={`M-250 -300 Q-370 -400 ${-340 + Math.sin(t * 8) * 16} -520`} mao={[-340 + Math.sin(t * 8) * 16, -526]} /><Caneca s={1.05}><g transform={`translate(0 -455) rotate(${Math.sin(t * 2) * 3})`}><Flor t={t} s={0.92} cara={<Cara t={t} abre={boca(b, t)} humor={t > f ? 'preocupada' : 'feliz'} olha={[0, t > f ? -1 : 0]} />} /></g></Caneca></g>
      <Vapor t={t} x={540} y={880} n={5} o={0.6} />
      {t > f && Array.from({ length: 9 }, (_, i) => { const q = ((t - f) * 0.42 - i * 0.11); const u = q - Math.floor(Math.max(0, q)); return q > 0 && <g key={i} opacity={Math.sin(Math.min(1, u) * Math.PI)}><Oleo x={540 + (((i * 4) % 9) - 4) * 92 + Math.sin(t * 2 + i) * 30} y={930 - u * 420} k={0.85 + (i % 3) * 0.15} /></g>; })}
    </Cam>
  );
};

/* a cabeça da pessoa; por cima, a onda dos pensamentos acalma */
const Cerebro: Cena = ({ t, w }) => {
  const a = w('apigenin') - 0.2, n = w('nudge') - 0.3, c = pr(t, n + 0.4, 1.6);
  const onda = (y: number, f: number) => Array.from({ length: 61 }, (_, i) => { const x = -300 + i * 10, env = Math.cos((x / 300) * 1.5708); const ner = ((i * 7919) % 13 - 6) * 9 * Math.sin(t * 11 + i), cal = Math.sin(x * 0.022 + t * 2.2 + f) * 40; return `${i ? 'L' : 'M'}${x} ${(y + env * lerp(ner, cal, c)).toFixed(1)}`; }).join(' ');
  return (
    <Cam de={[540, 1260, 1.25]} a={[540, 1010, 1.0]} k={pr(t, a, 2.2)} t={t}>
      <Fundo id="k3" c={['#6D7FD0', '#3B438F', '#171B47']} /><Tintas /><Estrelas t={t} />
      <g transform="translate(540 1350) scale(.98)"><Pessoa t={t} olhos={c > 0.6 ? 'fechados' : 'abertos'} camisola={['#7FC4B4', '#2E6E66']} estilo="liso" cabelo={['#5A2E22', '#6E3A2A']} /></g>
      <g transform="translate(540 850)"><ellipse rx={390} ry={150} fill="#FFFDF6" stroke="#8E9BE0" strokeWidth={8} /><circle cx={-60} cy={186} r={30} fill="#FFFDF6" stroke="#8E9BE0" strokeWidth={7} />
        {[-44, 0, 44].map((y, i) => <path key={y} d={onda(y, i)} stroke={c > 0.5 ? ['#3FA58F', '#57B8A2', '#7FD0BC'][i] : ['#E4483A', '#F07A34', '#E2578F'][i]} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</g>
      {Array.from({ length: 6 }, (_, i) => { const e = i % 2 ? 1 : -1, y0 = 1160 + Math.floor(i / 2) * 170, f = pr(t, n + i * 0.12, 0.9); return <g key={i} opacity={1 - cl(f * 3 - 2)}><Api x={lerp(540 + e * 385, 540 + e * 120, f)} y={lerp(y0 + Math.sin(t * 2 + i) * 9, 860, f)} k={mo(t, a + i * 0.1) * (1.05 - f * 0.5)} r={e * 12} /></g>; })}
      <Mini x={170} y={1640} s={1.9} r={t * 12} /><Mini x={910} y={1640} s={1.9} r={-t * 12} />
      <Etiqueta x={540} y={1690} k={mo(t, a + 0.35)} tam={52} cor="#2F7A4B">Apigenin</Etiqueta>
    </Cam>
  );
};

/* a cama vista de cima; a lua faz o arco da noite e os despertares ficam para trás */
const Dormir: Cena = ({ t, w }) => {
  const f = w('fewer') - 0.3, d = pr(t, w('sleep') - 0.2, 0.7), q = cl((t - w('drink')) / (w('wake-ups') + 0.4 - w('drink')));
  const P = [0.1, 0.27, 0.44, 0.62, 0.79, 0.93], pt = (k: number): [number, number] => [540 - Math.cos(k * Math.PI) * 400, 850 - Math.sin(k * Math.PI) * 250];
  return (
    <Cam de={[540, 1200, 1.3]} a={[540, 1010, 1.0]} k={pr(t, w('regularly'), 2)} t={t}>
      <Fundo id="k4" c={['#4A4F9E', '#2A2C6B', '#11123A']} /><Tintas /><Estrelas t={t} n={50} />
      <path d={Array.from({ length: 41 }, (_, i) => { const p = pt(i / 40); return `${i ? 'L' : 'M'}${p[0]} ${p[1]}`; }).join(' ')} stroke="#8E9BE0" strokeWidth={9} strokeDasharray="4 24" strokeLinecap="round" fill="none" />
      {P.map((k, i) => { const [x, y] = pt(k), fica = i === 2, s = mo(t, w('drink') + 0.2 + i * 0.12, 0.4) * (fica ? 1 : 1 - pr(t, f + i * 0.08, 0.4)); return s > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><circle r={46} fill="#E4483A" stroke="#fff" strokeWidth={8} /><path d="M0 -22 V4 M0 20 V21" stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>; })}
      <Lua x={pt(q)[0]} y={pt(q)[1]} r={62} />
      <rect x={130} y={960} width={820} height={1200} rx={60} fill="#8F5A3A" stroke="#3F2119" strokeWidth={8} /><rect x={170} y={1000} width={740} height={1200} rx={40} fill="#EDE6F5" />
      <path d="M240 1040 Q540 1000 840 1040 Q880 1190 840 1330 Q540 1370 240 1330 Q200 1190 240 1040 Z" fill="#FFFDF6" stroke="#A9A0C9" strokeWidth={6} />
      <g transform={`translate(540 1240) rotate(${lerp(Math.sin(t * 5) * 7, -4, d)}) scale(.74)`}><Pessoa t={t} olhos={d > 0.5 ? 'fechados' : 'abertos'} camisola={['#F2B9C8', '#A8527A']} /></g>
      <path d={`M130 ${1450 + Math.sin(t * 1.8) * 6} Q340 1400 540 1440 T950 ${1450 + Math.sin(t * 1.8) * 6} V2300 H130 Z`} fill="#4FA79B" stroke="#1C565F" strokeWidth={7} /><path d={`M130 ${1450 + Math.sin(t * 1.8) * 6} Q340 1400 540 1440 T950 ${1450 + Math.sin(t * 1.8) * 6} V1530 Q740 1480 540 1520 T130 1530 Z`} fill="#A9E0DA" stroke="#1C565F" strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => <Mini key={i} x={210 + (i % 4) * 220 + (Math.floor(i / 4) % 2) * 60 - 30} y={1620 + Math.floor(i / 4) * 150} s={0.62} r={i * 25} />)}
      {d > 0.6 && [0, 1, 2].map((i) => { const z = (t * 0.45 + i / 3) % 1; return <text key={i} x={700 + z * 130} y={1190 - z * 190} fontFamily="Jakarta" fontWeight={800} fontSize={50 + z * 46} fill="#FFF1C4" opacity={Math.sin(z * Math.PI)}>z</text>; })}
    </Cam>
  );
};

const Comprimidos: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><ellipse cy={4} rx={150} ry={24} fill="url(#sombra)" /><path d="M-112 -280 H112 V-24 Q112 0 88 0 H-88 Q-112 0 -112 -24 Z" fill="#F28A2E" stroke="#8F3F0A" strokeWidth={6} /><rect x={-128} y={-356} width={256} height={84} rx={14} fill="#FFFDF4" stroke="#8D7358" strokeWidth={6} /><rect x={-112} y={-214} width={224} height={136} fill="#FFFDF4" /><path d="M-16 -178 a34 34 0 1 0 46 46 a28 28 0 0 1 -46 -46 Z" fill="#4B5FA8" /><path d="M-88 -240 V-40" stroke="#FFD9A0" strokeWidth={12} strokeLinecap="round" opacity={0.7} /></g>;
const Medica: React.FC<{ t: number }> = ({ t }) => <g><Pessoa t={t} olhos="abertos" camisola={['#FFFDF4', '#8AB4B8']} cabelo={['#3B2A26', '#4B3630']} estilo="liso" /><path d="M-86 296 L-30 470 L0 370 L30 470 L86 296" fill="#6FC7C2" stroke="#2C6C7C" strokeWidth={6} strokeLinejoin="round" /><path d="M-130 330 C-150 520 -60 560 -50 620 M130 330 C150 470 90 500 90 560" stroke="#2A3A44" strokeWidth={15} fill="none" strokeLinecap="round" /><circle cx={-50} cy={640} r={34} fill="url(#metal)" stroke="#2A3A44" strokeWidth={6} /></g>;
const Suave: Cena = ({ b, t, w }) => {
  const a = w('awake') - 0.3, z = pr(t, a, 0.4), p = w('sleeping') - 0.4;
  return (
    <g>
      <Cam de={[380, 1150, 1.35]} a={[540, 1030, 1.0]} k={pr(t, p, 1.2)} t={t}>
        <Fundo id="k5" c={['#FFD9A8', '#F09A7E', '#A8456A']} /><Tintas /><circle cx={540} cy={1050} r={520} fill="#FFF1CC" opacity={0.3} /><Tampo y={1470} />
        <g transform="translate(370 1570)"><Braco d={`M230 -330 Q330 -420 ${330} ${-520 + Math.sin(t * 9) * 14}`} mao={[330 + Math.sin(t * 9) * 16, -526]} /><Caneca s={0.95}><g transform={`translate(0 -460) rotate(${Math.sin((t - p) * 8) * 9 * cl((t - p) * 3) * cl((a - t) * 3)})`}><Flor t={t} s={0.95} cara={<Cara t={t} abre={boca(b, t)} olha={[t > p ? 0.8 : 0, 0]} />} /></g></Caneca></g>
        <g transform={`translate(${lerp(1300, 860, mo(t, p, 0.6))} 1580)`}><Comprimidos s={1.1} /></g>
        <Selo x={880} y={1080} k={mo(t, w('pill') - 0.05) * 1.15} tipo="nao" />
      </Cam>
      {z > 0 && <g opacity={z}><Cam de={[540, 1040, 1.15]} a={[540, 1010, 1.0]} k={pr(t, a, 2)} t={t}>
        <Fundo id="k5b" c={['#D5F1EE', '#86C5C6', '#2C6C7C']} /><g transform={`translate(420 1110) rotate(${Math.sin(t * 1.6)})`}><Medica t={t} /></g>
        <g transform={`translate(${lerp(1300, 850, mo(t, w('weeks') - 0.4, 0.6))} 1240) rotate(4)`}><rect x={-150} y={-190} width={300} height={350} rx={26} fill="#FFFDF4" stroke="#2C6C7C" strokeWidth={7} /><path d="M-150 -110 V-164 Q-150 -190 -124 -190 H124 Q150 -190 150 -164 V-110 Z" fill="#E2578F" stroke="#2C6C7C" strokeWidth={7} />{[-80, 80].map((x) => <path key={x} d={`M${x} -220 V-160`} stroke="#2A3A44" strokeWidth={15} strokeLinecap="round" />)}{Array.from({ length: 12 }, (_, i) => { const x = -99 + (i % 4) * 66, y = -62 + Math.floor(i / 4) * 74, k = mo(t, w('awake') + i * 0.07, 0.25); return <g key={i}><rect x={x - 25} y={y - 27} width={50} height={54} rx={10} fill="#E2EEF0" /><path d={`M${x - 14} ${y - 14} l28 28 m0 -28 l-28 28`} stroke="#4B5FA8" strokeWidth={9} strokeLinecap="round" transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`} /></g>; })}</g>
        <Selo x={850} y={1530} k={mo(t, w('doctor') - 0.05) * 1.1} tipo="sim" />
      </Cam></g>}
    </g>
  );
};

/* duas chávenas de vidro: aberta, os óleos fogem; tapada, ficam */
const Oleos: Cena = ({ t, w }) => {
  const l = w('light') - 0.3, e = w('escape') - 0.3;
  const vidro = (x: number, tapada: boolean) => <g transform={`translate(${x} 1500)`} strokeLinejoin="round"><ellipse cy={6} rx={230} ry={32} fill="url(#sombra)" /><path d="M178 -300 C290 -310 290 -120 160 -130" stroke="#fff" strokeWidth={22} fill="none" opacity={0.75} /><path d="M-186 -290 H186 L160 -40 Q154 0 116 0 H-116 Q-154 0 -160 -40 Z" fill="url(#cmT)" /><ellipse cy={-290} rx={186} ry={34} fill="#FFE99A" />{[[-90, -270, 0.95], [16, -258, 1.1], [106, -276, 0.85]].map(([a, b, s], i) => <Mini key={i} x={a} y={b + Math.sin(t * 2 + i) * 6} s={s} r={i * 40 + t * 8} />)}
    <path d="M-200 -400 L-164 -40 Q-158 4 -116 4 H116 Q158 4 164 -40 L200 -400" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.9} /><ellipse cy={-400} rx={200} ry={36} fill="none" stroke="#fff" strokeWidth={9} opacity={0.85} /><path d="M-156 -250 L-134 -70" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} />{tapada && <g transform="translate(0 -404)"><Tampa s={0.84} /></g>}</g>;
  return (
    <Cam de={[290, 1130, 1.35]} a={[540, 1010, 1.0]} k={pr(t, e - 0.3, 1.4)} t={t}>
      <Fundo id="k6" c={['#5FAFA4', '#23706F', '#0B3440']} /><Tintas /><circle cx={540} cy={1050} r={560} fill="url(#luz)" opacity={0.3} /><Tampo y={1410} escuro />
      {vidro(285, false)}{vidro(795, true)}
      <Vapor t={t} x={285} y={1060} n={3} o={0.6} />
      {t > l && Array.from({ length: 7 }, (_, i) => { const q = ((t - l) * 0.5 - i * 0.14), u = q - Math.floor(Math.max(0, q)); return q > 0 && <g key={i} opacity={Math.sin(cl(u) * Math.PI)}><Oleo x={285 + (i % 3 - 1) * 92 + Math.sin(t * 2 + i) * 22} y={1170 - u * 560} k={0.8} /></g>; })}
      {[[-96, -330], [0, -344], [96, -330], [-50, -130], [50, -150], [0, -60]].map(([x, y], i) => <Oleo key={i} x={795 + x + Math.sin(t * 1.7 + i) * 9} y={1500 + y + Math.cos(t * 2 + i) * 8} k={0.62 * mo(t, l + 0.2 + i * 0.1)} />)}
      <Selo x={285} y={680} k={mo(t, w('steam') - 0.15)} tipo="nao" /><Selo x={795} y={850} k={mo(t, w('steam') + 0.05)} tipo="sim" />
      <Etiqueta x={285} y={1600} k={mo(t, w('scent') - 0.1)} tam={46}>No lid</Etiqueta><Etiqueta x={795} y={1600} k={mo(t, w('escape'))} tam={46} cor="#1F6B45">Lid on</Etiqueta>
    </Cam>
  );
};

const Infundir: Cena = ({ b, t, w }) => {
  const s = w('steep') - 0.3, te = w('ten') - 0.2, p = w('saucer') - 0.3, k = mo(t, p, 0.5), rel = pr(t, te, 1.3), c = pr(t, s - 0.4, 0.4) * (1 - pr(t, te - 0.1, 0.4));
  return (
    <Cam de={[540, 1210, 1.3]} a={[540, 1030, 1.0]} k={pr(t, s + 0.4, 1.8)} t={t}>
      <Azulejo a="#F3B9A4" b="#EDAB94" junta="#C27560" /><Tintas /><Tampo y={1450} />
      <g transform="translate(150 1530)"><ellipse cy={4} rx={130} ry={22} fill="url(#sombra)" /><path d="M-96 -250 H96 V-20 Q96 0 76 0 H-76 Q-96 0 -96 -20 Z" fill="#DDF3F5" stroke="#4C7391" strokeWidth={6} opacity={0.95} />{Array.from({ length: 13 }, (_, i) => <Mini key={i} x={-56 + (i % 4) * 38} y={-36 - Math.floor(i / 4) * 52} s={0.5} r={i * 31} />)}<rect x={-106} y={-300} width={212} height={56} rx={14} fill="#C97F47" stroke="#6E3A16" strokeWidth={6} /></g>
      <g transform="translate(560 1580)"><Caneca s={1.1}>{Array.from({ length: 7 }, (_, i) => { const q = pr(t, s + i * 0.09, 0.5); return q > 0 && <Mini key={i} x={-140 + i * 47} y={lerp(-1000, -352 + (i % 2) * 16, q) + Math.sin(t * 3 + i) * 4} s={0.85} r={i * 50 + (1 - q) * 200} />; })}</Caneca></g>
      {c > 0 && <g><path d={`M${560} ${1190} C${552} ${1060} ${600} ${1010} ${640} ${980}`} stroke="#BFF0F5" strokeWidth={24 * c} fill="none" strokeLinecap="round" /></g>}
      <g transform={`translate(${lerp(1400, 640, c)} 970) rotate(${-26 * c})`} strokeLinejoin="round"><path d="M0 0 Q70 10 120 90 L150 40 Q90 -40 10 -30 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} /><path d="M190 -140 C200 -260 420 -260 430 -140" fill="none" stroke="#3F2119" strokeWidth={30} strokeLinecap="round" /><path d="M120 -60 C130 -170 480 -170 490 -60 L520 120 Q524 160 480 160 H130 Q90 160 94 120 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} /><path d="M160 -60 Q150 40 140 110" stroke="#D3F4EE" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.7} /></g>
      <Vapor t={t} x={560} y={1130} n={4} o={0.55 * (1 - cl(k))} />
      {k > 0 && <g transform={`translate(560 ${lerp(500, 1176, cl(k, 0, 1.05))}) rotate(${(1 - cl(k)) * 24})`} strokeLinejoin="round"><path d="M-300 -22 Q-220 34 -120 40 H120 Q220 34 300 -22 Z" fill="url(#branco)" stroke="#8D7358" strokeWidth={6} /><ellipse cy={-22} rx={300} ry={40} fill="#FFFDF6" stroke="#8D7358" strokeWidth={6} /><ellipse cy={-18} rx={210} ry={24} fill="none" stroke="#E2578F" strokeWidth={8} /></g>}
      <g transform={`translate(250 780) scale(${mo(t, te, 0.5)})`}><circle r={164} fill="#1F565A" /><circle r={144} fill="#FFFDF4" /><path d={`M0 0 V-130 A130 130 0 0 1 ${Math.sin(rel * 1.0472) * 130} ${-Math.cos(rel * 1.0472) * 130} Z`} fill="#FFC94D" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -132 V-112" stroke="#1F565A" strokeWidth={i % 3 ? 6 : 12} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-104" stroke="#2A0A22" strokeWidth={13} strokeLinecap="round" transform={`rotate(${rel * 60})`} /><circle r={14} fill="#2A0A22" /></g>
      <Etiqueta x={250} y={990} k={mo(t, te + 0.3)} tam={46} cor="#1F565A">10 min</Etiqueta>
      <Selo x={850} y={960} k={mo(t, w('perfect') - 0.05) * 1.1} tipo="sim" />
    </Cam>
  );
};

const Quarto: Cena = ({ b, t, w }) => {
  const ph = pr(t, w('phone') - 0.1, 0.9), di = pr(t, w('dim') - 0.1, 0.8);
  return (
    <Cam de={[540, 1010, 1.0]} a={[450, 1130, 1.28]} k={pr(t, w('sip') - 0.6, 1.4)} t={t}>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#6A5AA8" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-60 + i * 150} -400 V1700`} stroke="#7C6CBA" strokeWidth={46} opacity={0.5} />)}<Tintas />
      <rect x={-300} y={1700} width={1700} height={700} fill="#7E4426" />
      <circle cx={860} cy={900} r={lerp(640, 420, di)} fill="url(#halo)" opacity={lerp(1, 0.6, di)} />
      <g transform="translate(860 1290)" strokeLinejoin="round"><ellipse cy={2} rx={90} ry={16} fill="url(#sombra)" /><path d="M-60 0 Q-60 -26 0 -30 Q60 -26 60 0 Z M-14 -28 V-260 H14 V-28 Z" fill="#C97F47" stroke="#3F2119" strokeWidth={6} /><path d="M-90 -470 H90 L150 -250 H-150 Z" fill={di > 0.5 ? '#F0B45E' : '#FFE9A8'} stroke="#8A540A" strokeWidth={6} /></g>
      <g strokeLinejoin="round"><rect x={60} y={1290} width={960} height={44} rx={14} fill="url(#madeira)" stroke="#3F2119" strokeWidth={6} /><rect x={100} y={1334} width={880} height={420} fill="#A86238" stroke="#3F2119" strokeWidth={6} />
        <rect x={150} y={1372} width={780} height={150} rx={12} fill="#2B1712" /><g transform={`translate(${lerp(640, 720, ph)} ${lerp(1120, 1495, ph)}) rotate(${lerp(-12, 90, ph)})`}><rect x={-70} y={-130} width={140} height={260} rx={24} fill="#1B1F33" stroke="#0B0D18" strokeWidth={6} /><rect x={-56} y={-112} width={112} height={224} rx={12} fill={ph > 0.6 ? '#2A2F4A' : '#7FDDF0'} />{ph < 0.6 && [-70, -20, 30].map((y, i) => <rect key={y} x={-42} y={y} width={84 - i * 14} height={32} rx={9} fill={['#E2578F', '#FFC94D', '#fff'][i]} />)}</g>
        <g transform={`translate(0 ${lerp(60, 0, pr(t, w('phone') + 0.6, 0.4))})`}><rect x={150} y={1420} width={780} height={150} rx={12} fill="url(#madeira)" stroke="#3F2119" strokeWidth={6} /><circle cx={540} cy={1495} r={24} fill="#FFC94D" stroke="#8A540A" strokeWidth={5} /></g></g>
      <g transform="translate(350 1296)"><Caneca s={0.86}><g transform={`translate(0 -460) rotate(${Math.sin(t * 1.8) * 4})`}><Flor t={t} s={0.94} cara={<Cara t={t} abre={boca(b, t)} humor={t > w('slowly') - 0.3 ? 'pisca' : 'feliz'} olha={[ph < 0.95 ? 0.9 : 0.5, ph < 0.95 ? 0.5 : -0.3]} />} /></g></Caneca></g>
      <Vapor t={t} x={350} y={650} n={3} o={0.35} />
      <rect x={-400} y={-400} width={1880} height={2720} fill="#140E3A" opacity={0.26 * di} />
    </Cam>
  );
};

const Cuidado: Cena = ({ b, t, w }) => {
  const sk = w('skip') - 0.1, bl = w('blood') - 0.3, z = pr(t, w('on') - 0.25, 0.4);
  return (
    <g>
      <Cam de={[540, 1200, 1.3]} a={[540, 1010, 1.0]} k={pr(t, w('ragweed') - 0.4, 1.3)} t={t}>
        <Fundo id="k9" c={['#FFE39A', '#F2B04A', '#B5622A']} /><Tintas /><Tampo y={1510} />
        <g transform="translate(540 1610)"><Caneca s={0.95}><g transform={`translate(0 -450) rotate(${Math.sin(t * 6) * 3})`}><Flor t={t} s={0.88} cara={<Cara t={t} abre={boca(b, t)} humor="preocupada" olha={[t < w('daisies') - 0.2 ? -0.8 : t < sk ? 0.8 : 0, -0.4]} />} /></g></Caneca></g>
        <Medalhao x={240} y={760} t={t} em={w('ragweed')} s={1.3} cor="#CFE8B8" rotulo="Ragweed"><g strokeLinecap="round"><path d="M0 86 V-70" stroke="#3B8250" strokeWidth={9} />{[-1, 1].map((d) => [60, 20].map((y) => <path key={`${d}${y}`} d={`M0 ${y} l${d * 34} -26 l${d * 26} 4 M${d * 34} ${y - 26} l${d * 8} -24`} stroke="#4F9A56" strokeWidth={10} fill="none" />))}{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={(i % 2 ? 11 : -11)} cy={-8 - i * 9} r={9} fill="#E8D24A" stroke="#8E7A10" strokeWidth={3} />)}</g></Medalhao>
        <Medalhao x={840} y={760} t={t} em={w('daisies')} s={1.3} cor="#BFD9F5" rotulo="Daisies"><Mini x={-26} y={-20} s={0.95} /><Mini x={36} y={32} s={0.8} r={20} /></Medalhao>
        <Selo x={540} y={760} k={mo(t, sk) * 1.3} tipo="nao" />
      </Cam>
      {z > 0 && <g opacity={z}><Cam de={[540, 1040, 1.15]} a={[540, 1010, 1.0]} k={pr(t, bl, 2)} t={t}>
        <Fundo id="k9b" c={['#F6C3C9', '#D9768A', '#7A2348']} /><Tintas /><Tampo y={1560} />
        <g transform="translate(700 1110) scale(.95)"><Medica t={t} /></g><rect x={-400} y={1560} width={1880} height={900} fill="url(#madeira)" /><rect x={-400} y={1560} width={1880} height={16} fill="#FFE0B0" opacity={0.7} />
        <g transform={`translate(${lerp(-300, 235, mo(t, bl, 0.6))} 1650)`}><Comprimidos s={1.2} /><g transform="translate(0 -176)"><rect x={-122} y={-82} width={244} height={166} fill="#FFFDF4" /><path d="M0 -62 C26 -28 40 -8 40 14 C40 38 22 52 0 52 C-22 52 -40 38 -40 14 C-40 -8 -26 -28 0 -62 Z" fill="#D0344B" stroke="#7E1730" strokeWidth={6} /></g></g>
        <g transform={`translate(270 960) scale(${mo(t, w('ask') - 0.1)})`}><path d="M-130 -120 H130 Q170 -120 170 -80 V50 Q170 90 130 90 H60 L20 150 L0 90 H-130 Q-170 90 -170 50 V-80 Q-170 -120 -130 -120 Z" fill="#FFFDF4" stroke="#7A2348" strokeWidth={8} strokeLinejoin="round" /><text textAnchor="middle" y={54} fontFamily="Jakarta" fontWeight={800} fontSize={190} fill="#E2578F">?</text></g>
      </Cam></g>}
    </g>
  );
};

/* a camomila verdadeira: hastes finas, folhas em filigrana, pétalas um pouco descaídas */
const Pe: React.FC<{ t: number; g: number }> = ({ t, g }) => <g strokeLinecap="round" fill="none">{Array.from({ length: 15 }, (_, i) => { const q = ((i * 7) % 15) / 7 - 1, H = (330 + ((i * 53) % 130)) * (1 - Math.abs(q) * 0.25) * g; return (
  <g key={i} transform={`rotate(${q * 40 + Math.sin(t * 1.4 + i) * 1.6})`}><path d={`M0 0 Q${q * 34} ${-H * 0.5} 0 ${-H}`} stroke="#1F5B3F" strokeWidth={11} /><path d={`M0 0 Q${q * 34} ${-H * 0.5} 0 ${-H}`} stroke="#8CC777" strokeWidth={6} />
    {[0.16, 0.3, 0.44, 0.58, 0.72].map((k, j) => [-1, 1].map((d) => <g key={`${j}${d}`} transform={`translate(${q * 68 * k * (1 - k)} ${-H * k}) rotate(${d * (52 - k * 14) + Math.sin(t * 1.8 + i + j) * 3}) scale(${g * (1.15 - k * 0.5)})`}><path d="M0 0 V-96 M0 -22 l-22 -20 M0 -22 l22 -20 M0 -42 l-22 -20 M0 -42 l22 -20 M0 -62 l-17 -17 M0 -62 l17 -17 M0 -80 l-9 -12 M0 -80 l9 -12" stroke={['#3B8250', '#57A357', '#2C6547'][(i + j) % 3]} strokeWidth={7} /></g>))}
    <Mini x={0} y={-H} s={cl(g * 2 - 1) * (0.95 + (i % 3) * 0.16)} r={-q * 20} /></g>); })}</g>;
const Semear: Cena = ({ t, w }) => {
  const s = w('press') - 0.4, d = w('bury') - 0.2, l = w('light') - 0.8, g = pr(t, l, 1.1), m = pr(t, s - 0.3, 0.5) * (1 - pr(t, d, 0.5));
  return (
    <Cam de={[540, 1250, 1.45]} a={[540, 1010, 1.0]} k={pr(t, d - 0.1, 1.6)} t={t}>
      <Mesa modo="sol" t={t} cor={VERDE} parede="#E7C46A" /><Tintas /><Raios t={t} k={0.5 + 0.5 * pr(t, l, 0.6)} />
      <ellipse cx={540} cy={1560} rx={330} ry={40} fill="url(#sombra)" />
      <g transform="translate(540 1556)">
        <Vaso w={520} h={320} cor={['#2E7F86', '#77C6C2', '#1C565F']} id="k10v" />
        <ellipse cy={-318} rx={244} ry={34} fill="url(#terra)" stroke="#1D0E0B" strokeWidth={4} />
        {Array.from({ length: 46 }, (_, i) => { const q = (i * 0.618) % 1, r = Math.sqrt((i * 0.377) % 1), x = Math.cos(q * 6.283) * r * 215, y = -320 + Math.sin(q * 6.283) * r * 22, a = s + 0.2 + ((i * 0.29) % 1) * 1.1, k = cl((t - a) / 0.3); return k > 0 && <ellipse key={i} cx={x} cy={lerp(y - 170, y, k * k)} rx={9} ry={6} fill="#F3D9A0" stroke="#7A4A18" strokeWidth={2.5} />; })}
        {g > 0 && <g transform="translate(0 -314)"><Pe t={t} g={g} /></g>}
        <path d="M-260 -320 Q0 -274 260 -320 L254 -280 Q0 -232 -254 -280 Z" fill="#77C6C2" stroke="#123F47" strokeWidth={4} />
      </g>
      {m > 0 && <g transform={`translate(${lerp(1200, 540 + Math.sin(t * 3) * 120, m)} ${lerp(500, 1080, m)})`}><MaoPinca manga="#E2578F" /></g>}
      <Etiqueta x={540} y={1660} k={mo(t, w("don't") - 0.1)} tam={48} cor="#1F6B45">On top, not under</Etiqueta>
    </Cam>
  );
};

const Resumo: Cena = ({ t, w }) => (
  <Cam de={[540, 1010, 1.0]} a={[540, 1010, 1.03]} k={pr(t, w('lid'), 3.5)} t={t}>
    <Fundo id="k11" c={['#5B6BC0', '#343C86', '#141742']} /><Tintas /><Estrelas t={t} />
    <Painel t={t} i={0} em={w('lid')} cor="#E8825E" txt="Lid on"><g transform="translate(-20 104)"><Caneca s={0.56} /><g transform="translate(0 -204)"><Tampa s={0.55} /></g></g></Painel>
    <Painel t={t} i={1} em={w('lights')} cor="#5B3B86" txt="Lights low"><g transform="translate(-10 106)" strokeLinejoin="round"><circle cy={-140} r={210} fill="url(#halo)" opacity={0.8} /><path d="M-52 0 Q-52 -22 0 -26 Q52 -22 52 0 Z M-10 -24 V-120 H10 V-24 Z" fill="#C97F47" stroke="#3F2119" strokeWidth={5} /><path d="M-66 -240 H66 L112 -104 H-112 Z" fill="#FFD98A" stroke="#8A540A" strokeWidth={6} /></g></Painel>
    <Painel t={t} i={2} em={w('sip')} cor="#2A8C93" txt="Sip slowly"><g transform="translate(-10 -40)"><Flor t={t} s={0.56} cara={<Cara t={t} humor="pisca" />} /></g></Painel>
  </Cam>
);

const Fim: Cena = ({ b, t, w }) => (
  <Cam de={[380, 1180, 1.4]} a={[540, 1010, 1.03]} k={pr(t, w('send') - 0.2, 2.6)} t={t}>
    <Mesa modo="tarde" t={t} cor={NOITE} parede="#4A3F7E" /><Tintas /><Raios t={t} k={0.5} />
    <g transform="translate(340 1500)"><Braco d={`M-230 -290 Q-300 -380 ${-262 + Math.sin(t * 9) * 14} -490`} mao={[-262 + Math.sin(t * 9) * 14, -496]} /><Caneca s={0.9}><g transform={`translate(0 -455) rotate(${Math.sin(t * 2) * 3})`}><Flor t={t} s={0.9} cara={<Cara t={t} abre={boca(b, t)} humor={t > w('follow') ? 'pisca' : 'feliz'} olha={[t > w('someone') && t < w('and') ? 0.8 : 0, 0]} />} /></g></Caneca></g>
    <g transform={`translate(${lerp(1300, 850, pr(t, w('someone') - 0.4, 0.9))} 1510)`}><ellipse cy={6} rx={190} ry={28} fill="url(#sombra)" /><Gata t={t} olha={-0.9 + 0.9 * pr(t, w('and') - 0.2, 0.5)} /></g>
    <Guardar x={800} y={790} t={t} em={w('send')} tipo="enviar" /><Seguir t={t} em={w('follow')} /><Po t={t} cor="#FFE0A8" />
  </Cam>
);

const cenas: Cena[] = [Hook, Foge, Cerebro, Dormir, Suave, Oleos, Infundir, Quarto, Cuidado, Semear, Resumo, Fim];
export default cenas;
