// Artigo «scale insects on houseplants», o vídeo do narrador. As peças (a folha de violino, a figueira,
// a cochonilha-lapa, o cotonete, o borrifador) servem também o vídeo da planta.
import React from 'react';
import { Etiqueta, Po, Raios, Selo as SeloBase, cl, lerp, mo, pr, rng } from '../arte';
import { Dedo, Lugar, VASOS, type PlantaPropria } from '../artigo';
import { mistura } from '../flora';
import { Cam, Fundo, type Cena } from '../palco';
import { Vaso } from '../plantas';

const Selo: React.FC<{ x: number; y: number; k: number; z?: number; tipo: 'sim' | 'nao' }> = ({ x, y, k, z = 1.2, tipo }) => <g transform={`translate(${x} ${y}) scale(${z})`}><SeloBase x={0} y={0} k={k} tipo={tipo} /></g>;
const TOM = [['#A9DB7E', '#4C9C54', '#1B5439', '#DDF2B4'], ['#83C672', '#37804E', '#154636', '#C0E49E'], ['#69AC6C', '#29653F', '#103A30', '#A5D298']];
export const NOVA = ['#E4F5A6', '#9CCB55', '#4C7A2C', '#F4FBD0'];
const SECO = ['#E8D089', '#B99A45', '#6E5320', '#F2E2B0'];
/* a folha de violino: pé em 0,0, ponta em 0,-260; cintura estreita e topo largo */
const VIOLINO = 'M0 0 C-30 8 -62 -8 -66 -46 C-70 -78 -46 -92 -50 -116 C-54 -140 -104 -150 -104 -198 C-104 -246 -52 -262 0 -256 C52 -262 104 -246 104 -198 C104 -150 54 -140 50 -116 C46 -92 70 -78 66 -46 C62 -8 30 8 0 0 Z';
const NERVOS = [-1, 1].map((d) => `M0 -22 Q${d * 30} -30 ${d * 54} -52 M0 -70 Q${d * 24} -82 ${d * 44} -104 M0 -114 Q${d * 44} -128 ${d * 86} -170 M0 -156 Q${d * 44} -172 ${d * 84} -216 M0 -196 Q${d * 28} -212 ${d * 48} -244`).join(' ');
export const Lira: React.FC<{ c?: string[]; verso?: boolean }> = ({ c = TOM[0], verso }) => {
  const k = verso ? [mistura(c[0], '#EDF6CE', 0.4), mistura(c[1], '#C5DD9A', 0.55), c[2], mistura(c[3], '#FFFBE0', 0.5)] : c;
  return <g strokeLinecap="round" strokeLinejoin="round"><path d={VIOLINO} fill={k[1]} stroke={k[2]} strokeWidth={5} />
    <path d="M0 0 C30 8 62 -8 66 -46 C70 -78 46 -92 50 -116 C54 -140 104 -150 104 -198 C104 -246 52 -262 0 -256 Z" fill={k[2]} opacity={verso ? 0.14 : 0.3} />
    <path d="M-28 -12 C-56 -20 -60 -46 -50 -70 C-44 -48 -38 -30 -28 -12 Z M-40 -140 C-84 -156 -100 -190 -84 -224 C-74 -190 -62 -164 -40 -140 Z" fill={k[0]} opacity={0.75} />
    <path d={NERVOS} fill="none" stroke={k[3]} strokeWidth={3.4} opacity={0.8} /><path d="M0 4 V-248" stroke={k[3]} strokeWidth={verso ? 11 : 6.5} />{verso && <path d="M4 4 V-240" stroke={k[2]} strokeWidth={2.5} opacity={0.5} />}</g>;
};
/* a cochonilha-lapa: carapaça oval castanha em cúpula, centro em 0,0, ~100 de largo. acorda: 0..1 os olhos espreitam */
export const Lapa: React.FC<{ t: number; acorda?: number; i?: number; patas?: number; olha?: number }> = ({ t, acorda = 0, i = 0, patas = 0, olha = 0 }) => {
  const pisca = (t * 0.43 + i * 0.27) % 1 > 0.94 ? 0.12 : 1;
  return <g strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx={5} cy={36} rx={62} ry={13} fill="#1B0A1E" opacity={0.28} />
    {patas > 0 && [-1, 1].map((d) => [0, 1, 2].map((q) => <path key={`${d}${q}`} d={`M${d * (18 + q * 14)} 26 q${d * 10} ${16 * patas} ${d * (16 + Math.sin(t * 9 + q * 2 + d) * 7)} ${22 * patas}`} stroke="#3A1A0E" strokeWidth={6} fill="none" />))}
    <path d="M-56 30 C-62 -8 -36 -46 0 -46 C36 -46 62 -8 56 30 Q0 46 -56 30 Z" fill="#9A5A2C" stroke="#46200F" strokeWidth={6} />
    <path d="M12 -45 C44 -38 60 -6 56 30 Q36 38 14 39 C34 12 32 -20 12 -45 Z" fill="#5A2C14" opacity={0.55} />
    <path d="M-40 26 C-42 -4 -24 -28 0 -30 M-22 32 C-22 10 -12 -8 4 -12" stroke="#D79A5C" strokeWidth={5} fill="none" opacity={0.75} /><ellipse cx={-22} cy={-22} rx={13} ry={7} fill="#fff" opacity={0.6} transform="rotate(-36 -22 -22)" />
    {acorda > 0.02 && <g transform={`translate(0 14) scale(${acorda})`}>{[-19, 19].map((x) => <g key={x} transform={`translate(${x} 0) scale(1 ${pisca})`}><circle r={16} fill="#FFFDF0" stroke="#46200F" strokeWidth={4.5} /><circle cx={olha * 6} cy={2} r={7.5} fill="#1B0A16" /><circle cx={olha * 6 - 3} cy={-2} r={2.5} fill="#fff" /></g>)}</g>}</g>;
};
/* a larva recém-nascida (crawler): pequena, clara, com patas */
export const Larva: React.FC<{ t: number; i?: number }> = ({ t, i = 0 }) => <g strokeLinecap="round">{[-1, 1].map((d) => [-14, 0, 14].map((x) => <path key={`${d}${x}`} d={`M${x} ${d * 9} l${Math.sin(t * 14 + x + i) * 6} ${d * 14}`} stroke="#8A4A12" strokeWidth={4.5} />))}<ellipse rx={27} ry={16} fill="#F6B04A" stroke="#8A4A12" strokeWidth={4.5} /><path d="M-6 -13 V13 M6 -13 V13" stroke="#C97A22" strokeWidth={3} /><circle cx={18} cy={-5} r={4} fill="#2B1322" /><circle cx={18} cy={5} r={4} fill="#2B1322" /></g>;
/* a figueira-lira sem vaso: raiz em 0,0, tronco e folhas de violino, ~480 de alto. lapas: 0..1 */
export const Figueira: React.FC<{ t: number; murcha?: number; cresce?: number; lapas?: number; acorda?: number; ponta?: number }> = ({ t, murcha: m = 0, cresce = 1, lapas = 0, acorda = 0, ponta }) => {
  const r = rng(31), fs = Array.from({ length: 12 }, (_, i) => ({ d: i % 2 ? 1 : -1, z: i / 11, a: r() })), H = 380 * cresce, v = Math.sin(t * 0.9) * 0.9;
  return <g transform={`rotate(${v})`} strokeLinecap="round" strokeLinejoin="round">
    <path d={`M0 6 C-12 ${-H * 0.3} 12 ${-H * 0.6} 0 ${-H}`} fill="none" stroke="#46291A" strokeWidth={32} /><path d={`M0 6 C-12 ${-H * 0.3} 12 ${-H * 0.6} 0 ${-H}`} fill="none" stroke="#A0744C" strokeWidth={21} /><path d={`M-5 0 C-16 ${-H * 0.3} 7 ${-H * 0.6} -5 ${-H}`} fill="none" stroke="#D3A777" strokeWidth={5} opacity={0.8} />
    {fs.map(({ d, z, a }, i) => { const g = cl(cresce * 1.6 - z * 0.5), c = TOM[(i + 1) % 3].map((x, k) => mistura(x, SECO[k], m * (0.5 + a * 0.5))), ang = d * (lerp(88, 24, z) + m * 46 + a * 10) + Math.sin(t * 1.4 + a * 9) * 2.4; return <g key={i} transform={`translate(${d * 6} ${-H * (0.3 + z * 0.7)}) rotate(${ang}) scale(${lerp(0.98, 0.8, z) * g})`}><path d="M0 0 V-34" stroke={c[2]} strokeWidth={14} /><g transform="translate(0 -28)"><Lira c={c} /></g></g>; })}
    {ponta !== undefined ? <g transform={`translate(0 ${-H}) rotate(${Math.sin(t * 1.6) * 3}) scale(${lerp(0.15, 1.05, ponta)} ${lerp(0.6, 1.05, ponta)})`}><Lira c={NOVA} /></g> : <g transform={`translate(0 ${-H}) scale(.74)`}><Lira c={TOM[0].map((x, k) => mistura(x, SECO[k], m * 0.6))} /></g>}
    {lapas > 0 && [[-2, -30, 0.44], [6, -78, 0.4], [-88, -210, 0.42], [98, -236, 0.42], [-60, -330, 0.38], [70, -372, 0.38], [4, -262, 0.42]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 53) % 40 - 20}) scale(${s * mo(lapas * 2, i * 0.14)})`}><Lapa t={t} i={i} acorda={acorda} /></g>)}</g>;
};
export const planta: PlantaPropria = ({ t, murcha, cresce }) => <Figueira t={t} murcha={murcha} cresce={cresce} />;
export const NoVaso: React.FC<{ id: string; s?: number; cor?: string } & React.ComponentProps<typeof Figueira>> = ({ id, s = 1, cor = 'creme', ...p }) => <g transform={`scale(${s})`}><g transform="translate(0 -236)"><Figueira {...p} /></g><Vaso w={290} h={240} cor={VASOS[cor]} id={`v${id}`} /></g>;
/* cotonete: a ponta de algodão em 0,0, o pau a subir */
export const Cotonete: React.FC = () => <g strokeLinecap="round" strokeLinejoin="round"><path d="M0 -60 V-560" stroke="#3A6C8A" strokeWidth={32} /><path d="M0 -60 V-560" stroke="#A9DDF2" strokeWidth={21} /><path d="M-5 -80 V-540" stroke="#fff" strokeWidth={5} opacity={0.8} /><path d="M-32 -70 C-54 -40 -36 16 0 16 C36 16 54 -40 32 -70 C26 -106 -26 -106 -32 -70 Z" fill="#FFFDF6" stroke="#8D9DA8" strokeWidth={5} /><path d="M-20 -60 Q-28 -30 -10 -6 M10 -76 Q22 -50 12 -22" stroke="#C9D5DC" strokeWidth={5} fill="none" /></g>;
/* mão que segura (vem de cima, à direita); o objeto passa em 0,0 */
export const MaoSegura: React.FC<{ manga?: string }> = ({ manga = '#2F8F8A' }) => <g strokeLinejoin="round" strokeLinecap="round"><path d="M150 -90 L560 -300 L640 -90 L190 70 Z" fill={manga} stroke="#134B4C" strokeWidth={5} /><path d="M190 -90 C110 -130 20 -110 -34 -66 C-58 -44 -40 -18 -12 -26 C-44 0 -34 30 -6 26 C-28 50 -10 76 22 66 C80 92 170 80 220 40 Z" fill="url(#pele)" stroke="#6E3A22" strokeWidth={5} /><path d="M-12 -26 Q30 -44 70 -34 M-6 26 Q36 10 74 16" fill="none" stroke="#6E3A22" strokeWidth={5} /></g>;
/* borrifador: o bico em 0,0, a apontar para a esquerda */
export const Borrifador: React.FC<{ cor?: string[]; aperta?: number }> = ({ cor = ['#F4A3BC', '#C75F86', '#7E1F4D'], aperta = 0 }) => <g strokeLinejoin="round" strokeLinecap="round"><path d={`M96 30 Q${70 + aperta * 22} 70 ${60 + aperta * 34} 122`} fill="none" stroke={cor[2]} strokeWidth={26} /><path d={`M96 30 Q${70 + aperta * 22} 70 ${60 + aperta * 34} 122`} fill="none" stroke="#FFF3DA" strokeWidth={15} />
  <path d="M96 170 Q74 200 66 260 V480 Q66 510 96 510 H270 Q300 510 300 480 V260 Q290 200 222 170 Z" fill={cor[0]} stroke={cor[2]} strokeWidth={6} /><path d="M66 320 Q180 296 300 320 V480 Q300 510 270 510 H96 Q66 510 66 480 Z" fill={cor[1]} opacity={0.75} /><rect x={112} y={20} width={96} height={156} fill="#FFF3DA" stroke={cor[2]} strokeWidth={6} /><path d="M0 -26 H190 Q250 -24 252 34 H20 Q0 34 0 12 Z" fill="#FFF3DA" stroke={cor[2]} strokeWidth={6} /><path d="M92 250 V460" stroke="#fff" strokeWidth={12} opacity={0.6} />
  <g transform="translate(184 408)"><circle r={52} fill="#fff" opacity={0.92} />{[[-14, 8, 19], [16, -4, 15], [6, 22, 10]].map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} fill="#BFE9F7" stroke="#3C8FB8" strokeWidth={4} />)}</g></g>;
export const Bolha: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => <g transform={`translate(${x} ${y})`} opacity={o}><circle r={r} fill="#DDF5FC" opacity={0.65} stroke="#6FB4CC" strokeWidth={3.5} /><circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.24} fill="#fff" /></g>;
export const Gota: React.FC<{ x: number; y: number; s?: number; g?: number; o?: number }> = ({ x, y, s = 1, g = 0, o = 1 }) => <path transform={`translate(${x} ${y}) rotate(${g}) scale(${s})`} d="M0 -26 C12 -8 18 2 18 11 A18 18 0 0 1 -18 11 C-18 2 -12 -8 0 -26 Z" fill="url(#agua)" stroke="#2C86A8" strokeWidth={3} opacity={o} />;
/* o caule em grande plano, na diagonal: desenha-se na vertical, x=0 no meio */
export const Caule: React.FC<{ w?: number }> = ({ w = 190 }) => { const r = rng(8); return <g strokeLinecap="round"><path d={`M${-w / 2} -1500 V1500 H${w / 2} V-1500 Z`} fill="#A0744C" stroke="#46291A" strokeWidth={9} /><path d={`M${w * 0.12} -1500 V1500 H${w / 2} V-1500 Z`} fill="#5E3A24" opacity={0.45} /><path d={`M${-w * 0.36} -1500 V1500`} stroke="#DDB98A" strokeWidth={14} opacity={0.65} />
  {Array.from({ length: 46 }, (_, i) => <path key={i} d={`M${(r() - 0.5) * w * 0.8} ${-1400 + i * 62} v${24 + r() * 44}`} stroke={i % 2 ? '#6B452C' : '#C79C6C'} strokeWidth={5} opacity={0.6} />)}{[-520, -40, 470].map((y) => <path key={y} d={`M${-w / 2} ${y} q${w / 2} 26 ${w} 0`} stroke="#5E3A24" strokeWidth={9} fill="none" opacity={0.8} />)}</g>; };

/* 0. os altos no caule abrem os olhos, um a um */
const ALTOS: [number, number, number][] = [[-20, -330, 1.9], [40, -120, 2.3], [-46, 90, 1.7], [44, 260, 1.9], [-30, 430, 1.6]];
const Hook: Cena = ({ t, w }) => {
  const e = w('alive') - 0.25;
  return (
    <Cam de={[540, 1010, 1.4]} a={[540, 1040, 1]} k={pr(t, w('fiddle-leaf') - 0.5, 1.6)} t={t}><Fundo id="hk" c={['#FFD98A', '#EE8E5A', '#8E2F4C']} /><Raios t={t} /><circle cx={540} cy={1000} r={620} fill="url(#halo)" opacity={0.8} />
      {[[250, 760, -98, 2.0, 2], [820, 620, 72, 1.9, 1], [860, 1500, 104, 2.0, 2]].map(([x, y, a, s, c], i) => <g key={i} transform={`translate(${x + (x < 540 ? 190 : -190)} ${y}) rotate(${a + Math.sin(t * 1.3 + i) * 2}) scale(${s})`}><path d="M0 40 V-30" stroke="#154636" strokeWidth={15} strokeLinecap="round" /><g transform="translate(0 -26)"><Lira c={TOM[c]} /></g></g>)}
      <g transform="translate(540 1080) rotate(8)"><Caule w={230} />{ALTOS.map(([x, y, s], i) => { const a = mo(t, e + i * 0.07, 0.35), tr = t > e ? Math.sin(t * 30 + i) * 4 * cl(1 - (t - e) * 1.4) : 0; return <g key={i} transform={`translate(${x + tr} ${y - a * 10}) scale(${s * (1 + a * 0.12)})`}><Lapa t={t} i={i} acorda={a} patas={cl(a)} olha={Math.sin(t * 2 + i)} /></g>; })}</g></Cam>
  );
};
/* 1. a planta na sala; à lupa, uma delas bebe a seiva por uma palhinha */
const Bebe: Cena = ({ b, t, w }) => {
  const l = mo(t, w('drinking') - 0.4, 0.55), f = w('easy') - 0.2;
  return (
    <Cam de={[330, 1180, 1.4]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.2, 1.7)} t={t}><Lugar lugar="sala" t={t} /><circle cx={360} cy={1040} r={560} fill="url(#luz)" opacity={0.6} />
      <g transform="translate(330 1590)"><NoVaso t={t} id="b1" s={1.16} lapas={1} murcha={0.14} /></g>
      <path d="M350 1230 L640 1000 M350 1250 L660 1290" stroke="#FFF3D6" strokeWidth={6} strokeDasharray="16 14" opacity={l} />
      <g transform={`translate(765 1090) scale(${1.02 * l})`}><defs><clipPath id="lb"><circle r={270} /></clipPath></defs><g clipPath="url(#lb)"><rect x={-300} y={-300} width={600} height={600} fill="#FCE8B5" /><path d="M-300 90 H300 V300 H-300 Z" fill="#7FBF6A" /><path d="M-300 90 H300" stroke="#1B5439" strokeWidth={12} /><path d="M-300 180 Q-150 166 0 180 T300 180 V250 Q150 236 0 250 T-300 250 Z" fill="#F5D05A" stroke="#B88A1C" strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={((i * 130 + t * 90) % 640) - 320} cy={214} r={12} fill="#FFF3B0" />)}
        <path d="M70 10 V210" stroke="#7E1F4D" strokeWidth={24} strokeLinecap="round" /><path d="M70 10 V210" stroke="#FFD0E0" strokeWidth={13} strokeLinecap="round" />{[0, 1, 2].map((i) => <circle key={i} cx={70} cy={lerp(205, 20, (t * 0.9 + i / 3) % 1)} r={9} fill="#F5C02E" />)}
        <g transform={`translate(0 -8) scale(${3.0 + Math.sin(t * 6) * 0.06} ${3.0 - Math.sin(t * 6) * 0.06})`}><Lapa t={t} acorda={1} olha={0.8} /></g></g><circle r={270} fill="none" stroke="#5E3418" strokeWidth={32} /><circle r={270} fill="none" stroke="#F2C14E" strokeWidth={20} /><path d="M-196 -76 A210 210 0 0 1 -56 -204" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} /></g>
      <Etiqueta x={765} y={1430} k={mo(t, w('sap') - 0.1)} tam={52} cor="#A8660F">Drinking sap</Etiqueta><Selo x={960} y={810} k={mo(t, f)} z={1} tipo="sim" /><Po t={t} /></Cam>
  );
};
/* 2. o teste da unha: uma salta, a outra é só a planta */
export const Teste: React.FC<{ t: number; e: number; f?: number }> = ({ t, e, f }) => { // e: quando salta; f: quando se experimenta a marca
  const q = cl((t - e) / 0.9), x = lerp(660, 408, pr(t, e - 0.85, 0.8)), x2 = f === undefined ? 0 : pr(t, f - 0.5, 0.5), dy = f === undefined ? 0 : x2 * 360, em = f !== undefined && t > f ? Math.sin(t * 26) * 7 : 0;
  return <g><g transform="translate(330 1050)"><Caule w={250} />{f !== undefined && <g transform="translate(10 330)"><ellipse rx={76} ry={42} fill="#6B452C" stroke="#46291A" strokeWidth={6} /><ellipse rx={48} ry={24} fill="#8A5C3A" stroke="#46291A" strokeWidth={4} /><ellipse rx={20} ry={9} fill="#6B452C" /></g>}</g>
    <ellipse cx={340} cy={1040} rx={82} ry={46} fill="#D9B482" opacity={q > 0 ? 0.8 : 0} />
    <g transform={`translate(${340 - q * 720} ${1010 - Math.sin(q * Math.PI * 0.9) * 330 + q * q * 260}) rotate(${-q * 400}) scale(2.3)`}><Lapa t={t} acorda={mo(t, e - 0.5, 0.3)} patas={cl(q * 6)} olha={0.8} /></g>
    {q > 0 && q < 0.6 && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${-70 - q * 130} V${-100 - q * 170}`} stroke="#FFF3B0" strokeWidth={11} strokeLinecap="round" opacity={1 - q * 1.6} transform={`translate(340 1020) rotate(${i * 51})`} />)}
    <g transform={`translate(${x + 40 + em + (q > 0 && !x2 ? -30 * cl(q * 4) : 0)} ${1020 + dy}) rotate(58) scale(1.02)`}><Dedo manga="#2F8F8A" /></g></g>;
};
const Unha: Cena = ({ b, t, w }) => (
  <Cam de={[400, 1020, 1.5]} a={[540, 1060, 1]} k={pr(t, w('flakes') - 0.1, 1.2)} t={t}><Fundo id="un" c={['#C9EBD9', '#6DB8A4', '#1F5F62']} /><circle cx={440} cy={1000} r={620} fill="url(#luz)" opacity={0.6} />
    <Teste t={t} e={w('flakes')} f={w('budge')} />
    <Etiqueta x={660} y={700} k={mo(t, w('scale') - 0.1)} tam={58} cor="#A8541B">Flakes off: scale</Etiqueta><Etiqueta x={620} y={1620} k={mo(t, w('just') - 0.1)} tam={58} cor="#1F6B45">Stuck: just the plant</Etiqueta></Cam>
);
/* 3. a figueira afasta-se das outras; as larvas seguiam a caminho */
const Isola: Cena = ({ b, t, w }) => {
  const k = pr(t, w('move') - 0.1, 1.5), y = w('young') - 0.4;
  return (
    <Cam de={[620, 1200, 1.3]} a={[540, 1040, 1]} k={pr(t, b.t0, 1.8)} t={t}><Lugar lugar="janela" t={t} /><Raios t={t} />
      <g transform="translate(905 1500) scale(.72)"><NoVaso t={t + 2} id="i1" cor="azul" /></g><g transform="translate(700 1560) scale(.6)"><NoVaso t={t + 4} id="i2" cor="rosa" /></g>
      <g transform={`translate(${lerp(480, 265, k)} ${1600 - Math.abs(Math.sin(k * Math.PI * 4)) * 26}) rotate(${Math.sin(k * Math.PI * 4) * 4})`}><NoVaso t={t} id="i0" s={0.95} lapas={1} acorda={1} /></g>
      <path d="M430 1660 Q640 1700 830 1640" fill="none" stroke="#FFF3D6" strokeWidth={8} strokeDasharray="6 24" strokeLinecap="round" opacity={cl((t - y) * 3)} />
      {[0, 1, 2, 3].map((i) => { const p = cl((t - y - i * 0.42) / 2.6), x = lerp(400, 800, p); return p <= 0 ? null : <g key={i} transform={`translate(${x} ${1655 + Math.sin(p * 3.1) * 26 + (i % 2) * 12}) rotate(${lerp(14, -14, p)}) scale(1.25)`}><Larva t={t} i={i} /></g>; })}
      <g transform={`translate(${lerp(560, 540, k)} ${lerp(200, 1190, mo(t, w('away'), 0.6))})`}><path d="M0 -330 V330" stroke="#fff" strokeWidth={14} strokeDasharray="34 26" strokeLinecap="round" opacity={0.9} /></g>
      <Etiqueta x={280} y={690} k={mo(t, w('away') - 0.1)} tam={58} cor="#A8456A">Its own spot</Etiqueta></Cam>
  );
};
/* 4. a carapaça-guarda-chuva: a chuva do borrifador escorre */
const Chuva: Cena = ({ b, t, w }) => {
  const g = mo(t, w('umbrella') - 0.35, 0.5);
  return (
    <Cam de={[760, 760, 1.35]} a={[540, 1040, 1]} k={pr(t, w('because') - 0.5, 1.5)} t={t}><Fundo id="ch" c={['#8FC3E8', '#4C78B8', '#1F2E68']} />
      <g transform="translate(-120 1640) rotate(82) scale(3.4 5.2)"><Lira c={TOM[1]} /></g>
      {Array.from({ length: 34 }, (_, i) => { const p = (t * 1.1 + i * 0.137) % 1, a = ((i * 47) % 100) / 100 - 0.5, x = lerp(800, 430 + a * 620, p), y = lerp(690, 1390, p * p * 0.4 + p * 0.6), d = Math.hypot((x - 430) / 1.25, y - 1330), s = d < 300 && y < 1400; return s ? null : <Gota key={i} x={x} y={y} s={0.9} g={28} o={0.95} />; })}
      {[-1, 1].map((d) => [0, 1, 2].map((i) => { const p = (t * 0.8 + i / 3) % 1; return <Gota key={`${d}${i}`} x={430 + d * lerp(120, 385, p)} y={1330 - 300 * Math.cos((p * Math.PI) / 2) + 60 * p} s={1.05} g={-d * 40} />; }))}
      <g transform={`translate(430 1530) rotate(${Math.sin(t * 2.2) * 3}) scale(${g})`} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -20 V-560" stroke="#3B1547" strokeWidth={20} /><path d="M-330 -520 C-320 -790 320 -790 330 -520 Q275 -580 220 -520 Q165 -580 110 -520 Q55 -580 0 -520 Q-55 -580 -110 -520 Q-165 -580 -220 -520 Q-275 -580 -330 -520 Z" fill="#E2578F" stroke="#7E1F4D" strokeWidth={9} /><path d="M-110 -520 C-104 -640 -60 -712 0 -722 C60 -712 104 -640 110 -520 Q55 -580 0 -520 Q-55 -580 -110 -520 Z" fill="#FFB9D4" stroke="#7E1F4D" strokeWidth={6} /></g>
      <g transform={`translate(430 1400) scale(${5.0 + Math.sin(t * 2) * 0.05})`}><Lapa t={t} acorda={1} olha={0.7} /></g>
      <g transform="translate(815 640) rotate(-16) scale(.95)"><Borrifador aperta={0.5 + 0.5 * Math.sin(t * 7)} cor={['#8FE0CF', '#3FA693', '#14524A']} /></g><Selo x={890} y={1290} k={mo(t, w('work') - 0.1)} z={1.3} tipo="nao" /></Cam>
  );
};
/* 5. o verso da folha: o cotonete passa pela nervura e leva-as uma a uma */
export const Limpa: React.FC<{ t: number; e: number; d?: number }> = ({ t, e, d = 2.4 }) => { // folha com pé em baixo; e: começa
  const p = cl((t - e) / d), n = 5, y = lerp(700, 1450, p), x = 520 + Math.sin(p * n * Math.PI * 2) * 26;
  return <g><g transform={`translate(520 1690) rotate(${Math.sin(t * 1.2) * 1.2}) scale(4.35)`}><Lira c={TOM[0]} verso /></g>
    {Array.from({ length: n }, (_, i) => { const yy = 760 + i * 165, g = cl((y - yy + 20) / 90); return <g key={i}>{g > 0 && g < 1 && <circle cx={520} cy={yy} r={90 * g} fill="none" stroke="#fff" strokeWidth={9} opacity={1 - g} />}{g > 0 && <g opacity={0.9 * cl(g * 2)} transform={`translate(${560 + (i % 2) * 20} ${yy}) scale(${1.6 * Math.abs(Math.sin(t * 2.4 + i))})`}><path d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6 Z" fill="#fff" /></g>}{g < 1 && <g transform={`translate(${520 + g * 60} ${yy}) rotate(${g * 80 + (i % 2 ? 10 : -10)}) scale(${1.75 * (1 - g * 0.8)})`}><Lapa t={t} i={i} acorda={y > yy - 190 ? 1 : 0} olha={0} /></g>}</g>; })}
    <g transform={`translate(${x + 26} ${y}) rotate(38)`}><Cotonete /><g transform="translate(0 -330) rotate(-38) scale(1.05)"><MaoSegura /></g></g></g>;
};
const Dab: Cena = ({ b, t, w }) => (
  <Cam de={[560, 860, 1.4]} a={[540, 1060, 1]} k={pr(t, b.t0 + 0.3, 2)} t={t}><Fundo id="da" c={['#FFE3C2', '#F0A07A', '#A3455E']} /><circle cx={520} cy={1040} r={680} fill="url(#luz)" opacity={0.65} />
    <Limpa t={t} e={w('lift') - 0.2} d={Math.max(2, b.t1 - w('lift'))} />
    <g transform={`translate(175 ${lerp(2100, 1560, mo(t, w('rubbing') - 0.4, 0.6))})`} strokeLinejoin="round"><ellipse cy={6} rx={130} ry={20} fill="url(#sombra)" /><path d="M-90 0 V-190 Q-90 -230 -44 -240 V-290 H44 V-240 Q90 -230 90 -190 V0 Q0 16 -90 0 Z" fill="#D8F1FA" stroke="#3A6C8A" strokeWidth={6} /><path d="M-84 -120 Q0 -108 84 -120 V-4 Q0 10 -84 -4 Z" fill="#7CC7E4" /><rect x={-52} y={-336} width={104} height={56} rx={10} fill="#E2578F" stroke="#7E1F4D" strokeWidth={6} /><path d="M-66 -180 V-40" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.8} /></g>
    <Etiqueta x={300} y={1640} k={mo(t, w('alcohol') - 0.2)} tam={42} cor="#25546F">Rubbing alcohol</Etiqueta></Cam>
);
/* 6. só um cantinho; o sol e a lua passam */
const Canto: Cena = ({ b, t, w }) => {
  const e = w('give') - 0.2, c = Math.max(0, (t - e) / 0.95), dia = Math.floor(c) % 2 === 0, a = Math.PI * (t < e ? 0.35 : 0.12 + (c % 1) * 0.76), s = mo(t, w('corner') - 0.25, 0.5);
  return (
    <Cam de={[700, 800, 1.5]} a={[540, 1040, 1]} k={pr(t, w('first') - 0.1, 1.3)} t={t}><Fundo id="ca" c={dia ? ['#FFE6B0', '#F3A765', '#B8574A'] : ['#6C7BC9', '#38448F', '#141A4A']} />
      <g transform={`translate(${540 - Math.cos(a) * 420} ${930 - Math.sin(a) * 350})`}><circle r={170} fill="url(#halo)" opacity={0.8} />{dia ? <circle r={66} fill="#FFD976" stroke="#E0A03A" strokeWidth={6} /> : <path d="M20 -74 A76 76 0 1 0 66 44 A62 62 0 0 1 20 -74 Z" fill="#FFF3D0" stroke="#C9BFA0" strokeWidth={5} />}</g>
      <g transform={`translate(540 1700) rotate(${Math.sin(t * 1.3) * 1.5}) scale(3.5)`}><Lira c={TOM[1]} />
        <g transform={`translate(66 -206) scale(${s})`}><circle r={24} fill="#BFE9F7" opacity={0.55} /><circle r={27} fill="none" stroke="#fff" strokeWidth={4.5} strokeDasharray="9 7" transform={`rotate(${t * 20})`} /></g></g>
      <g transform={`translate(${lerp(790, 1300, pr(t, e - 0.1, 0.7))} ${lerp(600, 975, pr(t, b.t0, 0.7))}) rotate(34)`}><Cotonete /><g transform="translate(0 -330) rotate(-34) scale(1.05)"><MaoSegura manga="#F2B33D" /></g></g>
      <Selo x={870} y={1230} k={mo(t, w('two') - 0.05)} tipo="sim" /><Etiqueta x={540} y={1640} k={mo(t, w('corner'))} tam={58} cor="#25546F">One small corner</Etiqueta></Cam>
  );
};
/* 7. o sabão apanha as larvas */
const Sabao: Cena = ({ b, t, w }) => {
  const e = w('soap') - 0.15;
  return (
    <Cam de={[330, 1200, 1.4]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.1, 1.5)} t={t}><Lugar lugar="casa-de-banho" t={t} />
      <g transform="translate(110 1640) rotate(24) scale(3.6 3.9)"><Lira c={TOM[0]} /></g>
      {[[330, 1180], [450, 930], [250, 1370], [540, 1130], [420, 1290], [600, 900], [380, 1050]].map(([x, y], i) => { const f = e + 0.35 + i * 0.13, k = mo(t, f, 0.4), up = Math.max(0, t - f - 0.5); return <g key={i} transform={`translate(${x + (k > 0 ? Math.sin(t * 2 + i) * 12 : Math.sin(t * 1.2 + i) * 24)} ${y - up * up * 60}) scale(1.55)`}><g transform={`rotate(${k > 0 ? up * 90 : i * 60 + Math.sin(t + i) * 20})`}><Larva t={k > 0 ? 0 : t} i={i} /></g>{k > 0 && <Bolha x={0} y={0} r={48 * k} />}</g>; })}
      {t > e && Array.from({ length: 26 }, (_, i) => { const p = ((t - e) * 1.2 + i * 0.173) % 1; return <Bolha key={i} x={lerp(760, 200 + (i * 71) % 460, p)} y={lerp(860, 900 + (i * 97) % 520, p) - Math.sin(p * 3) * 60} r={9 + (i % 4) * 7} o={(1 - p * 0.7) * cl((t - e) * 3)} />; })}
      <g transform={`translate(745 ${850 + Math.sin(t * 9) * 4}) rotate(-6) scale(1.08)`}><Borrifador aperta={t > e ? 0.5 + 0.5 * Math.sin(t * 9) : 0} /></g>
      <Etiqueta x={400} y={1640} k={mo(t, w('young') - 0.2)} tam={56} cor="#A8660F">The young ones</Etiqueta></Cam>
  );
};
/* 8. três semanas, cada vez menos */
const Semanas: Cena = ({ b, t, w }) => (
  <Cam de={[540, 760, 1.35]} a={[540, 1040, 1]} k={pr(t, b.t0, 1.8)} t={t}><Fundo id="se" c={['#F9C7D6', '#D7709A', '#6B2358']} />
    {[5, 2, 0].map((n, i) => { const e = i === 0 ? b.t0 + 0.15 : i === 1 ? w('least') - 0.1 : w('times') - 0.1, k = mo(t, e, 0.5), y = 560 + i * 365; return <g key={i} transform={`translate(${(1 - cl(k, 0, 1.1)) * (i % 2 ? -1100 : 1100)} 0)`}><defs><clipPath id={`sm${i}`}><rect x={90} y={y} width={900} height={325} rx={44} /></clipPath></defs><g clipPath={`url(#sm${i})`}><rect x={90} y={y} width={900} height={325} fill={['#F2B04A', '#6FB4CC', '#7CC39A'][i]} /><circle cx={680} cy={y + 160} r={330} fill="url(#luz)" opacity={0.6} />
      <g transform={`translate(420 ${y + 170}) rotate(${88 + Math.sin(t * 1.3 + i) * 2}) scale(1.35 2.05)`}><Lira c={TOM[i === 2 ? 0 : 1]} verso /></g>{Array.from({ length: n }, (_, q) => <g key={q} transform={`translate(${500 + ((q * 97) % 400)} ${y + 165 + ((q * 61) % 90 - 40)}) scale(1.05)`}><Lapa t={t} i={q} acorda={1} olha={Math.sin(t * 2 + q)} /></g>)}
      {i === 2 && [0, 1, 2, 3].map((q) => <path key={q} d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6 Z" fill="#fff" transform={`translate(${520 + q * 118} ${y + 100 + (q % 2) * 110}) scale(${1.9 * Math.abs(Math.sin(t * 2.2 + q))})`} />)}</g>
      <rect x={90} y={y} width={900} height={325} rx={44} fill="none" stroke="#FFF3D6" strokeWidth={8} /><g transform={`translate(245 ${y + 162})`}><rect x={-112} y={-104} width={224} height={208} rx={26} fill="#FFFDF4" stroke="#7E1420" strokeWidth={6} /><path d="M-112 -46 V-78 Q-112 -104 -86 -104 H86 Q112 -104 112 -78 V-46 Z" fill="#DE3F3F" stroke="#7E1420" strokeWidth={6} /><text textAnchor="middle" y={-58} fontFamily="Jakarta" fontWeight={800} fontSize={36} fill="#fff">WEEK</text><text textAnchor="middle" y={76} fontFamily="Jakarta" fontWeight={800} fontSize={132} fill="#3B1547">{i + 1}</text></g></g>; })}
    <Etiqueta x={540} y={1690} k={mo(t, w('eggs') - 0.1)} tam={52} cor="#3B1547">Eggs hatch late</Etiqueta></Cam>
);
/* 9. viva: mancha molhada; morta: desfaz-se */
const Esmaga: Cena = ({ b, t, w }) => {
  const a = w('wet') - 0.25, c = w('crumbles') - 0.2, p1 = pr(t, a - 0.35, 0.4), p2 = pr(t, c - 0.35, 0.4), L: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => <g transform={`translate(0 ${y})`}>{children}</g>;
  return (
    <Cam de={[540, 800, 1.3]} a={[540, 1050, 1]} k={pr(t, b.t0, 2)} t={t}><rect x={-400} y={-400} width={1880} height={1460} fill="#F2B04A" /><rect x={-400} y={1060} width={1880} height={1300} fill="#7A5FA8" /><path d="M-400 1060 H1480" stroke="#FFF3D6" strokeWidth={14} />
      <circle cx={400} cy={800} r={420} fill="url(#luz)" opacity={0.6} /><circle cx={400} cy={1380} r={420} fill="url(#luz)" opacity={0.45} />
      {[[960, 0], [1540, 1]].map(([y, i]) => <g key={i} transform={`translate(400 ${y})`}><ellipse cy={6} rx={310} ry={62} fill="#FFFDF6" stroke="#8A7460" strokeWidth={6} /><ellipse cy={0} rx={240} ry={42} fill="#EFE3D0" /></g>)}
      <L y={940}>{p1 > 0.9 ? <g><path d={`M250 -4 C300 ${-34} 380 -30 420 -26 C500 -34 560 -20 556 6 C540 30 440 28 390 24 C320 34 240 22 250 -4 Z`} fill="#D9853A" stroke="#7A3E0C" strokeWidth={5} /><path d="M300 -8 Q380 -20 460 -10" stroke="#FFE0A8" strokeWidth={9} strokeLinecap="round" />{[[222, -20], [590, -26], [500, -50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#D9853A" stroke="#7A3E0C" strokeWidth={4} />)}</g> : <g transform={`translate(400 -56) scale(2.4 ${2.4 * (1 - p1 * 0.6)})`}><Lapa t={t} acorda={1} olha={0.8} /></g>}</L>
      <L y={1520}>{p2 > 0.9 ? <g>{Array.from({ length: 26 }, (_, i) => { const q = cl((t - c) / 0.5), d = (((i * 37) % 100) / 100 - 0.5) * 330; return <path key={i} d="M-14 8 L-6 -12 L14 -6 L10 10 Z" fill={['#9A7A5C', '#7A5C42', '#BFA182'][i % 3]} stroke="#46301F" strokeWidth={3.5} transform={`translate(${400 + d * q} ${((i * 53) % 44) - 22 - Math.sin(q * Math.PI) * (40 + (i % 5) * 16)}) rotate(${i * 50 + q * 160}) scale(${1 + (i % 3) * 0.3})`} />; })}</g> : <g transform="translate(400 -56) scale(2.4)" style={{ filter: 'grayscale(.75)' }}><Lapa t={0} /><path d="M-26 8 l12 12 m0 -12 l-12 12 M14 8 l12 12 m0 -12 l-12 12" stroke="#FFFDF0" strokeWidth={6} strokeLinecap="round" /></g>}</L>
      {[[a, p1, 920], [c, p2, 1500]].map(([e, p, y], i) => { const v = pr(t, (e as number) + 0.25, 0.4); return <g key={i} transform={`translate(${lerp(640, 430, p) + v * 330} ${lerp(y - 130, y - 14, p) - v * 130}) rotate(66) scale(.62)`}><Dedo manga={i ? '#F2B33D' : '#2F8F8A'} /></g>; })}
      <Etiqueta x={770} y={1010} k={mo(t, a + 0.15)} tam={62} cor="#A8303A">Wet: alive</Etiqueta><Etiqueta x={770} y={1600} k={mo(t, c + 0.15)} tam={62} cor="#1F6B45">Dry: dead</Etiqueta></Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, Bebe, Unha, Isola, Chuva, Dab, Canto, Sabao, Semanas, Esmaga, null, null];
export default cenas;
