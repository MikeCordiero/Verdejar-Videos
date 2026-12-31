// Artigo «why do monstera leaves have holes», o vídeo do narrador. As peças (a folha com buracos
// verdadeiros, a monstera, a folha enrolada, a lupa, a floresta) servem também o vídeo da planta.
import React from 'react';
import { Etiqueta, Gata, Po, Raios, Selo as SeloBase, cl, lerp, mo, pr, rng } from '../arte';
import { Lugar, VASOS, type PlantaPropria } from '../artigo';
import { mistura } from '../flora';
import { AMEIXA, DAMASCO, Cam, Fundo, Medalhao, Mesa, type Cena } from '../palco';
import { Vaso } from '../plantas';

export const Selo: React.FC<{ x: number; y: number; k: number; z?: number; tipo: 'sim' | 'nao' }> = ({ x, y, k, z = 1.3, tipo }) => <g transform={`translate(${x} ${y}) scale(${z})`}><SeloBase x={0} y={0} k={k} tipo={tipo} /></g>;
const TOM = [['#A9DB7E', '#4C9C54', '#1B5439', '#DDF2B4'], ['#83C672', '#37804E', '#154636', '#C0E49E'], ['#69AC6C', '#29653F', '#103A30', '#A5D298']];
export const NOVA = ['#E4F5A6', '#9CCB55', '#4C7A2C', '#F4FBD0'];
const SECO = ['#E8D089', '#B99A45', '#6E5320', '#F2E2B0'];
const CORACAO = 'M0 0 C-26 26 -98 16 -104 -48 C-108 -120 -44 -168 0 -216 C44 -168 108 -120 104 -48 C98 16 26 26 0 0 Z';
/* os recortes até à margem [x da ponta de dentro, y, comprimento, ângulo, meia largura] e os buracos fechados [x, y, rx, ry, ângulo] */
const CORTES: [number, number, number, number, number][] = [[46, -40, 96, -8, 9], [44, -84, 96, -24, 10], [33, -126, 84, -38, 9]];
const FUROS: [number, number, number, number, number][] = [[21, -36, 11, 6, -12], [21, -76, 12, 6.5, -24], [17, -116, 10, 5.5, -36], [11, -151, 7, 4, -46]];
const buracos = (f: number, extra: object) => [-1, 1].map((d) => <g key={d} transform={`scale(${d} 1)`} {...extra}>
  {CORTES.map(([x, y, l, a, w], i) => { const k = cl(f * 1.3 - i * 0.1); return k <= 0 ? null : <path key={i} transform={`translate(${x + (1 - k) * 62} ${y + (1 - k) * 62 * Math.tan((a * Math.PI) / 180)}) rotate(${a})`} d={`M0 0 C2 ${-w * k} 24 ${-w * k} ${l} ${-w * 1.7 * k} V${w * 1.7 * k} C24 ${w * k} 2 ${w * k} 0 0 Z`} />; })}
  {FUROS.map(([x, y, a, b, g], i) => { const k = cl(f * 1.4 - 0.1 * i); return k <= 0 ? null : <ellipse key={i} transform={`translate(${x} ${y}) rotate(${g})`} rx={a * k} ry={b * k} />; })}</g>);
/* máscaras partilhadas por todas as folhas com o mesmo f; o contorno escuro sai da diferença entre as duas */
export const Furada: React.FC<{ id: string; f: number }> = ({ id, f }) => (
  <defs>{[0, 1].map((k) => <mask key={k} id={`${id}${k}`} maskUnits="userSpaceOnUse" x={-170} y={-260} width={340} height={320}><rect x={-170} y={-260} width={340} height={320} fill={k ? '#000' : '#fff'} />{k === 1 && <path d={CORACAO} fill="#fff" stroke="#000" strokeWidth={7} />}{buracos(f, k ? { fill: '#000', stroke: '#000', strokeWidth: f > 0.02 ? 6 : 0 } : { fill: '#000' })}</mask>)}</defs>
);
/* a folha: pé em 0,0, ponta em 0,-216. id: o da <Furada> que lhe dá os buracos */
export const FolhaM: React.FC<{ id: string; c?: string[] }> = ({ id, c = TOM[0] }) => (
  <g strokeLinecap="round" strokeLinejoin="round"><path d={CORACAO} fill={c[2]} mask={`url(#${id}0)`} />
    <g mask={`url(#${id}1)`}><path d={CORACAO} fill={c[1]} /><path d="M0 0 C26 26 98 16 104 -48 C108 -120 44 -168 0 -216 Z" fill={c[2]} opacity={0.32} />
      <path d="M-24 -4 C-74 2 -92 -30 -84 -66 C-66 -36 -46 -20 -24 -4 Z M-62 -104 C-54 -132 -30 -156 -10 -182 C-14 -150 -28 -124 -62 -104 Z" fill={c[0]} opacity={0.7} />
      <path d={[-1, 1].map((d) => `M0 -14 Q${d * 44} -28 ${d * 92} -18 M0 -56 Q${d * 44} -68 ${d * 96} -80 M0 -98 Q${d * 38} -114 ${d * 78} -138 M0 -136 Q${d * 22} -152 ${d * 44} -176`).join(' ')} fill="none" stroke={c[3]} strokeWidth={3} opacity={0.75} /></g>
    <path d="M0 4 V-206" stroke={c[3]} strokeWidth={5} fill="none" /></g>
);
/* a folha ainda enrolada, um charuto claro: pé em 0,0, ~220 de alto */
export const Rolo: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g strokeLinecap="round" strokeLinejoin="round"><path d="M-9 6 C-30 -50 -26 -150 2 -222 C26 -150 32 -50 11 6 Z" fill={NOVA[1]} stroke={NOVA[2]} strokeWidth={5} />
    <path d="M12 -2 C28 -60 22 -150 2 -218 C6 -150 -14 -70 -4 0 Z" fill={NOVA[2]} opacity={0.35} /><path d="M-14 -30 C-20 -80 -16 -130 -4 -170" stroke={NOVA[3]} strokeWidth={6} fill="none" /><path d="M2 -216 C10 -150 -16 -80 -2 0" stroke={NOVA[2]} strokeWidth={3.5} fill="none" />{children}</g>
);
/* a monstera inteira, sem vaso: raiz em 0,0, ~470 de alto. f: quanto dos buracos já se abriu */
export const Monstera: React.FC<{ t: number; murcha?: number; cresce?: number; f?: number; id?: string; n?: number }> = ({ t, murcha: m = 0, cresce = 1, f = 1, id = 'mo', n = 11 }) => {
  const r = rng(23), fs = Array.from({ length: n }, (_, i) => ({ q: (((i * 4) % n) / (n - 1) - 0.5) * 2, a: r(), z: i / (n - 1) }));
  return <g strokeLinecap="round"><Furada id={id} f={f} />{fs.map(({ q, a, z }, i) => {
    const g = cl(cresce * 1.5 - (1 - z) * 0.3 - a * 0.2), H = (375 - Math.abs(q) * 90 - z * 165 + a * 40) * g, ang = q * (56 + m * 30) + Math.sin(t * 1.2 + a * 6) * 1.6, c = TOM[(i + 1) % 3].map((x, k) => mistura(x, SECO[k], m * 0.7));
    return <g key={i} transform={`rotate(${ang})`}><path d={`M0 0 Q${q * 34} ${-H * 0.55} 0 ${-H}`} fill="none" stroke={c[2]} strokeWidth={13} /><path d={`M0 0 Q${q * 34} ${-H * 0.55} 0 ${-H}`} fill="none" stroke={c[0]} strokeWidth={6} />
      <g transform={`translate(0 ${-H}) rotate(${q * 36 + (q < 0 ? -1 : 1) * m * 95 + Math.sin(t * 1.7 + a * 9) * 3}) scale(${(0.88 + a * 0.2) * g})`}><FolhaM id={id} c={c} /></g></g>; })}</g>;
};
export const planta: PlantaPropria = ({ t, murcha, cresce }) => <Monstera t={t} murcha={murcha} cresce={cresce} />;
export const NoVaso: React.FC<{ t: number; f?: number; id: string; s?: number; w?: number; cor?: string; murcha?: number; cresce?: number; n?: number }> = ({ t, id, s = 1, w = 300, cor = 'azul', ...p }) => (
  <g transform={`scale(${s})`}><g transform={`translate(0 ${-(w * 0.8) + 4})`}><Monstera t={t} id={id} {...p} /></g><Vaso w={w} h={w * 0.8} cor={VASOS[cor]} id={`v${id}`} /></g>
);
/* a lupa: o centro da lente em 0,0; o que está dentro é recortado pelo círculo */
export const Lupa: React.FC<{ r?: number; id: string; children?: React.ReactNode }> = ({ r = 200, id, children }) => (
  <g><g transform="rotate(42)" strokeLinejoin="round"><rect x={r - 4} y={-20} width={56} height={40} fill="#F2C14E" stroke="#5E3418" strokeWidth={6} /><rect x={r + 46} y={-32} width={r * 0.95} height={64} rx={32} fill="#8E3B2E" stroke="#4A1D16" strokeWidth={6} /><path d={`M${r + 74} -12 h${r * 0.6}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.45} /></g>
    <defs><clipPath id={id}><circle r={r} /></clipPath></defs><g clipPath={`url(#${id})`}>{children}</g>
    <circle r={r} fill="none" stroke="#5E3418" strokeWidth={34} /><circle r={r} fill="none" stroke="#F2C14E" strokeWidth={22} /><path d={`M${-r * 0.72} ${-r * 0.28} A${r * 0.78} ${r * 0.78} 0 0 1 ${-r * 0.2} ${-r * 0.75}`} fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={0.75} /></g>
);
/* células da folha vistas à lupa; as três manchas morrem quando k passa de 0 a 1 */
export const Celulas: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <g><rect x={-300} y={-300} width={600} height={600} fill="#4C7A2C" /><ellipse cx={-20} cy={-6} rx={104 * cl(k * 1.2)} ry={84 * cl(k * 1.2)} fill="#3A1A0E" />{Array.from({ length: 11 * 11 }, (_, i) => {
    const l = Math.floor(i / 11), x = ((i % 11) - 5) * 54 + (l % 2) * 27, y = (l - 5) * 47, d = Math.min(Math.hypot(x + 20, (y + 10) * 1.3)), g = d < 88 ? cl(k * 1.6 - d / 260) : 0;
    return <g key={i} transform={`translate(${x} ${y}) scale(${1 - 0.45 * g + Math.sin(t * 2 + i * 1.7) * 0.015}) rotate(${g * 25})`} opacity={1 - cl(g * 3 - 2) * 0.9}><path d="M0 -29 L25 -14.5 V14.5 L0 29 L-25 14.5 V-14.5 Z" fill={mistura(['#B7DE72', '#A5D163', '#C5E886'][i % 3], '#8A5226', g)} stroke={mistura('#5E9438', '#4A2417', g)} strokeWidth={5} strokeLinejoin="round" /><circle cx={-3} cy={2} r={7.5} fill={mistura('#5E9438', '#3A1A0E', g)} /><circle cx={9} cy={-10} r={3.5} fill="#fff" opacity={0.6 * (1 - g)} /></g>; })}</g>
);
/* o chão da floresta: troncos, folhagem escura e feixes de sol que aparecem e somem */
export const MANCHAS = [[190, 1500, 0], [470, 1610, 1.3], [760, 1480, 2.4], [930, 1620, 3.5], [330, 1690, 4.4]];
export const Floresta: React.FC<{ t: number }> = ({ t }) => {
  const r = rng(9);
  return <g><Fundo id="flo" c={['#3F8A63', '#1D5847', '#0A2A2B']} cy={0.35} />
    {[[70, 90], [300, 54], [640, 62], [985, 110], [820, 40]].map(([x, w], i) => <g key={i}><path d={`M${x - w / 2} 1440 C${x - w * 0.3} 900 ${x - w * 0.35} 300 ${x - w * 0.4} -400 H${x + w * 0.4} C${x + w * 0.35} 300 ${x + w * 0.3} 900 ${x + w / 2} 1440 Z`} fill={i % 2 ? '#24453A' : '#4A3428'} stroke="#12261F" strokeWidth={5} /><path d={`M${x - w * 0.2} 1300 V-300`} stroke="#fff" strokeWidth={5} opacity={0.1} /></g>)}
    {Array.from({ length: 34 }, (_, i) => { const x = r() * 1300 - 110, y = 40 + r() * 470, s = 0.9 + r() * 1.2; return <path key={i} d="M0 10 C-44 -14 -40 -76 0 -112 C40 -76 44 -14 0 10 Z" fill={['#14473A', '#1D5E46', '#0F3A33'][i % 3]} stroke="#0A2A2B" strokeWidth={3} transform={`translate(${x} ${y}) rotate(${r() * 360 + Math.sin(t + i) * 4}) scale(${s})`} />; })}
    <path d="M-400 1420 Q540 1340 1480 1420 V2400 H-400 Z" fill="#3B2A20" /><path d="M-400 1420 Q540 1340 1480 1420" fill="none" stroke="#6E8F4A" strokeWidth={18} />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d="M0 8 C-24 -6 -20 -34 0 -48 C20 -34 24 -6 0 8 Z" fill={['#8A5A2C', '#A8743A', '#6B4526'][i % 3]} transform={`translate(${(i * 197) % 1080} ${1460 + (i * 83) % 330}) rotate(${i * 71})`} opacity={0.8} />)}
    {MANCHAS.map(([x, y, f], i) => { const o = cl(Math.sin(t * 1.7 + f) * 1.6 + 0.35); return <g key={i} opacity={o}><path d={`M${x + 210} -200 h90 L${x + 125} ${y} h-250 Z`} fill="#FFE79A" opacity={0.2} /><ellipse cx={x} cy={y} rx={125} ry={34} fill="#FFE27A" opacity={0.85} /><ellipse cx={x} cy={y} rx={80} ry={20} fill="#FFF8CF" /></g>; })}</g>;
};
/* a planta a trepar por um tutor de musgo; a folha do topo abre-se com k. raiz do tutor em 0,0 */
export const Trepa: React.FC<{ t: number; k: number; id: string }> = ({ t, k, id }) => (
  <g strokeLinecap="round"><Furada id={id} f={1} /><rect x={-30} y={-760} width={60} height={760} rx={26} fill="#7A5A34" stroke="#432A17" strokeWidth={5} />
    {Array.from({ length: 60 }, (_, i) => <path key={i} d="M-9 0 q9 -14 18 0" stroke={i % 2 ? '#A9B65A' : '#5E7A35'} strokeWidth={5} fill="none" transform={`translate(${((i * 17) % 44) - 22} ${-14 - i * 12.2})`} />)}
    <path d="M10 0 C46 -130 -40 -230 6 -350 C44 -450 -30 -560 4 -690" fill="none" stroke="#1B5439" strokeWidth={26} /><path d="M10 0 C46 -130 -40 -230 6 -350 C44 -450 -30 -560 4 -690" fill="none" stroke="#6FB062" strokeWidth={16} />
    {[-150, -300, -450].map((y) => <path key={y} d={`M${y % 200 ? 14 : -14} ${y} q34 18 30 52`} stroke="#A87A52" strokeWidth={7} fill="none" />)}
    {([[-1, -110, 0.95], [1, -210, 1.05], [-1, -330, 1.12], [1, -440, 1.15], [-1, -570, 1.18]] as const).map(([d, y, s], i) => <g key={i} transform={`translate(0 ${y}) rotate(${d * (58 + Math.sin(t * 1.3 + i) * 2)})`}><path d="M0 0 V-120" stroke="#1B5439" strokeWidth={13} /><path d="M0 0 V-120" stroke="#8CC777" strokeWidth={6} /><g transform={`translate(0 -116) rotate(${d * 34}) scale(${s})`}><FolhaM id={id} c={TOM[i % 3]} /></g></g>)}
    <g transform={`translate(4 -690) rotate(${8 + Math.sin(t * 1.5) * 2})`}>{k < 0.12 ? <g transform="scale(1.05)"><Rolo /></g> : <g transform={`scale(${lerp(0.22, 1.35, k)} ${lerp(1.05, 1.35, k)})`}><FolhaM id={id} c={NOVA.map((x, i) => mistura(x, TOM[0][i], k * 0.5))} /></g>}</g></g>
);
/* faísca de quando um buraco se abre */
export const Estalo: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${-24 - k * 34} V${-44 - k * 52}`} stroke="#FFF3B0" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}</g>;

/* 0. a cena do crime: buracos a abrir-se na folha, a lupa à procura e a gata com cara de culpada */
const Hook: Cena = ({ t, w }) => {
  const f = pr(t, w('punching') - 0.1, 0.9), p = pr(t, 0.5, 2.2);
  return (
    <Cam de={[470, 900, 1.55]} a={[540, 1040, 1]} k={pr(t, 0.4, 1.7)} t={t}>
      <Lugar lugar="cozinha" t={t} /><circle cx={440} cy={960} r={560} fill="url(#luz)" opacity={0.75} />
      <Furada id="h0" f={0} /><Furada id="h1" f={f} />{[-74, 74].map((a, i) => <g key={a} transform={`translate(400 1340) rotate(${a + Math.sin(t * 1.3 + i) * 2})`}><path d="M0 0 V-150" stroke="#1B5439" strokeWidth={15} /><path d="M0 0 V-150" stroke="#8CC777" strokeWidth={7} /><g transform={`translate(0 -144) rotate(${a * 0.35}) scale(1.05)`}><FolhaM id="h0" c={TOM[1 + i]} /></g></g>)}
      <path d="M400 1345 V1220" stroke="#1B5439" strokeWidth={34} /><path d="M400 1345 V1220" stroke="#8CC777" strokeWidth={22} /><g transform="translate(400 1560)"><Vaso w={300} h={236} cor={VASOS.rosa} id="vh0" /></g><g transform={`translate(400 1230) rotate(${-7 + Math.sin(t * 1.4) * 2}) scale(2.9)`}><FolhaM id="h1" /></g>
      {[[320, 1090], [530, 960], [350, 850], [560, 1110]].map(([x, y], i) => <Estalo key={i} x={x} y={y} s={1.5} k={cl((t - w('punching') - i * 0.16) / 0.5)} />)}
      <g transform="translate(850 1600) scale(.98)"><Gata t={t} olha={-1} /></g>
      <g transform={`translate(${lerp(760, 610, p) + Math.sin(t * 2) * 14} ${lerp(720, 850, p)}) scale(.62)`}><Lupa id="lh"><rect x={-220} y={-220} width={440} height={440} fill="#DDF3EA" opacity={0.35} /></Lupa></g>
      {[[850, 1090, 1.1, -6], [975, 1050, 0.8, 20]].map(([x, y, s, g], i) => <text key={i} x={0} y={0} transform={`translate(${x} ${y}) rotate(${g + Math.sin(t * 4 + i) * 6}) scale(${s * mo(t, w('leaves') - 0.3 + i * 0.15)})`} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={190} fill="#FFC94D" stroke="#3B1547" strokeWidth={22} paintOrder="stroke">?</text>)}
    </Cam>
  );
};
/* 1. a gata está inocente; a planta faz os buracos sozinha */
const Gato: Cena = ({ b, t, w }) => {
  const e = w('makes') - 0.2, p = pr(t, e, 0.8), f = pr(t, w('holes') - 0.1, 0.9);
  return (
    <Cam de={[290, 1270, 1.5]} a={[540, 1060, 1]} k={p} t={t}>
      <Mesa modo="tarde" t={t} cor={AMEIXA} parede="#C96F6A" /><Raios t={t} k={0.6} />
      <g transform="translate(235 1590) scale(1.04)"><Gata t={t} olha={lerp(0, 0.9, p)} /></g><Selo x={235} y={1000} k={mo(t, w('cat') + 0.25)} z={1.15} tipo="sim" />
      <g transform={`translate(745 1580) scale(${1 + 0.05 * Math.sin((t - w('holes')) * 16) * cl(1.2 - Math.abs(t - w('holes') - 0.4) * 1.6)})`}><NoVaso t={t} f={f} id="g1" s={0.82} /></g>
      {[[600, 1150], [740, 1030], [890, 1160], [700, 1230]].map(([x, y], i) => <Estalo key={i} x={x} y={y} s={1.4} k={cl((t - w('holes') - i * 0.14) / 0.5)} />)}
      <Etiqueta x={250} y={1680} k={mo(t, w('cat') + 0.4)} tam={52} cor="#1F6B45">Not guilty</Etiqueta>
    </Cam>
  );
};
/* 2. a folha enrolada e, à lupa, as células que morrem */
const Morrem: Cena = ({ b, t, w }) => {
  const l = mo(t, w('groups') - 0.6, 0.6), k = pr(t, w('die') - 0.35, 1.2);
  return (
    <Cam de={[330, 1000, 1.45]} a={[540, 1040, 1]} k={pr(t, w('rolled') + 0.2, 1.3)} t={t}><Fundo id="mor" c={['#F7C6A0', '#D9776A', '#6B2A52']} /><circle cx={330} cy={1000} r={520} fill="url(#luz)" opacity={0.6} />
      <Furada id="mf" f={1} /><g transform="translate(120 1790) rotate(-46) scale(2.5)"><FolhaM id="mf" c={TOM[2]} /></g><g transform="translate(560 1860) rotate(52) scale(2.3)"><FolhaM id="mf" c={TOM[1]} /></g>
      <path d="M330 1900 C350 1700 300 1560 326 1400" fill="none" stroke="#1B5439" strokeWidth={48} strokeLinecap="round" /><path d="M330 1900 C350 1700 300 1560 326 1400" fill="none" stroke="#8CC777" strokeWidth={34} strokeLinecap="round" />
      <g transform={`translate(326 1420) rotate(${2 + Math.sin(t * 1.3) * 2}) scale(3.5 3.6)`}><Rolo>{[[-4, -70], [2, -104], [-3, -138]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={4.2} ry={5.6} fill="#8A5226" opacity={l} />)}</Rolo></g>
      <path d="M336 1050 L560 900 M336 1070 L590 1230" stroke="#FFF3D6" strokeWidth={6} strokeDasharray="16 14" opacity={l * 0.9} />
      <g transform={`translate(${lerp(1200, 725, l)} 1060) scale(${1.28 * l})`}><Lupa id="lm"><Celulas t={t} k={k} /></Lupa></g>
      <Etiqueta x={725} y={740} k={mo(t, w('cells') - 0.1)} tam={54} cor="#1F6B45">Tiny cells</Etiqueta>
    </Cam>
  );
};
/* 3. a folha desenrola-se e o buraco cresce com ela */
const Cresce: Cena = ({ b, t, w }) => {
  const u = pr(t, b.t0 + 0.35, 1.1), g = pr(t, w('grows') - 0.7, 1.9), s = lerp(1.35, 3.7, g);
  return (
    <Cam de={[540, 1220, 1.35]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.6, 2.4)} t={t}><Lugar lugar="janela" t={t} /><Raios t={t} /><circle cx={540} cy={1000} r={600} fill="url(#halo)" opacity={0.7} />
      <Furada id="cr" f={lerp(0.16, 1, g)} />
      <path d={`M540 1800 Q${560 + Math.sin(t) * 8} 1600 540 1440`} fill="none" stroke="#1B5439" strokeWidth={40} strokeLinecap="round" /><path d={`M540 1800 Q${560 + Math.sin(t) * 8} 1600 540 1440`} fill="none" stroke="#8CC777" strokeWidth={27} strokeLinecap="round" />
      <g transform={`translate(540 1440) rotate(${Math.sin(t * 1.5) * 2.5})`}>{u < 0.1 ? <g transform="scale(1.6)"><Rolo /></g> : <g transform={`scale(${s * lerp(0.2, 1, u)} ${lerp(1.6, s, u)})`}><FolhaM id="cr" c={NOVA.map((x, i) => mistura(x, TOM[0][i], g))} /></g>}</g>
      {g > 0.05 && g < 0.95 && [-1, 1].map((d) => <path key={d} d={`M${540 + d * (110 * s + 20)} 1130 h${d * 60} m${-d * 24} -24 l${d * 24} 24 l${-d * 24} 24`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      <Etiqueta x={540} y={1610} k={mo(t, w('grows'))} tam={56} cor="#1F6B45">The gap grows too</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 4. para que servem? três palpites e um grande ponto de interrogação */
const Duvida: Cena = ({ b, t, w }) => {
  const e = w('for') - 0.2;
  return (
    <Cam de={[540, 1000, 1.3]} a={[540, 1040, 1]} k={pr(t, b.t0, 1.8)} t={t}><Fundo id="duv" c={['#8E6CC9', '#5A3A96', '#231046']} /><Furada id="du" f={1} />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 263) % 1080} cy={500 + (i * 167) % 1200} r={4 + (i % 3) * 3} fill="#FFE79A" opacity={0.3 + 0.6 * Math.abs(Math.sin(t * 1.5 + i))} />)}
      <circle cx={540} cy={1080} r={470} fill="url(#halo)" opacity={0.6} /><g transform={`translate(540 1500) rotate(${Math.sin(t * 1.6) * 4}) scale(3.1)`}><FolhaM id="du" c={TOM[1]} /></g>
      <text transform={`translate(540 1330) scale(${mo(t, e, 0.5)}) rotate(${Math.sin(t * 3) * 6})`} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={520} fill="#FFC94D" stroke="#2A0F4E" strokeWidth={42} paintOrder="stroke">?</text>
      <Medalhao x={215} y={690} t={t} em={w('Nobody') - 0.3} cor="#F6A63C" s={1.1}><circle r={40} fill="#FFE27A" stroke="#fff" strokeWidth={6} />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -54 V-78" stroke="#FFE27A" strokeWidth={12} strokeLinecap="round" transform={`rotate(${i * 45 + t * 20})`} />)}</Medalhao>
      <Medalhao x={865} y={690} t={t} em={w('Nobody')} cor="#3C8FB8" s={1.1}><path d="M0 -66 C36 -14 52 10 52 32 A52 52 0 0 1 -52 32 C-52 10 -36 -14 0 -66 Z" fill="#BFE9F7" stroke="#fff" strokeWidth={6} /><path d="M-26 34 Q-24 58 0 62" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></Medalhao>
      <Medalhao x={865} y={1500} t={t} em={w('Nobody') + 0.3} cor="#4FA58C" s={1.1}><path d="M-66 -22 H28 Q58 -24 52 -48 Q40 -66 22 -50 M-66 6 H56 M-50 34 H26 Q52 38 44 58 Q32 70 18 58" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" /></Medalhao>
      <Medalhao x={215} y={1500} t={t} em={w('Nobody') + 0.6} cor="#B9506E" s={1.1}><g strokeLinecap="round"><path d="M-46 -20 l-26 -16 M-50 8 h-28 M-44 34 l-24 18 M46 -20 l26 -16 M50 8 h28 M44 34 l24 18" stroke="#3A1430" strokeWidth={9} /><ellipse cy={10} rx={48} ry={54} fill="#F2683C" stroke="#3A1430" strokeWidth={6} /><circle cy={-48} r={24} fill="#3A1430" /><path d="M0 -40 V62" stroke="#3A1430" strokeWidth={6} />{[[-22, -8], [22, -8], [-20, 30], [20, 30]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={9} fill="#3A1430" />)}</g></Medalhao>
    </Cam>
  );
};
/* 5. o chão da floresta, com manchas de sol que vão e vêm */
const Manchas: Cena = ({ b, t, w }) => (
  <Cam de={[600, 640, 1.3]} a={[540, 1080, 1]} k={pr(t, w('forest') - 0.6, 1.8)} t={t}><Floresta t={t} />
    <g transform="translate(560 1510) scale(.92)"><Monstera t={t} id="fm" /></g><Po t={t} n={34} />
    <Etiqueta x={620} y={1745} k={mo(t, w('patches') - 0.1)} tam={56} cor="#A8660F">Patches of sun</Etiqueta></Cam>
);
/* 6. de cima: a inteira é pequena, a dos buracos é larga e apanha mais manchas */
const Larga: Cena = ({ b, t, w }) => {
  const g = mo(t, w('wider') - 0.3, 0.7), pts = [[250, 780, 0.2], [700, 830, 1.6], [860, 1130, 2.9], [620, 1300, 0.9], [330, 1480, 2.2], [930, 1420, 4.1], [150, 1130, 3.4], [760, 1010, 5]];
  const o = (f: number) => cl(Math.sin(t * 2.1 + f) * 1.7 + 0.3);
  return (
    <Cam de={[330, 1140, 1.3]} a={[540, 1060, 1]} k={pr(t, b.t0 + 0.2, 1.8)} t={t}><rect x={-400} y={-400} width={1880} height={2720} fill="#4A3324" />
      {Array.from({ length: 90 }, (_, i) => <path key={i} d="M0 8 C-24 -6 -20 -34 0 -48 C20 -34 24 -6 0 8 Z" fill={['#6B4526', '#7E5630', '#5A3A24', '#5F6B35'][i % 4]} stroke="#33211A" strokeWidth={2} transform={`translate(${(i * 251) % 1300 - 110} ${(i * 173) % 1900}) rotate(${i * 77}) scale(${1.3 + (i % 3) * 0.4})`} />)}
      <Furada id="l0" f={0} /><Furada id="l1" f={1} />
      <g transform={`translate(245 1270) rotate(-6) scale(1.5)`}><FolhaM id="l0" c={TOM[1]} /></g>
      <g transform={`translate(715 1470) rotate(${5 + Math.sin(t) * 1.5}) scale(${lerp(1.5, 3.1, g)})`}><FolhaM id="l1" /></g>
      {pts.map(([x, y, f], i) => <g key={i} opacity={o(f)}><circle cx={x} cy={y} r={105} fill="#FFE27A" opacity={0.42} /><circle cx={x} cy={y} r={70} fill="#FFF6C4" opacity={0.6} /></g>)}
      <Etiqueta x={245} y={1370} k={mo(t, b.t0 + 0.3)} tam={50}>Whole leaf</Etiqueta><Etiqueta x={715} y={1600} k={mo(t, w('holes'))} tam={54} cor="#1F6B45">Holes, but wider</Etiqueta>
    </Cam>
  );
};
/* 7. a pequenina ao lado da crescida */
const Nova: Cena = ({ b, t, w }) => (
  <Cam de={[290, 1370, 1.75]} a={[540, 1040, 1]} k={pr(t, w('simply') - 0.6, 1.4)} t={t}><Lugar lugar="quarto" t={t} /><circle cx={600} cy={1050} r={620} fill="url(#luz)" opacity={0.5} />
    <g transform="translate(700 1560)"><NoVaso t={t} id="n1" s={1.18} cor="terracota" /></g>
    <g transform={`translate(235 1580) rotate(${Math.sin(t * 2.4) * 2}) scale(1 ${1 + 0.03 * Math.sin(t * 5)})`}><NoVaso t={t} f={0} n={5} id="n0" s={0.6} cor="lilas" /></g>
    <Etiqueta x={235} y={1665} k={mo(t, w('young') - 0.1)} tam={52} cor="#A8456A">Still young</Etiqueta><Etiqueta x={710} y={1665} k={mo(t, w('young') + 0.2)} tam={52} cor="#1F6B45">Grown up</Etiqueta></Cam>
);
/* 8. o sol e a lua passam; a folha inteira fica igual */
const Inteira: Cena = ({ b, t, w }) => {
  const c = ((t - b.t0) / 1.5) % 2, dia = c < 1, a = Math.PI * (c % 1), esc = lerp(0.5, 0, cl(Math.sin(a) * 2)) + (dia ? 0 : 0.35);
  return (
    <Cam de={[540, 1100, 1.25]} a={[540, 1040, 1]} k={pr(t, b.t0, 2)} t={t}><Fundo id="int" c={dia ? ['#FFE6B0', '#F3A765', '#B8574A'] : ['#6C7BC9', '#38448F', '#141A4A']} />
      <g transform={`translate(${540 - Math.cos(a) * 440} ${1010 - Math.sin(a) * 400})`}><circle r={190} fill="url(#halo)" opacity={0.8} />{dia ? <circle r={76} fill="#FFD976" stroke="#E0A03A" strokeWidth={6} /> : <path d="M20 -74 A76 76 0 1 0 66 44 A62 62 0 0 1 20 -74 Z" fill="#FFF3D0" stroke="#C9BFA0" strokeWidth={5} />}</g>
      <path d="M-400 1500 Q540 1440 1480 1500 V2400 H-400 Z" fill="#7A4A3A" /><path d="M540 1640 V1420" stroke="#1B5439" strokeWidth={40} strokeLinecap="round" /><path d="M540 1640 V1420" stroke="#8CC777" strokeWidth={26} strokeLinecap="round" />
      <Furada id="in" f={0} /><g transform={`translate(540 1430) rotate(${Math.sin(t * 1.6) * 2}) scale(3.05)`}><FolhaM id="in" c={TOM[1]} /></g>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#141A4A" opacity={esc * 0.4} />
      <Etiqueta x={540} y={1610} k={mo(t, w('stay') - 0.1)} tam={60} cor="#A8541B">Stays whole</Etiqueta>
    </Cam>
  );
};
/* 9. perto da janela, a trepar, a folha nova abre-se com buracos */
const Trepar: Cena = ({ b, t, w }) => (
  <Cam de={[560, 760, 1.6]} a={[540, 1040, 1]} k={pr(t, w('give') - 0.4, 1.6)} t={t}><Mesa modo="sol" t={t} cor={DAMASCO} parede="#5E9E93" /><Raios t={t} k={1.2} />
    <g transform="translate(540 1400) scale(.98)"><Trepa t={t} k={pr(t, w('new') - 0.2, 1.6)} id="tr" /></g><g transform="translate(540 1620)"><Vaso w={330} h={250} cor={VASOS.azul} id="vtr" /></g>
    <Etiqueta x={255} y={1690} k={mo(t, w('light') - 0.1)} tam={50} cor="#A8660F">Good light</Etiqueta><Etiqueta x={750} y={1690} k={mo(t, w('climb') - 0.2)} tam={50} cor="#1F6B45">A pole to climb</Etiqueta><Po t={t} /></Cam>
);
const cenas: (Cena | null)[] = [Hook, Gato, Morrem, Cresce, Duvida, Manchas, Larga, Nova, Inteira, Trepar, null, null];
export default cenas;
