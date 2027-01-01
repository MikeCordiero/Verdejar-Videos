// Artigo «grow lights for houseplants», o vídeo do narrador. As peças (a jiboia, o candeeiro fofo,
// a lâmpada LED e o feixe) servem também o vídeo da planta.
import React from 'react';
import { Etiqueta, Po, Raios, Selo as SeloBase, cl, lerp, mo, pr } from '../arte';
import { Lugar, VASOS, type PlantaPropria } from '../artigo';
import { mistura } from '../flora';
import { Cam, DAMASCO, Fundo, Mesa, type Cena } from '../palco';
import { Vaso } from '../plantas';

const Selo: React.FC<{ x: number; y: number; k: number; tipo: 'sim' | 'nao' }> = ({ x, y, k, tipo }) => <g transform={`translate(${x} ${y}) scale(1.2)`}><SeloBase x={0} y={0} k={k} tipo={tipo} /></g>;
export const Noite: React.FC<{ o: number }> = ({ o }) => <rect x={-900} y={-1400} width={2900} height={4200} fill="#120A2E" opacity={o} />;
const TOM = [['#CDE97F', '#58A94F', '#1C5A3A', '#EAF6B8'], ['#B5DC74', '#3F8F4C', '#174A34', '#D8EFA4'], ['#9CCB6C', '#2F7546', '#123F30', '#C2E096']];
const PALIDA = ['#F6F8CC', '#D6DD8A', '#87964B', '#FBFBE2'], QUEIMADA = ['#FFFFFF', '#F6EDC9', '#B08E4E', '#FFFFFF'];
/* a folha da jiboia: coração com manchas amarelas; pé em 0,0, ponta em 0,-186 */
const CORACAO = 'M0 0 C-20 24 -86 16 -92 -46 C-94 -104 -36 -132 4 -186 C38 -136 94 -104 90 -46 C86 16 22 26 0 0 Z';
export const Coracao: React.FC<{ c?: string[]; mancha?: string }> = ({ c = TOM[0], mancha = '#F4EFA0' }) => (
  <g strokeLinecap="round" strokeLinejoin="round"><path d={CORACAO} fill={c[1]} stroke={c[2]} strokeWidth={6} /><path d="M0 0 C22 26 86 16 90 -46 C94 -104 38 -136 4 -186 Z" fill={c[2]} opacity={0.26} />
    <path d="M-62 -24 C-34 -50 -24 -78 -30 -112 C-62 -88 -84 -58 -62 -24 Z M18 -54 C42 -72 62 -54 60 -20 C38 -8 18 -24 18 -54 Z M8 -104 C26 -118 24 -138 8 -158 C-8 -138 -6 -116 8 -104 Z" fill={mancha} opacity={0.85} />
    <path d="M0 0 Q6 -90 4 -168 M1 -40 Q-36 -54 -66 -42 M1 -40 Q36 -54 66 -42 M4 -92 Q-22 -106 -46 -100 M4 -92 Q28 -106 48 -98" fill="none" stroke={c[3]} strokeWidth={5} opacity={0.75} /><path d="M-76 -56 C-74 -84 -56 -102 -36 -116" fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} /></g>
);
/* a jiboia sem vaso: raiz em 0,0, hastes que sobem e caem. estica 0..1: com fome de luz (longa, rala e pálida);
   inclina -1..1: para que lado procura a luz; queima 0..1: luz a mais */
const HASTES: [number, number, number, number][] = [[-130, -250, 350, 3], [140, -262, 370, 3], [-225, -60, 330, 5], [222, -40, 340, 5], [-285, 120, 240, 6], [290, 160, 236, 6], [-62, -340, 330, 3], [72, -330, 320, 3], [4, -250, 220, 2]];
export const Jiboia: React.FC<{ t: number; estica?: number; murcha?: number; inclina?: number; queima?: number; cresce?: number }> = ({ t, estica: e = 0, murcha: m = 0, inclina = 0, queima = 0, cresce = 1 }) => (
  <g strokeLinecap="round" strokeLinejoin="round">{HASTES.map(([x0, y0, h0, n], i) => {
    const X = (x0 * (1 + e * 0.22) + inclina * 120) * cresce + Math.sin(t * 1.1 + i) * 5, Y = (y0 * (y0 < 0 ? 1 + e * 0.2 : 1) + m * 110) * cresce, H = h0 * (1 + e * 0.2) * (1 - m * 0.3) * cresce;
    const B = (u: number) => { const v = 1 - u, a = 3 * v * v * u, b = 3 * v * u * u, c = u * u * u; return [a * X * 0.12 + b * X * 0.95 + c * X, -a * H - b * H + c * Y]; };
    const d = `M0 0 C${X * 0.12} ${-H} ${X * 0.95} ${-H} ${X} ${Y}`;
    return <g key={i}><path d={d} fill="none" stroke="#2A5A38" strokeWidth={lerp(15, 11, e)} /><path d={d} fill="none" stroke={mistura('#9CCB6C', '#DDE3A0', e)} strokeWidth={lerp(8, 5, e)} />
      {Array.from({ length: n }, (_, k) => {
        const u = lerp(0.34, 1, n > 1 ? k / (n - 1) : 1), [x, y] = B(u), [x2, y2] = B(u - 0.03), rot = (Math.atan2(x - x2, -(y - y2)) * 180) / Math.PI, fim = k === n - 1, lado = (i + k) % 2 ? 1 : -1;
        const s = lerp(0.66, 0.4, e) * ((i + k) % 2 || fim ? 1 : cl(1 - e * 1.3)) * cl(cresce * 1.6 - u * 0.6) * (fim ? 0.9 : 1), q = cl(queima * (1.25 - u * 0.5));
        const c = TOM[(i + k) % 3].map((v, z) => mistura(mistura(v, PALIDA[z], cl(e * (0.7 + (k % 2) * 0.4))), QUEIMADA[z], q));
        return s < 0.03 ? null : <g key={k} transform={`translate(${x} ${y}) rotate(${rot + lado * (fim ? 8 : 58) + Math.sin(t * 1.5 + i * 2 + k) * 2.5}) scale(${s})`}><path d="M0 0 V-34" stroke="#2A5A38" strokeWidth={11} /><g transform="translate(0 -30)"><Coracao c={c} mancha={mistura('#F4EFA0', '#FFFDE8', cl(e + q))} /></g></g>;
      })}</g>; })}</g>
);
export const planta: PlantaPropria = ({ t, murcha = 0, cresce }) => <Jiboia t={t} estica={murcha * 0.9} murcha={murcha * 0.6} cresce={cresce} />;
export const NoVaso: React.FC<{ id: string; s?: number; cor?: string } & React.ComponentProps<typeof Jiboia>> = ({ id, s = 1, cor = 'lilas', ...p }) => <g transform={`scale(${s})`}><g transform="translate(0 -250)"><Jiboia {...p} /></g><Vaso w={310} h={256} cor={VASOS[cor]} id={`v${id}`} /></g>;
/* o candeeiro de mesa fofo, com pompons; base em 0,0, ~430 de alto */
export const Abajur: React.FC<{ t: number; on?: number }> = ({ t, on = 1 }) => (
  <g strokeLinejoin="round" strokeLinecap="round"><circle cy={-300} r={380} fill="url(#halo)" opacity={on * (0.72 + Math.sin(t * 5) * 0.03)} /><ellipse cy={6} rx={120} ry={18} fill="url(#sombra)" />
    <path d="M-60 0 C-90 -60 -70 -130 0 -140 C70 -130 90 -60 60 0 Q0 14 -60 0 Z" fill="#E87F9E" stroke="#7E1F4D" strokeWidth={6} /><path d="M-48 -40 C-52 -80 -36 -106 -14 -114" fill="none" stroke="#fff" strokeWidth={10} opacity={0.6} /><path d="M0 -140 V-220" stroke="#7E1F4D" strokeWidth={20} /><path d="M0 -140 V-220" stroke="#F2B9CB" strokeWidth={10} />
    <path d="M-84 -420 H84 L156 -214 Q0 -184 -156 -214 Z" fill={mistura('#B58F63', '#FFDE8A', on)} stroke="#8A4D08" strokeWidth={6} /><path d="M-84 -420 L-156 -214 Q-110 -202 -74 -198 L-34 -420 Z" fill="#fff" opacity={0.35} />{[-132, -80, -27, 27, 80, 132].map((x) => <circle key={x} cx={x} cy={-192 + Math.abs(x) * -0.08} r={15} fill="#F58FAE" stroke="#7E1F4D" strokeWidth={4} />)}</g>
);
/* o feixe de luz da LED: começa em 0,0 e desce; k = força */
export const Feixe: React.FC<{ id: string; w?: number; L: number; k: number }> = ({ id, w = 420, L, k }) => k <= 0 ? null : (
  <g opacity={k}><defs><linearGradient id={`fx${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity=".95" /><stop offset=".55" stopColor="#FFF9DC" stopOpacity=".5" /><stop offset="1" stopColor="#FFF3C0" stopOpacity="0" /></linearGradient></defs><path d={`M${-w * 0.46} 0 H${w * 0.46} L${w * 0.5 + L * 0.3} ${L} H${-w * 0.5 - L * 0.3} Z`} fill={`url(#fx${id})`} /></g>
);
/* a lâmpada LED pendurada; a face que dá luz está em 0,0 */
export const Led: React.FC<{ w?: number; on?: number }> = ({ w = 420, on = 1 }) => (
  <g strokeLinejoin="round" strokeLinecap="round"><path d={`M${-w * 0.3} -50 L0 -170 L${w * 0.3} -50 M0 -170 V-2000`} fill="none" stroke="#2A2440" strokeWidth={9} />{on > 0 && <ellipse cy={10} rx={w * 0.75} ry={120} fill="url(#halo)" opacity={on} />}
    <rect x={-w / 2} y={-58} width={w} height={52} rx={20} fill="#F7F4FF" stroke="#4A4266" strokeWidth={7} /><path d={`M${-w / 2 + 30} -42 H${w / 2 - 90}`} stroke="#fff" strokeWidth={9} /><rect x={-w / 2 + 16} y={-14} width={w - 32} height={20} rx={10} fill={mistura('#8C86A0', '#FFFFFF', on)} stroke="#4A4266" strokeWidth={5} />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={(i - 4) * (w - 80) / 8} cy={-4} r={6} fill={mistura('#5A5470', '#FFE27A', on)} />)}</g>
);
/* as cores da luz branca, em leque */
export const Arco: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`}><rect x={-230} y={-60} width={460} height={120} rx={34} fill="#fff" stroke="#3B1547" strokeWidth={8} transform={`scale(${mo(k, 0, 0.4)})`} />{['#E4484A', '#F58A2C', '#F8CF3A', '#58B660', '#3E9BD6', '#7B5CC4'].map((c, i) => <rect key={c} x={-216 + i * 72} y={-44} width={73} height={88} rx={i % 5 ? 0 : 16} fill={c} transform={`scale(1 ${mo(k, 0.15 + i * 0.09, 0.4)})`} />)}</g>;
/* grãos de luz que caem de (x,y) e se apagam até y1 */
export const Graos: React.FC<{ x: number; y: number; y1: number; t: number; larga?: number; n?: number; morre?: number }> = ({ x, y, y1, t, larga = 300, n = 26, morre = 1 }) => <g>{Array.from({ length: n }, (_, i) => { const p = (t * 0.42 + i * 0.618) % 1, q = ((i * 29) % 83) / 83 - 0.5; return <g key={i} transform={`translate(${x + q * lerp(260, 260 + larga, p)} ${lerp(y, y1, p)}) scale(${lerp(1.25, lerp(1, 0.25, morre), p)})`} opacity={cl(p * 9) * cl(1 - p * morre)}><circle r={26} fill="url(#halo)" /><circle r={11} fill="#FFE27A" stroke="#fff" strokeWidth={4} /></g>; })}</g>;
const Sol: React.FC<{ s?: number; cor?: string }> = ({ s = 1, cor = '#F5A623' }) => <g transform={`scale(${s})`} stroke={cor} strokeWidth={9} strokeLinecap="round">{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -36 V-52" transform={`rotate(${i * 45})`} />)}<circle r={23} fill={cor} /></g>;
/* a bateria da luz: n 0..1 */
export const Bateria: React.FC<{ x: number; y: number; k: number; n: number; t: number }> = ({ x, y, k, n, t }) => <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round"><rect x={-86} y={-150} width={172} height={310} rx={34} fill="#FFFDF4" stroke="#3B1547" strokeWidth={11} /><rect x={-36} y={-182} width={72} height={30} rx={10} fill="#3B1547" /><rect x={-64} y={138 - 266 * n} width={128} height={266 * n} rx={18} fill={n < 0.3 ? '#DE3F3F' : '#F5B53A'} opacity={n < 0.3 ? 0.6 + 0.4 * Math.sin(t * 9) : 1} /><g transform="translate(0 -40)"><Sol s={1.05} cor={n < 0.3 ? '#C9BFCB' : '#fff'} /></g></g>;

/* 0. quarto às escuras: o candeeiro brilha, a jiboia estica-se para ele e a bateria da luz esvazia */
const Hook: Cena = ({ t, w }) => {
  const f = pr(t, 0.1, 1.2);
  return (
    <Cam de={[760, 1080, 1.55]} a={[540, 1070, 1]} k={pr(t, 0.3, 1.5)} t={t}><Lugar lugar="quarto" t={t} /><Noite o={0.5} />
      <g transform="translate(850 1560) scale(1.2)"><Abajur t={t} /></g>
      <g transform={`translate(390 1600) rotate(${Math.sin(t * 30) * 1.2 * cl(1 - Math.abs(t - w('starving') - 0.2) * 3)})`}><NoVaso id="h" t={t} s={1.2} estica={lerp(0.45, 0.9, f)} murcha={f * 0.45} inclina={0.35} /></g>
      <g transform={`rotate(6 200 790)`}><Bateria x={200} y={800} k={mo(t, 0.15) * 0.95} n={lerp(0.75, 0.13, pr(t, 0.3, 1.1))} t={t} /></g></Cam>
  );
};
/* 1. a pupila abre-se; depois, candeeiro e janela lado a lado */
const Olho: Cena = ({ b, t, w }) => {
  const c = w('window') - 0.45, p = pr(t, w('adjust') - 0.3, 0.8), k = pr(t, c, 0.45);
  if (t < c) return (
    <Cam de={[540, 1040, 1.25]} a={[540, 1040, 1]} k={pr(t, b.t0, 1.6)} t={t}><Fundo id="ol" c={['#8A5AA6', '#4B2B6E', '#1E1038']} />
      <defs><clipPath id="olc"><path d="M90 1060 Q540 640 990 1060 Q540 1440 90 1060 Z" /></clipPath><radialGradient id="iris"><stop offset="0" stopColor="#F2C15A" /><stop offset=".6" stopColor="#4F9A62" /><stop offset="1" stopColor="#1B4A3A" /></radialGradient></defs>
      <path d="M90 1060 Q540 640 990 1060 Q540 1440 90 1060 Z" fill="#FFFDF6" /><g clipPath="url(#olc)"><circle cx={540} cy={1045} r={215} fill="url(#iris)" stroke="#123A33" strokeWidth={12} />{Array.from({ length: 36 }, (_, i) => <path key={i} d="M0 -120 V-200" transform={`translate(540 1045) rotate(${i * 10})`} stroke="#EAF6B8" strokeWidth={5} opacity={0.4} />)}<circle cx={540} cy={1045} r={lerp(64, 142, p)} fill="#120A18" /><g transform="translate(480 1010) scale(.24)"><Abajur t={t} /></g><path d="M90 1060 Q540 640 990 1060 L990 980 Q540 560 90 980 Z" fill="#2B1322" opacity={0.25} /></g>
      <path d="M90 1060 Q540 640 990 1060 Q540 1440 90 1060 Z" fill="none" stroke="#2B1322" strokeWidth={16} strokeLinejoin="round" />{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${540 + i * 120} ${850 + i * i * 17} l${i * 20} -76`} stroke="#2B1322" strokeWidth={17} strokeLinecap="round" />)}<path d="M150 760 Q540 500 930 760" fill="none" stroke="#2B1322" strokeWidth={42} strokeLinecap="round" /></Cam>
  );
  return (
    <g><Cam de={[540, 1010, 1]} a={[540, 1030, 1.03]} k={pr(t, c, 2)} t={t}><Mesa modo="sol" t={t} cor={DAMASCO} parede="#E39A6B" /><Raios t={t} k={1.6} /><circle cx={800} cy={900} r={620} fill="url(#halo)" opacity={0.8} />
      <Graos x={800} y={560} y1={1560} t={t} n={34} morre={0.3} larga={220} /><g transform="translate(800 1560)"><NoVaso id="o2" t={t} s={0.74} /></g></Cam>
      <g transform={`translate(${lerp(-700, 0, k)} 0)`}><defs><clipPath id="me"><path d="M-400 -400 H560 L500 2400 H-400 Z" /></clipPath></defs><g clipPath="url(#me)"><g transform="translate(-270 0)"><Lugar lugar="quarto" t={t} /></g><Noite o={0.62} /><g transform="translate(265 1120) scale(.95)"><Abajur t={t} /></g><path d="M90 1120 H440 V1160 H90 Z" fill="url(#madeira)" stroke="#5E3418" strokeWidth={5} /><Graos x={265} y={960} y1={1400} t={t} n={5} larga={40} /><g transform="translate(265 1560)"><NoVaso id="o1" t={t} s={0.62} estica={0.9} murcha={0.5} /></g></g><path d="M560 -400 L500 2400" stroke="#FFF6E2" strokeWidth={18} /></g>
      <Etiqueta x={265} y={1650} k={mo(t, c + 0.35)} tam={54}>Lamp</Etiqueta><Etiqueta x={800} y={1650} k={mo(t, w('day') - 0.1)} tam={54} cor="#C7772B">Window by day</Etiqueta></g>
  );
};
/* uma haste a cair de 0,0: n folhas, passo entre elas, tamanho s */
const Haste: React.FC<{ t: number; n: number; passo: number; s: number; e: number; k: number }> = ({ t, n, passo, s, e, k }) => <g strokeLinecap="round"><path d={`M0 -400 Q${Math.sin(t) * 8} ${n * passo * 0.5} 0 ${n * passo * k}`} fill="none" stroke="#2A5A38" strokeWidth={lerp(24, 15, e)} /><path d={`M0 -400 Q${Math.sin(t) * 8} ${n * passo * 0.5} 0 ${n * passo * k}`} fill="none" stroke={mistura('#9CCB6C', '#E3E8AE', e)} strokeWidth={lerp(13, 8, e)} />
  {Array.from({ length: n + 1 }, (_, i) => { const q = mo(k * n, i - 0.6, 0.6); return <g key={i} transform={`translate(0 ${i * passo}) rotate(${i === n ? 180 : 180 + (i % 2 ? 66 : -66) + Math.sin(t * 1.5 + i) * 3}) scale(${s * q})`}><Coracao c={TOM[i % 3].map((v, z) => mistura(v, PALIDA[z], e))} mancha={mistura('#F4EFA0', '#FFFDE8', e)} /></g>; })}</g>;
/* 2. duas hastes: a cheia e a esticada, com os vazios medidos a vermelho */
const Vazios: Cena = ({ b, t, w }) => {
  const k = pr(t, b.t0 + 0.1, 1.9), g = w('gaps');
  return (
    <Cam de={[760, 800, 1.45]} a={[540, 1040, 1]} k={pr(t, w('stems') + 0.2, 1.6)} t={t}><Fundo id="vz" c={['#F7C9A8', '#D98273', '#8C3F5A']} /><path d="M-400 -400 H540 V2400 H-400 Z" fill="#FFE9A8" opacity={0.35} /><path d="M540 -400 H1500 V2400 H540 Z" fill="#2A1440" opacity={0.45} />
      <g transform="translate(280 560)"><Haste t={t} n={9} passo={100} s={0.98} e={0} k={1} /></g><g transform="translate(760 560)"><Haste t={t + 1} n={4} passo={225} s={0.6} e={1} k={k} /></g>
      {[0, 1, 2, 3].map((i) => <g key={i} opacity={cl((t - g + 0.25 - i * 0.12) * 6)} stroke="#FF5A5A" strokeWidth={11} strokeLinecap="round" fill="none"><path d={`M${i % 2 ? 690 : 830} ${584 + i * 225} V${762 + i * 225} M${(i % 2 ? 690 : 830) - 22} ${584 + i * 225} h44 M${(i % 2 ? 690 : 830) - 22} ${762 + i * 225} h44`} /></g>)}
      <Etiqueta x={280} y={1640} k={mo(t, b.t0 + 0.4)} tam={50} cor="#1F6B45">Enough light</Etiqueta><Etiqueta x={780} y={1640} k={mo(t, w('pale') - 0.1)} tam={50} cor="#A8541B">Too dark</Etiqueta></Cam>
  );
};
/* 3. do canto escuro para a janela, aos saltos */
const Janela: Cena = ({ b, t, w }) => {
  const n = pr(t, w('moving') - 0.3, 1.5), y = Math.abs(Math.sin(n * 3 * Math.PI)) * 90;
  return (
    <Cam de={[260, 1200, 1.45]} a={[540, 1050, 1]} k={pr(t, w('moving') - 0.3, 1.5)} t={t}><Mesa modo="sol" t={t} cor={DAMASCO} parede="#E39A6B" /><Raios t={t} k={1.3} /><defs><linearGradient id="canto" x1="0" x2="1"><stop offset="0" stopColor="#160A30" stopOpacity=".92" /><stop offset=".6" stopColor="#160A30" stopOpacity=".5" /><stop offset="1" stopColor="#160A30" stopOpacity="0" /></linearGradient></defs>
      <rect x={-500} y={-400} width={960} height={2900} fill="url(#canto)" /><g transform={`translate(${lerp(170, 620, n)} ${1580 - y}) rotate(${Math.sin(n * 6 * Math.PI) * 5})`}><NoVaso id="j" t={t} s={1.08} estica={lerp(0.85, 0, pr(t, w('next') - 0.2, 1.4))} murcha={lerp(0.5, 0, n)} inclina={lerp(0.5, 0, n)} /></g><Po t={t} />
      <Selo x={900} y={720} k={mo(t, w('window') + 0.1)} tipo="sim" /></Cam>
  );
};
/* 4. desce a LED, acende; as cores da luz branca; flocos frios: não aquece */
const Comprar: Cena = ({ b, t, w }) => {
  const d = mo(t, w('get') - 0.3, 0.8), on = pr(t, w('white') - 0.1, 0.25);
  return (
    <Cam de={[540, 1250, 1.3]} a={[540, 1060, 1]} k={pr(t, w('get') - 0.3, 1.4)} t={t}><Lugar lugar="escritorio" t={t} /><Noite o={0.62 * (1 - on)} />
      <g transform={`translate(540 ${lerp(100, 850, d)})`}><Feixe id="c" w={620} L={760} k={on} /></g><g transform="translate(540 1610)"><NoVaso id="c" t={t} s={0.86} estica={lerp(0.85, 0.1, pr(t, w('white'), 2.4))} murcha={lerp(0.5, 0, on)} /></g><g transform={`translate(540 ${lerp(100, 850, d)})`}><Led w={620} on={on} /></g>
      <Arco x={540} y={650} k={(t - w('full') + 0.1) * 1.1} />
      {t > w('cool') - 0.2 && [[190, 1080], [890, 1060], [230, 1330], [860, 1320]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 10}) rotate(${t * 20}) scale(${mo(t, w('cool') - 0.1 + i * 0.1)})`} stroke="#2F86B8" strokeWidth={11} strokeLinecap="round"><circle r={62} fill="#E4F8FF" stroke="none" opacity={0.9} />{[0, 60, 120].map((a) => <path key={a} d="M0 -44 V44 M-13 -32 L0 -20 L13 -32 M-13 32 L0 20 L13 32" fill="none" strokeWidth={8} transform={`rotate(${a})`} />)}</g>)}
      <Etiqueta x={540} y={1690} k={mo(t, w('spectrum') > b.t0 ? w('spectrum') : w('full') + 0.3)} tam={56} cor="#3B1547">White, full spectrum</Etiqueta></Cam>
  );
};
/* 5. a câmara desce do teto: os grãos de luz apagam-se antes de chegar */
const Longe: Cena = ({ b, t, w }) => (
  <Cam de={[540, 640, 1.35]} a={[540, 1060, 1]} k={pr(t, w('hanging') - 0.3, 1.5)} t={t}><Lugar lugar="sala" t={t} /><Noite o={0.6} /><g transform="translate(540 570)"><Feixe id="l" w={300} L={480} k={0.8} /></g><Graos x={540} y={590} y1={1220} t={t} n={30} morre={1.35} larga={330} />
    <g transform="translate(540 570)"><Led w={300} /></g><g transform="translate(540 1610)"><NoVaso id="l" t={t} s={0.95} estica={0.95} murcha={0.5} /></g>
    <g opacity={cl((t - w('far') + 0.3) * 4)} stroke="#FF6B6B" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M930 590 V${lerp(600, 1180, pr(t, w('too') - 0.2, 0.6))}`} strokeDasharray="30 24" /><path d="M900 625 L930 585 L960 625 M900 1150 L930 1190 L960 1150" /></g><Selo x={180} y={720} k={mo(t, w('mistake'))} tipo="nao" /><Etiqueta x={540} y={1690} k={mo(t, w('away') - 0.1)} tam={58} cor="#B23A3A">Too far</Etiqueta></Cam>
);
/* 6. a LED desce até à distância certa; a planta cresce e a LED sobe com ela */
const Perto: Cena = ({ b, t, w }) => {
  const d = pr(t, b.t0, 0.9), s = pr(t, w('raise') - 0.1, 1.2), y = lerp(lerp(420, 800, d), 690, s), topo = lerp(1090, 985, s);
  return (
    <Cam de={[640, 900, 1.3]} a={[540, 1060, 1]} k={pr(t, b.t0 + 0.4, 1.6)} t={t}><Lugar lugar="sala" t={t} /><Noite o={lerp(0.55, 0.12, d)} /><g transform={`translate(480 ${y})`}><Feixe id="p" w={520} L={880} k={1} /></g><g transform="translate(480 1610)"><NoVaso id="p" t={t} s={lerp(0.92, 1.12, s)} estica={lerp(0.7, 0, d)} murcha={lerp(0.4, 0, d)} /></g><g transform={`translate(480 ${y})`}><Led w={520} /></g>
      <g opacity={cl((t - w('feet') + 0.5) * 4)} stroke="#1F6B45" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M880 ${y + 16} V${topo} M848 ${y + 50} L880 ${y + 12} L912 ${y + 50} M848 ${topo - 34} L880 ${topo + 4} L912 ${topo - 34}`} /></g>
      <Etiqueta x={880} y={topo + 90} k={mo(t, w('feet') - 0.1)} tam={56} cor="#1F6B45">1–2 feet</Etiqueta><Po t={t} /></Cam>
  );
};
const Lua: React.FC<{ s?: number }> = ({ s = 1 }) => <path d="M14 -40 A42 42 0 1 0 40 18 A34 34 0 0 1 14 -40 Z" fill="#CFC6FF" stroke="#6E5BB8" strokeWidth={5} strokeLinejoin="round" transform={`scale(${s})`} />;
/* 7. o temporizador: o arco das horas acesas enche-se no mostrador */
const Temporizador: Cena = ({ b, t, w }) => {
  const k = pr(t, w('twelve') - 0.3, 1.4), R = 250, a = k * 13 / 24 * 2 * Math.PI, A0 = -a / 2, pt = (q: number, r: number) => `${Math.sin(q) * r} ${-Math.cos(q) * r}`;
  return (
    <Cam de={[540, 960, 1.5]} a={[540, 1060, 1]} k={pr(t, b.t0 + 0.2, 1.6)} t={t}><Lugar lugar="cozinha" t={t} /><circle cx={540} cy={960} r={620} fill="url(#halo)" opacity={0.6 * k} />
      <path d="M540 1280 C540 1500 800 1380 830 1560 C850 1680 1000 1660 1200 1640" fill="none" stroke="#2A2440" strokeWidth={26} strokeLinecap="round" />
      <g transform="translate(540 970)" strokeLinejoin="round"><rect x={-330} y={-330} width={660} height={680} rx={90} fill="#1B0A1E" opacity={0.25} transform="translate(12 18)" /><rect x={-330} y={-330} width={660} height={680} rx={90} fill="#FFFDF4" stroke="#4A4266" strokeWidth={10} /><circle r={R + 22} fill="#4A3B86" stroke="#2A2440" strokeWidth={8} />
        {k > 0.01 && <path d={`M0 0 L${pt(A0, R + 16)} A${R + 16} ${R + 16} 0 ${a > Math.PI ? 1 : 0} 1 ${pt(A0 + a, R + 16)} Z`} fill="#FFC94D" />}
        {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M0 ${-R + 4} V${-R + (i % 6 ? 26 : 46)}`} transform={`rotate(${i * 15})`} stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}<g transform={`translate(0 -150) scale(${1.15 * mo(t, w('twelve') - 0.1)})`}><Sol cor="#E8731C" /></g><g transform="translate(-6 160)"><Lua s={1.25} /></g>
        <circle r={82} fill="#FFFDF4" stroke="#2A2440" strokeWidth={8} /><g transform={`rotate(${(t - b.t0) * 34 - 60})`}><path d="M-20 0 L0 -196 L20 0 Z" fill="#DE3F3F" stroke="#7E1420" strokeWidth={6} /></g><circle r={26} fill="#7E1420" /></g>
      <Etiqueta x={540} y={1460} k={mo(t, w('fourteen') - 0.1)} tam={66} cor="#C7772B">12–14 hours</Etiqueta></Cam>
  );
};
/* o quarto de noite, com a lua à janela */
export const QuartoNoite: React.FC<{ t: number }> = ({ t }) => <g><Mesa modo="tarde" t={t} cor={['#5C4E9E', '#473A86', '#2A1F5C']} parede="#3A2C6E" /><rect x={124} y={74} width={832} height={1122} fill="#1B1B55" opacity={0.8} />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={240 + ((i * 137) % 600)} cy={500 + ((i * 89) % 560)} r={3 + (i % 3) * 2} fill="#FFF6D8" opacity={0.45 + 0.45 * Math.sin(t * 2 + i)} />)}<circle cx={740} cy={640} r={210} fill="url(#luz)" opacity={0.5} /><g transform="translate(740 640)"><Lua s={2.1} /></g></g>;
export const Zzz: React.FC<{ x: number; y: number; t: number; o?: number }> = ({ x, y, t, o = 1 }) => <g opacity={o}>{[0, 1, 2].map((i) => { const q = (t * 0.42 + i / 3) % 1; return <text key={i} x={x + q * 110 + Math.sin(q * 8) * 16} y={y - q * 240} fontFamily="Jakarta" fontWeight={800} fontSize={50 + q * 58} fill="#fff" stroke="#3B2A6B" strokeWidth={9} paintOrder="stroke" opacity={cl(q * 5) * cl((1 - q) * 3)}>z</text>; })}</g>;
/* 8. a LED apaga-se; fica a lua, e a planta dorme */
const Escuro: Cena = ({ b, t, w }) => {
  const off = pr(t, w('dark') - 0.05, 0.18);
  return (
    <Cam de={[540, 940, 1.35]} a={[540, 1050, 1]} k={pr(t, w('dark') - 0.2, 1.7)} t={t}><QuartoNoite t={t} /><g transform="translate(420 850)"><Feixe id="e" w={440} L={820} k={1 - off} /></g><g transform={`translate(420 1590) scale(1 ${1 + Math.sin(t * 1.7) * 0.012})`}><NoVaso id="e" t={t * 0.5} s={0.92} murcha={lerp(0, 0.16, off)} /></g><g transform="translate(420 850)"><Led w={440} on={1 - off} /></g><Noite o={0.26 * off} /><Zzz x={690} y={1120} t={t} o={pr(t, w('night') - 0.1, 0.4)} /></Cam>
  );
};
/* 9. perto de mais / longe de mais, e para que lado se corrige */
const Seta: React.FC<{ x: number; y: number; g: number; k: number; t: number }> = ({ x, y, g, k, t }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${k}) translate(0 ${Math.sin(t * 6) * 10})`}><path d="M0 -84 L64 -8 H28 V80 H-28 V-8 H-64 Z" fill="#3FA65C" stroke="#fff" strokeWidth={11} strokeLinejoin="round" /></g>;
const Sinais: Cena = ({ b, t, w }) => {
  const q = pr(t, b.t0, 1.5), m = w('stretching') - 0.3, e = pr(t, m, 1.3), v = mo(t, m, 0.5);
  return (
    <Cam de={[300, 1080, 1.4]} a={[540, 1040, 1]} k={pr(t, m - 0.1, 0.9)} t={t}><Fundo id="si" c={['#FFF0B8', '#F6B765', '#C9692F']} /><path d="M540 -400 H1500 V2400 H540 Z" fill="#33235E" /><Tampos />
      <g transform="translate(270 1062)"><Feixe id="s1" w={330} L={560} k={1} /></g><g transform="translate(270 1560)"><NoVaso id="s1" t={t} s={0.76} queima={q} murcha={q * 0.3} /></g><g transform="translate(270 1068)"><Led w={330} /></g>
      <g transform="translate(810 620)"><Feixe id="s2" w={250} L={420} k={0.7} /></g><Graos x={810} y={640} y1={1150} t={t} n={12} larga={60} morre={1.4} /><g transform="translate(810 1560)"><NoVaso id="s2" t={t} s={0.74} estica={lerp(0.2, 1, e)} murcha={e * 0.3} /></g><g transform="translate(810 620)"><Led w={250} /></g>
      <path d="M540 -400 V2400" stroke="#FFF6E2" strokeWidth={18} /><Seta x={440} y={800} g={0} k={mo(t, w('close') + 0.05) * 0.8} t={t} /><Seta x={980} y={800} g={180} k={mo(t, w('far') + 0.05) * 0.9} t={t} />
      <Etiqueta x={270} y={1660} k={mo(t, w('close') - 0.1)} tam={54} cor="#B23A3A">Too close</Etiqueta><Etiqueta x={810} y={1660} k={v > 0 ? mo(t, w('far') - 0.1) : 0} tam={54} cor="#B23A3A">Too far</Etiqueta></Cam>
  );
};
const Tampos = () => <g><rect x={-400} y={1480} width={1900} height={1000} fill="url(#madeira)" /><path d="M-400 1480 H1500" stroke="#5E3418" strokeWidth={8} /></g>;
const cenas: (Cena | null)[] = [Hook, Olho, Vazios, Janela, Comprar, Longe, Perto, Temporizador, Escuro, Sinais, null, null];
export default cenas;
