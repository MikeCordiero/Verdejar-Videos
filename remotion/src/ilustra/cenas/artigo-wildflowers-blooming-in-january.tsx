// Artigo «wildflowers blooming in January», o vídeo do narrador: as três flores do passeio e o amor-perfeito.
import React from 'react';
import { Etiqueta, Po, Raios, cl, lerp, mo, pr, rng } from '../arte';
import { Lugar, VASOS } from '../artigo';
import { mistura } from '../flora';
import { Cam, Fundo, Guardar, type Cena } from '../palco';
import { Folha, Vaso } from '../plantas';

/* ---------- as flores ---------- */
const CORES = [['#6B3FA8', '#8E5FCB', '#C7A4F0', '#341A5E'], ['#F2B01E', '#FFC93C', '#FFE58A', '#8A5A06'], ['#B8336A', '#DA5A8C', '#FFB3CD', '#5E1233']];
/* amor-perfeito: duas pétalas atrás, duas de lado, uma em baixo e a «cara» escura; ~160 de largo */
export const FlorAmor: React.FC<{ cor?: number; k?: number; seca?: number }> = ({ cor = 0, k = 1, seca = 0 }) => {
  const c = CORES[cor % 3].map((x) => mistura(x, '#8C6A45', seca)), e = mistura(cor === 1 ? '#5A1E3C' : '#22103F', '#4A3423', seca);
  if (k <= 0) return null;
  return (
    <g transform={`scale(${k} ${k * (1 - seca * 0.35)})`} strokeLinejoin="round" strokeWidth={4}>
      {[-1, 1].map((s) => <path key={s} d={`M0 0 C${s * 4} -40 ${s * 2} -88 ${s * 42} -92 C${s * 92} -92 ${s * 92} -34 ${s * 56} -16 Z`} fill={c[0]} stroke={c[3]} />)}
      {[-1, 1].map((s) => <g key={s}><path d={`M0 0 C${s * 24} -42 ${s * 84} -40 ${s * 88} 2 C${s * 88} 42 ${s * 40} 52 0 4 Z`} fill={c[1]} stroke={c[3]} /><path d={`M${s * 6} 0 C${s * 26} -18 ${s * 54} -14 ${s * 56} 4 C${s * 50} 22 ${s * 24} 18 ${s * 6} 4 Z`} fill={e} /></g>)}
      <path d="M0 -4 C-34 2 -76 32 -62 66 C-48 96 -14 92 0 78 C14 92 48 96 62 66 C76 32 34 2 0 -4 Z" fill={c[2]} stroke={c[3]} />
      <path d="M0 0 C-24 14 -38 34 -30 50 Q-20 44 -14 58 Q-4 46 0 64 Q4 46 14 58 Q20 44 30 50 C38 34 24 14 0 0 Z" fill={e} />
      <ellipse cy={5} rx={13} ry={11} fill="#FFD84A" stroke="#A8660F" strokeWidth={3} /><path d="M-50 -76 Q-34 -84 -22 -66" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />
    </g>
  );
};
const HASTES = [[-205, -165, 0.92, 0, -16], [205, -175, 0.94, 1, 14], [-112, -288, 1, 1, -8], [118, -300, 1.02, 0, 9], [2, -372, 1.08, 2, 0], [-18, -196, 1.05, 0, -4], [108, -120, 0.84, 2, 10], [-112, -92, 0.8, 1, -9]];
/* a planta: um tufo baixo cheio de folhas; flor 0..1 abre as flores; velhas 0..1 seca algumas; tira 0..1 leva-as embora; nova 0..1 as que nascem no lugar delas */
export const Amor: React.FC<{ t: number; murcha?: number; cresce?: number; flor?: number; velhas?: number; tira?: number; nova?: number }> = ({ t, murcha = 0, cresce = 1, flor = 1 - murcha * 0.25, velhas = 0, tira = 0, nova = 1 }) => {
  const r = rng(21);
  return (
    <g strokeLinecap="round" transform={`scale(${0.5 + 0.5 * cresce})`}>
      {Array.from({ length: 30 }, (_, i) => { const q = ((i * 11) % 30) / 29 * 2 - 1, a = r(), L = (1.5 + a * 1.15) * (1 - Math.abs(q) * 0.12); return <g key={i} transform={`translate(${q * 70} ${4 - a * 8}) rotate(${q * (74 + murcha * 30) + Math.sin(t * 1.3 + i) * 1.6}) scale(${L * 0.92} ${L})`}><Folha tom={i % 3} larga={0.8} cor={murcha > 0.05 ? [['#B7DE82', '#57A357', '#1F5B3F', '#E2F3B4'], ['#8CC777', '#3B8250', '#174A3A', '#C6E6A2'], ['#6FAE72', '#2C6547', '#123A33', '#A9D39B']][i % 3].map((c, k) => mistura(c, ['#E8D089', '#B9A24E', '#6B5320', '#F2E2B0'][k], murcha * 0.5)) : undefined} /></g>; })}
      {HASTES.map(([x, y, s, cor, rot], i) => {
        const v = Math.sin(t * 1.5 + i) * 5, cai = murcha * 95, X = x * (1 + murcha * 0.22) + v, Y = y + cai, velha = i % 3 === 0 ? velhas : 0, sai = i % 3 === 0 ? cl(tira * 2.2 - i * 0.18) : 0, ab = cl(flor * 1.7 - (i % 5) * 0.16);
        return <g key={i}><path d={`M${x * 0.15} 0 Q${x * 0.35} ${Y * 1.05} ${X} ${Y}`} fill="none" stroke="#1F5B3F" strokeWidth={11} /><path d={`M${x * 0.15} 0 Q${x * 0.35} ${Y * 1.05} ${X} ${Y}`} fill="none" stroke="#86BE6C" strokeWidth={6} />
          {ab < 0.5 && <g transform={`translate(${X} ${Y}) rotate(${rot + 180 * murcha * 0.5})`}><path d="M0 18 C-22 4 -20 -26 0 -46 C20 -26 22 4 0 18 Z" fill={CORES[cor][1]} stroke={CORES[cor][3]} strokeWidth={4} /><path d="M-18 12 C-20 -10 -8 -16 -4 -24 C0 -14 2 -14 6 -24 C10 -14 20 -8 18 12 Q0 26 -18 12 Z" fill="#57A357" stroke="#1F5B3F" strokeWidth={4} /></g>}
          <g transform={`translate(${X + sai * (x < 0 ? -260 : 260)} ${Y - Math.sin(sai * Math.PI) * 160 + sai * 240}) rotate(${rot + velha * 50 + murcha * (x < 0 ? -45 : 45) + sai * 200})`} opacity={1 - cl(sai * 3 - 2)}><FlorAmor cor={cor} k={s * (i % 3 === 0 ? nova : 1) * (ab < 0.5 ? 0 : lerp(0.4, 1, (ab - 0.5) * 2))} seca={Math.max(velha, murcha * 0.35)} /></g></g>;
      })}
    </g>
  );
};
export const planta = Amor;

const Petalas: React.FC<{ n: number; r0: number; L: number; w: number; c: [string, string]; off?: number }> = ({ n, r0, L, w, c, off = 0 }) => <g>{Array.from({ length: n }, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n + off})`} d={`M0 ${-r0} C${-w} ${-r0 - L * 0.4} ${-w} ${-r0 - L * 0.95} 0 ${-r0 - L} C${w} ${-r0 - L * 0.95} ${w} ${-r0 - L * 0.4} 0 ${-r0} Z`} fill={c[0]} stroke={c[1]} strokeWidth={2.5} />)}</g>;
const CabecaMargarida: React.FC = () => <g><Petalas n={19} r0={14} L={66} w={11} c={['#F1E4EE', '#A98DA8']} off={9} /><Petalas n={19} r0={12} L={58} w={10} c={['#FFFFFF', '#B9A6BC']} /><circle r={27} fill="#FFC52E" stroke="#A8660F" strokeWidth={4} />{Array.from({ length: 16 }, (_, j) => <circle key={j} cx={Math.cos(j * 2.4) * Math.sqrt(j) * 5.4} cy={Math.sin(j * 2.4) * Math.sqrt(j) * 5.4} r={3} fill="#D98A1E" />)}</g>;
const CabecaDente: React.FC = () => <g><Petalas n={26} r0={16} L={66} w={8} c={['#F2A90F', '#A8660F']} /><Petalas n={22} r0={10} L={50} w={8} c={['#FFC62B', '#C07A0C']} off={6} /><Petalas n={15} r0={4} L={34} w={7} c={['#FFDF62', '#C98A14']} off={12} /><circle r={9} fill="#F2A90F" /></g>;
/* tasneirinha: cabecinhas amarelas sem pétalas, fechadas num copo verde */
const CabecaTas: React.FC = () => <g strokeLinejoin="round"><path d="M-22 -34 Q-27 -58 -13 -55 Q-8 -68 0 -57 Q8 -68 13 -55 Q27 -58 22 -34 Z" fill="#FFCB2E" stroke="#A8660F" strokeWidth={4} /><path d="M-20 -38 H20 C26 -18 24 4 10 12 H-10 C-24 4 -26 -18 -20 -38 Z" fill="#6DAE5C" stroke="#1F5B3F" strokeWidth={4} /><path d="M-8 -34 V6 M6 -34 V6" stroke="#CDE9A4" strokeWidth={4} strokeLinecap="round" /><path d="M-20 -38 l5 11 5 -11 M-3 -38 l5 11 5 -11 M12 -38 l4 10 4 -10" fill="#22402E" /></g>;
const dentada = (L: number, w: number, n: number) => { let a = '', b = ''; for (let i = 0; i < n; i++) { const y = -L * (0.12 + (i / n) * 0.8), y2 = -L * (0.12 + ((i + 0.75) / n) * 0.8), k = w * (0.55 + 0.45 * Math.sin(((i + 1) / n) * 2.6)); a += `L${-k} ${y2 + L * 0.08} L${-w * 0.26} ${y - L * 0.06} `; b = `L${w * 0.26} ${y - L * 0.06} L${k} ${y2 + L * 0.08} ` + b; } return `M0 0 ${a}Q${-w * 0.5} ${-L * 0.95} 0 ${-L} Q${w * 0.5} ${-L * 0.95} ${w * 0.26} ${-L * 0.86} ${b}Z`; };
const FolhaDente: React.FC<{ L: number; w: number; tom?: number }> = ({ L, w, tom = 0 }) => { const c = [['#57A357', '#1F5B3F', '#D9EFAE'], ['#3B8250', '#174A3A', '#C6E6A2']][tom % 2]; return <g strokeLinejoin="round" strokeLinecap="round"><path d={dentada(L, w, 5)} fill={c[0]} stroke={c[1]} strokeWidth={4} /><path d={`M0 0 V${-L * 0.92}`} stroke={c[2]} strokeWidth={5} opacity={0.8} /></g>; };
const Haste: React.FC<{ x: number; y: number; cor?: string }> = ({ x, y, cor = '#8CC777' }) => <g fill="none" strokeLinecap="round"><path d={`M0 0 Q${x * 0.1} ${y * 0.7} ${x} ${y}`} stroke="#1F5B3F" strokeWidth={13} /><path d={`M0 0 Q${x * 0.1} ${y * 0.7} ${x} ${y}`} stroke={cor} strokeWidth={7} /></g>;
type PF = { t: number; k?: number; s?: number };
/* as três ervas do passeio: pé em 0,0; ~330 de alto */
export const Margarida: React.FC<PF> = ({ t, k = 1, s = 1 }) => k <= 0 ? null : <g transform={`scale(${s * k})`}>{[-78, 78, -56, 56, -30, 30, 0].map((a, i) => <g key={a} transform={`rotate(${a}) scale(${1.25 - Math.abs(a) * 0.002} 1.15)`}><Folha tom={i % 3} larga={0.75} /></g>)}{[[-130, -200, 0.86], [128, -220, 0.92], [0, -310, 1.15]].map(([x, y, z], i) => { const v = Math.sin(t * 1.6 + i) * 7; return <g key={i}><Haste x={x + v} y={y} /><g transform={`translate(${x + v} ${y}) rotate(${x * 0.12}) scale(${z} ${z * 0.92})`}><CabecaMargarida /></g></g>; })}</g>;
export const Dente: React.FC<PF> = ({ t, k = 1, s = 1 }) => k <= 0 ? null : <g transform={`scale(${s * k})`}>{[-82, 82, -62, 62, -40, 40, -16, 18].map((a, i) => <g key={a} transform={`rotate(${a + Math.sin(t + i)})`}><FolhaDente L={210} w={46} tom={i} /></g>)}{[[-112, -210, 0.8], [30, -320, 1.25]].map(([x, y, z], i) => { const v = Math.sin(t * 1.4 + i * 2) * 7; return <g key={i}><Haste x={x + v} y={y} cor="#D8C98A" /><g transform={`translate(${x + v} ${y}) rotate(${x * 0.1}) scale(${z} ${z * 0.9})`}><CabecaDente /></g></g>; })}</g>;
export const Tasneira: React.FC<PF & { vulto?: boolean }> = ({ t, k = 1, s = 1, vulto }) => k <= 0 ? null : <g transform={`scale(${s * k})`} style={vulto ? { filter: 'brightness(0)' } : undefined} opacity={vulto ? 0.75 : 1}><Haste x={Math.sin(t * 1.3) * 6} y={-250} />
  {[[-70, -40, 150], [72, -50, 150], [-58, -110, 130], [60, -125, 130], [-46, -180, 100], [48, -190, 100]].map(([a, y, L], i) => <g key={i} transform={`translate(0 ${y}) rotate(${a})`}><FolhaDente L={L} w={34} tom={i} /></g>)}
  {[[-92, -300, 0.86, -18], [92, -306, 0.86, 18], [-46, -346, 0.95, -8], [50, -350, 0.95, 10], [0, -392, 1.05, 0], [-120, -232, 0.7, -32], [124, -236, 0.7, 32]].map(([x, y, z, r], i) => { const v = Math.sin(t * 1.5 + i * 0.5) * 5; return <g key={i}><path d={`M0 -226 Q${x * 0.3} ${y * 0.9} ${x + v} ${y}`} fill="none" stroke="#1F5B3F" strokeWidth={9} /><path d={`M0 -226 Q${x * 0.3} ${y * 0.9} ${x + v} ${y}`} fill="none" stroke="#8CC777" strokeWidth={4.5} /><g transform={`translate(${x + v} ${y}) rotate(${r}) scale(${z})`}><CabecaTas /></g></g>; })}</g>;

/* ---------- cenários e objetos ---------- */
/* a rua: casas, muro de tijolo e o passeio de lajes (chão a partir de y=1180) */
const Rua: React.FC<{ id: string }> = ({ id }) => (
  <g strokeLinejoin="round"><defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7FA8D8" /><stop offset="1" stopColor="#F9D9C0" /></linearGradient><linearGradient id={`${id}p`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#A9A6C0" /><stop offset="1" stopColor="#6F6C90" /></linearGradient></defs>
    <rect x={-700} y={-500} width={2500} height={1800} fill={`url(#${id})`} />
    {[[-200, 560, '#C9705C'], [120, 690, '#E6A56E'], [440, 590, '#8C6AA6'], [760, 720, '#D98768'], [1080, 580, '#C9705C']].map(([x, h, c], i) => <g key={i}><rect x={x as number} y={1180 - (h as number)} width={316} height={h as number} fill={c as string} stroke="#4A2740" strokeWidth={5} /><path d={`M${(x as number) - 14} ${1180 - (h as number)} l60 -130 h224 l60 130 Z`} fill="#5B3A5E" stroke="#35203C" strokeWidth={5} /><path d={`M${(x as number) + 40} ${1060 - (h as number)} q118 -26 236 0 l-16 22 q-100 -18 -204 0 Z`} fill="#F4F7FF" opacity={0.9} />{[0, 1, 2, 3].map((k) => <rect key={k} x={(x as number) + 50 + (k % 2) * 130} y={1240 - (h as number) + Math.floor(k / 2) * 190} width={84} height={120} rx={8} fill={(i + k) % 3 ? '#FFE0A0' : '#5E6E97'} stroke="#FFF3D6" strokeWidth={9} />)}</g>)}
    <rect x={-700} y={1060} width={2500} height={130} fill="#9E4A3C" stroke="#4A1D16" strokeWidth={5} />{Array.from({ length: 50 }, (_, i) => <rect key={i} x={-520 + (i % 25) * 84 + (i > 24 ? 42 : 0)} y={i > 24 ? 1128 : 1072} width={76} height={48} rx={5} fill={i % 3 ? '#C0614B' : '#B25340'} />)}
    <rect x={-700} y={1186} width={2500} height={1500} fill={`url(#${id}p)`} /><rect x={-700} y={1186} width={2500} height={14} fill="#D9D6EA" />
    {[1300, 1560, 1900].map((y) => <path key={y} d={`M-700 ${y} H1800`} stroke="#4B4870" strokeWidth={9} />)}{[-3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${540 + (i - 0.5) * 290} 1190 L${540 + (i - 0.5) * 560} 2200`} stroke="#4B4870" strokeWidth={8} />)}
  </g>
);
/* o buraco no passeio de onde a flor sai; centro em 0,0 */
const Fenda: React.FC<{ w?: number }> = ({ w = 150 }) => <g strokeLinejoin="round"><path d={`M${-w} 2 L${-w * 0.6} -14 L${-w * 0.2} -6 L${w * 0.3} -18 L${w * 0.7} -4 L${w} 4 L${w * 0.5} 18 L${w * 0.1} 12 L${-w * 0.5} 20 Z`} fill="#2E2038" stroke="#1B1228" strokeWidth={4} /><path d={`M${w} 4 l60 -22 l40 12 M${-w} 2 l-50 20 l-44 -8`} fill="none" stroke="#2E2038" strokeWidth={7} strokeLinecap="round" /></g>;
/* uma bota de lado, a biqueira para a direita; a sola pousa em 0,0 */
const Bota: React.FC = () => <g strokeLinejoin="round"><path d="M-92 -310 L-130 -1300 H130 L74 -310 Z" fill="#35588F" stroke="#182B52" strokeWidth={6} /><path d="M34 -330 L60 -1200" stroke="#6F92C8" strokeWidth={8} opacity={0.7} /><path d="M-96 -340 H80 L84 -190 C160 -176 226 -130 230 -34 H-98 Z" fill="#D8453A" stroke="#6E1420" strokeWidth={6} /><path d="M-78 -320 V-70" stroke="#FF9C8E" strokeWidth={14} strokeLinecap="round" opacity={0.7} /><rect x={-108} y={-356} width={200} height={54} rx={24} fill="#FFF1DC" stroke="#8A7460" strokeWidth={5} /><path d="M-106 -40 H236 V-8 Q236 4 222 4 H-92 Q-106 4 -106 -8 Z" fill="#3A2436" stroke="#1B0A1E" strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} d={`M${10 + i * 30} ${-246 + i * 34} l52 12`} stroke="#FFF1DC" strokeWidth={11} strokeLinecap="round" />)}</g>;
const Flocos: React.FC<{ t: number; o: number }> = ({ t, o }) => o <= 0 ? null : <g opacity={o}>{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={((i * 197) % 1300) - 110 + Math.sin(t + i) * 22} cy={((i * 131 + t * (90 + (i % 5) * 30)) % 1900) - 60} r={5 + (i % 4) * 3} fill="#fff" opacity={0.85} />)}</g>;
const Relva: React.FC<{ y: number; cor?: [string, string]; n?: number }> = ({ y, cor = ['#3F8A55', '#226046'], n = 90 }) => <g><rect x={-500} y={y} width={2100} height={1400} fill={cor[1]} />{Array.from({ length: n }, (_, i) => { const x = -440 + ((i * 137) % 1960), z = (i * 53) % 9, h = 60 + (i * 31) % 50; return <path key={i} d={`M${x} ${y + 20 + z * 50} q${(i % 7) - 3} ${-h} ${((i % 5) - 2) * 14} ${-h - 14} q14 50 14 ${h + 14} Z`} fill={i % 3 ? cor[0] : '#6DB36A'} />; })}</g>;
export const Termometro: React.FC<{ v: number }> = ({ v }) => <g strokeLinejoin="round"><rect x={-50} y={-430} width={100} height={480} rx={50} fill="#FFFDF4" stroke="#3B1547" strokeWidth={8} /><circle cy={90} r={84} fill="#FFFDF4" stroke="#3B1547" strokeWidth={8} /><rect x={-38} y={-418} width={76} height={470} rx={38} fill="#FFFDF4" /><circle cy={90} r={62} fill="#E4483A" /><rect x={-19} y={60 - 420 * v} width={38} height={420 * v + 20} rx={19} fill="#E4483A" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M62 ${10 - i * 74} h${i % 2 ? 26 : 44}`} stroke="#3B1547" strokeWidth={9} strokeLinecap="round" />)}<circle cx={-22} cy={70} r={14} fill="#fff" opacity={0.7} /></g>;

/* ---------- as cenas ---------- */
/* 0. as botas passam por cima das três flores sem as ver */
const Hook: Cena = ({ t, w }) => {
  const p = pr(t, 0.15, 1.5), j = w('January') - 0.15;
  return (
    <Cam de={[520, 1420, 1.7]} a={[540, 1080, 1]} k={pr(t, 0.35, 1.7)} t={t}>
      <Rua id="r0" />
      <g transform="translate(200 1380)"><ellipse cx={50} cy={4} rx={220} ry={24} fill="url(#sombra)" /><Bota /></g>
      <g transform={`translate(${lerp(-340, 790, p)} ${1385 - Math.sin(p * Math.PI) * 210 - 26 * p}) rotate(${Math.sin(p * Math.PI) * 14 - 9 * p})`}><Bota /></g>
      {([[218, Margarida, 0.96], [560, Dente, 1.02], [900, Tasneira, 1]] as const).map(([x, F, s], i) => <g key={i} transform={`translate(${x} ${1630 + (i % 2) * 40})`}><circle cy={-190} r={290} fill="url(#luz)" opacity={0.55 + 0.35 * cl((t - j) * 3)} /><Fenda /><F t={t} s={s} k={0.72 + 0.28 * mo(t, 0.1 + i * 0.3) + 0.07 * cl(1 - Math.abs(t - j - 0.2) * 4)} /></g>)}
    </Cam>
  );
};
/* 1. a prancheta da contagem, no meio do campo */
const Conta: Cena = ({ b, t, w }) => {
  const n = w('663') - 0.9, k = pr(t, n, 1.3);
  return (
    <Cam de={[540, 1500, 1.35]} a={[540, 1060, 1]} k={pr(t, b.t0 - 0.1, 2.2)} t={t}>
      <Fundo id="ct" c={['#FFF0C9', '#9CC9E6', '#4D7FB8']} cy={0.3} /><path d="M-400 1260 C0 1060 300 1240 600 1150 S1200 1120 1480 1200 V1700 H-400 Z" fill="#8FC08A" /><Relva y={1350} />
      {Array.from({ length: 12 }, (_, i) => { const F = [Margarida, Dente, Tasneira][i % 3]; return <g key={i} transform={`translate(${[20, 1040, 130, 950, -60, 1130, 250, 840, 380, 700, 540, 60][i]} ${1440 + [0, 20, 130, 120, 210, 220, 260, 250, 300, 290, 320, 340][i]})`}><F t={t + i} s={0.72} k={mo(t, b.t0 + 0.2 + i * 0.26)} /></g>; })}
      <g transform={`translate(540 ${1010 + Math.sin(t * 1.6) * 6}) rotate(${-3 + Math.sin(t * 1.2)})`} strokeLinejoin="round">
        <rect x={-320} y={-410} width={660} height={860} rx={36} fill="#1B0A1E" opacity={0.25} /><rect x={-330} y={-430} width={660} height={860} rx={36} fill="#B87A44" stroke="#5E3418" strokeWidth={8} /><rect x={-286} y={-360} width={572} height={746} rx={10} fill="#FFFDF4" /><rect x={-130} y={-476} width={260} height={96} rx={24} fill="url(#metal)" stroke="#3E4D57" strokeWidth={6} />
        {[CabecaMargarida, CabecaDente, CabecaTas].map((F, i) => <g key={i} transform={`translate(-196 ${-236 + i * 122})`}><g transform={`translate(0 ${i === 2 ? 22 : 0}) scale(${i === 2 ? 0.95 : 0.66})`}><F /></g>{Array.from({ length: 5 }, (_, j) => <path key={j} d={j < 4 ? `M${100 + j * 44} -38 l-6 76` : 'M66 26 L264 -24'} stroke="#D63A3A" strokeWidth={12} strokeLinecap="round" fill="none" pathLength={1} opacity={t > w('count') - 0.28 + i * 0.3 + j * 0.1 ? 1 : 0} strokeDasharray={`${cl((t - w('count') + 0.3 - i * 0.3 - j * 0.1) * 8)} 1.5`} />)}</g>)}
        <g transform={`translate(0 212) scale(${k > 0 ? 0.9 + 0.1 * k + 0.16 * cl(1 - Math.abs(t - n - 1.35) * 5) : 0})`}><text textAnchor="middle" y={62} fontFamily="Jakarta" fontWeight={800} fontSize={210} letterSpacing={-6} fill="#3B1547">{Math.round(663 * k)}</text><text textAnchor="middle" y={134} fontFamily="Jakarta" fontWeight={800} fontSize={50} fill="#1F6B45">species in bloom</text></g>
      </g><Po t={t} />
    </Cam>
  );
};
/* 2. a margarida, e as quatro estações à volta */
const Estacao: React.FC<{ i: number }> = ({ i }) => i === 0 ? <g stroke="#fff" strokeWidth={11} strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} d="M0 -58 V58 M-16 -44 L0 -30 L16 -44 M-16 44 L0 30 L16 44" fill="none" transform={`rotate(${a})`} />)}</g>
  : i === 1 ? <g><Petalas n={5} r0={6} L={54} w={30} c={['#FFC0D4', '#B54C77']} /><circle r={14} fill="#FFC52E" /></g>
    : i === 2 ? <g><circle r={34} fill="#FFD94D" stroke="#C07A0C" strokeWidth={5} />{Array.from({ length: 8 }, (_, k) => <path key={k} d="M0 -46 V-62" stroke="#FFD94D" strokeWidth={11} strokeLinecap="round" transform={`rotate(${k * 45})`} />)}</g>
      : <g transform="translate(0 52) scale(1.05)"><Folha cor={['#FFC46B', '#E0752A', '#7E3410', '#FFE0A0']} larga={1.1} /></g>;
const CenaMargarida: Cena = ({ b, t, w }) => {
  const a = w('flower') - 0.3;
  return (
    <Cam de={[540, 1130, 1.6]} a={[540, 1050, 1]} k={pr(t, a - 0.8, 1.5)} t={t}>
      <Fundo id="mg" c={['#CDE9F5', '#6FA8D6', '#2F5C9A']} cy={0.4} /><circle cx={540} cy={1050} r={560} fill="url(#luz)" opacity={0.7} /><Relva y={1470} />
      <g transform="translate(540 1600)"><Margarida t={t} s={1.75} k={mo(t, b.t0 - 0.1, 0.7)} /></g>
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${[185, 405, 675, 895][i]} ${[790, 650, 650, 790][i] + Math.sin(t * 2 + i) * 6}) scale(${mo(t, a + i * 0.28)})`}><circle r={104} fill="#FFF7E6" /><circle r={91} fill={['#5E86C9', '#6DB36A', '#4FA9C8', '#8A4A5E'][i]} /><Estacao i={i} /></g>)}
      <Etiqueta x={540} y={1665} k={mo(t, w('daisy'))} tam={60}>1. Daisy</Etiqueta>
    </Cam>
  );
};
/* 3. o dente-de-leão na fenda do passeio; a bota passa por cima */
const CenaDente: Cena = ({ b, t, w }) => {
  const s = w('step') - 0.8, p = pr(t, s, 2);
  return (
    <Cam de={[560, 1240, 1.45]} a={[540, 1050, 1]} k={pr(t, s - 0.9, 1.3)} t={t}>
      <Rua id="r3" /><Raios t={t} k={0.5} />
      <g transform="translate(540 1590)"><circle cy={-260} r={460} fill="url(#halo)" opacity={0.75} /><Fenda w={210} /><Dente t={t} s={1.8} k={mo(t, b.t0 - 0.1, 0.7)} /></g>
      <g transform={`translate(${lerp(-420, 1420, p)} ${1180 - Math.sin(p * Math.PI) * 260}) rotate(${-10 + p * 24}) scale(1.2)`}><Bota /></g>
      <Etiqueta x={540} y={1670} k={mo(t, w('dandelion'))} tam={60}>2. Dandelion</Etiqueta>
    </Cam>
  );
};
/* 4. enviar; e a terceira ainda é um vulto */
const Partilha: Cena = ({ b, t, w }) => {
  const q = w('third') - 0.3;
  return (
    <Cam de={[400, 1120, 1.15]} a={[lerp(460, 610, pr(t, q - 0.3, 0.8)), 1060, 1.04]} k={pr(t, b.t0, 1)} t={t}>
      <Fundo id="pt" c={['#FFB98A', '#D9688A', '#5B2A6E']} /><rect x={-400} y={1440} width={1900} height={1000} fill="#6F5A93" /><rect x={-400} y={1440} width={1900} height={14} fill="#C8B4E0" />
      <g transform="translate(280 1590)"><Fenda /><Dente t={t} s={1.25} /></g>
      <g transform="translate(790 1590)"><circle cy={-260} r={380} fill="url(#luz)" opacity={mo(t, q) * 0.8} /><Fenda /><Tasneira t={t} s={1.45} vulto k={mo(t, q - 0.1)} /><text textAnchor="middle" y={-190} fontFamily="Jakarta" fontWeight={800} fontSize={330 * mo(t, q)} fill="#FFC94D" stroke="#3B1547" strokeWidth={16} paintOrder="stroke">?</text></g>
      <g transform={`translate(0 ${Math.sin(t * 3) * 10})`}><Guardar x={lerp(300, 420, pr(t, b.t0, 2))} y={820} t={t} em={w('Send') + 0.05} tipo="enviar" /></g>
    </Cam>
  );
};
/* 5. a tasneirinha, minúscula no passeio, e a lupa que a mostra */
const CenaTas: Cena = ({ b, t, w }) => {
  const l = w('groundsel') - 0.1, k = mo(t, l, 0.6), lx = lerp(1000, 560, pr(t, l - 0.1, 0.8)), ly = 980;
  return (
    <Cam de={[560, 1500, 1.6]} a={[540, 1060, 1]} k={pr(t, l - 0.3, 1.1)} t={t}>
      <Rua id="r5" /><defs><clipPath id="lupa"><circle r={330} /></clipPath></defs>
      <g transform="translate(330 1620)"><Fenda w={80} /><Tasneira t={t} s={0.46} /></g>
      <g transform={`translate(${lx} ${ly}) scale(${k})`}><path d="M232 240 L430 470" stroke="#3A1430" strokeWidth={84} strokeLinecap="round" /><path d="M232 240 L430 470" stroke="#E2578F" strokeWidth={60} strokeLinecap="round" /><circle r={348} fill="#3A1430" /><g clipPath="url(#lupa)"><circle r={330} fill="#BFE6EA" /><circle r={330} fill="url(#luz)" /><g transform="translate(0 392)"><Tasneira t={t} s={1.42} /></g></g><circle r={336} fill="none" stroke="url(#metal)" strokeWidth={30} /><path d="M-240 -130 Q-190 -230 -80 -262" fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" opacity={0.7} /></g>
      <Etiqueta x={600} y={1690} k={mo(t, l + 0.35)} tam={60}>3. Groundsel</Etiqueta>
    </Cam>
  );
};
/* 6. do outono ao inverno, a mesma planta sempre em flor */
const NuncaParou: Cena = ({ b, t, w }) => {
  const m = w('never') - 0.55, k = pr(t, m, 1);
  return (
    <Cam de={[540, 1160, 1.3]} a={[540, 1050, 1]} k={pr(t, b.t0, 2.6)} t={t}>
      <Fundo id="ot" c={['#FFE09A', '#EE8E3E', '#8E3B2E']} cy={0.4} /><g opacity={k}><Fundo id="iv" c={['#E6F0FF', '#7FA0D6', '#2F4686']} cy={0.4} /></g>
      <g transform="translate(170 1420)"><path d="M-34 60 L-22 -560 L-150 -760 M-18 -430 L130 -680 M-20 -560 L10 -860 M-80 -650 L-60 -820" fill="none" stroke="#4A2A2E" strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={-20 + Math.cos(i * 2.4) * Math.sqrt(i) * 54} cy={-740 + Math.sin(i * 2.4) * Math.sqrt(i) * 40} r={56 * (1 - k)} fill={['#E0752A', '#F2A93B', '#C4472E'][i % 3]} stroke="#7E3410" strokeWidth={4} />)}</g>
      <Relva y={1450} cor={['#7F8A3F', '#5E5A2E']} /><rect x={-400} y={1440} width={1900} height={1000} fill="#EAF1FF" opacity={0.8 * k} />
      {Array.from({ length: 16 }, (_, i) => { const q = (t * 0.28 + i * 0.137) % 1; return <g key={i} transform={`translate(${((i * 211) % 1080) + Math.sin(q * 9 + i) * 60} ${lerp(460, 1560, q)}) rotate(${q * 500 + i * 40}) scale(.62)`} opacity={1 - k}><Folha cor={i % 2 ? ['#FFC46B', '#E0752A', '#7E3410', '#FFE0A0'] : ['#FFE08F', '#E9A82B', '#8A5A06', '#FFF1B0']} larga={1.1} /></g>; })}
      <g transform={`translate(560 1610) scale(${1 + 0.03 * Math.sin(t * 2)})`}><circle cy={-300} r={430} fill="url(#luz)" opacity={0.75} /><Margarida t={t} s={1.7} /></g><Flocos t={t} o={k} />
      <g transform={`translate(790 700) rotate(${4 + Math.sin(t * 2)})`} strokeLinejoin="round"><rect x={-170} y={-120} width={340} height={270} rx={22} fill="#FFFDF4" stroke="#3B1547" strokeWidth={7} /><path d="M-170 -50 V-98 Q-170 -120 -148 -120 H148 Q170 -120 170 -98 V-50 Z" fill={k > 0.5 ? '#3B6FC4' : '#DE6B2A'} stroke="#3B1547" strokeWidth={7} /><text textAnchor="middle" y={88} fontFamily="Jakarta" fontWeight={800} fontSize={130} fill="#3B1547">{['OCT', 'NOV', 'DEC', 'JAN'][Math.round(k * 3)]}</text></g>
    </Cam>
  );
};
/* 7. o termómetro sobe e o campo enche-se */
const Ameno: Cena = ({ b, t, w }) => {
  const m = w('milder') - 0.3, k = pr(t, m, 2.6), fl = Array.from({ length: 17 }, (_, i) => ({ x: [640, 870, 480, 760, 990, 560, 440, 900, 680, 500, 800, 1010, 330, 600, 740, 450, 880][i], y: 1390 + Math.floor(i / 5) * 105 }));
  return (
    <Cam de={[330, 1000, 1.35]} a={[540, 1060, 1]} k={pr(t, m + 0.1, 1.8)} t={t}>
      <Fundo id="am" c={['#FFF3C0', '#F7B76B', '#C65F6E']} cy={0.35} /><g opacity={1 - k}><Fundo id="am2" c={['#DCE8FA', '#86A3D2', '#3F5792']} cy={0.35} /></g>
      <circle cx={790} cy={lerp(1150, 740, k)} r={300} fill="url(#halo)" opacity={0.9} /><circle cx={790} cy={lerp(1150, 740, k)} r={104} fill="#FFE07A" stroke="#E0A03A" strokeWidth={6} /><path d="M-400 1290 C0 1130 300 1290 700 1180 S1200 1180 1480 1230 V1700 H-400 Z" fill="#7DB980" /><Relva y={1320} />
      {fl.map(({ x, y }, i) => { const F = [Margarida, Dente, Tasneira][(i * 2) % 3]; return <g key={i} transform={`translate(${x} ${y})`}><F t={t + i} s={0.74} k={i === 0 ? 1 : mo(t, m + 0.5 + i * 0.16)} /></g>; })}
      <g transform="translate(200 1230) scale(1.1)"><Termometro v={lerp(0.16, 0.78, k)} /></g>
    </Cam>
  );
};
/* 8. o amor-perfeito pára com a geada e volta a abrir */
const Pausa: Cena = ({ b, t, w }) => {
  const m = w('blooms') - 0.35, k = pr(t, m, 1.1), frio = cl((t - w('pauses') + 0.9) * 1.6) * (1 - k);
  return (
    <Cam de={[540, 1200, 1.4]} a={[540, 1040, 1]} k={pr(t, b.t0, 2.2)} t={t}>
      <Lugar lugar="varanda" t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#2F4FA0" opacity={0.48 * frio} /><Raios t={t} k={k} />
      <g transform="translate(540 1600)"><circle cy={-420} r={480} fill="url(#luz)" opacity={0.3 + 0.5 * k} /><g transform="translate(0 -290)"><Amor t={t * (1 - 0.6 * frio)} murcha={0.55 * frio} flor={lerp(1, 0.1, frio)} /></g><Vaso w={430} h={310} cor={VASOS.terracota} id="pa" />{frio > 0 && <g opacity={frio}><path d="M-216 -316 Q-120 -350 0 -330 T216 -316 L206 -284 Q180 -250 150 -280 Q110 -236 70 -274 Q20 -226 -30 -272 Q-80 -240 -120 -278 Q-170 -246 -206 -284 Z" fill="#F7FAFF" stroke="#AFC2E8" strokeWidth={5} /></g>}</g>
      <Flocos t={t} o={frio} /><Etiqueta x={540} y={1690} k={k > 0 ? mo(t, m + 0.1) : mo(t, w('pauses') - 0.1)} tam={56} cor={k > 0 ? '#1F6B45' : '#2F4FA0'}>{k > 0 ? 'Mild: blooms' : 'Frost: pauses'}</Etiqueta>{k > 0 && <Po t={t} />}
    </Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, Conta, CenaMargarida, CenaDente, Partilha, CenaTas, NuncaParou, Ameno, Pausa, null, null, null];
export default cenas;
