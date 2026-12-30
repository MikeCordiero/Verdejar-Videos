// Artigo «how to repot and divide a peace lily», o vídeo do narrador. As peças (o lírio-da-paz, o
// torrão, o vaso em corte) servem também o vídeo da planta: artigo-…-planta.tsx importa-as daqui.
import React from 'react';
import { Etiqueta, Po, Raios, Selo as SeloBase, Tampo, cl, lerp, mo, pr, rng } from '../arte';
import { Lugar, VASOS, type PlantaPropria } from '../artigo';
import { mistura } from '../flora';
import { DAMASCO, Azulejo, Cam, Fundo, Mesa, type Cena } from '../palco';
import { Vaso } from '../plantas';

export const Selo: React.FC<{ x: number; y: number; k: number; z?: number; tipo: 'sim' | 'nao' }> = ({ x, y, k, z = 1.3, tipo }) => <g transform={`translate(${x} ${y}) scale(${z})`}><SeloBase x={0} y={0} k={k} tipo={tipo} /></g>;
const TOM = [['#A6D977', '#3F9150', '#155038', '#D4EFB0'], ['#7CC069', '#2C7747', '#0F4231', '#B6E096'], ['#5FA45F', '#1F5F3E', '#0C3529', '#95CB86']];
const SECO = ['#E8D089', '#B99A45', '#6E5320', '#F2E2B0'];
/* o lírio-da-paz: folhas em lança, a arquear, e as espatas brancas por cima. lado: só essa metade da touceira */
export const Lirio: React.FC<{ t: number; murcha?: number; cresce?: number; lado?: -1 | 0 | 1; flores?: boolean }> = ({ t, murcha: m = 0, cresce = 1, lado = 0, flores = true }) => {
  const r = rng(17), fs = Array.from({ length: 22 }, (_, i) => ({ i, q: (((i * 9) % 22) / 21 - 0.5) * 2, a: r(), z: r() }));
  const fl: [number, number, number][] = [[-0.5, 470, 0.95], [0.42, 500, 1.05], [-0.06, 545, 1.15], [0.85, 400, 0.8]];
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {flores && fl.filter(([q]) => !lado || Math.sign(q) === lado).map(([q, H, s], i) => { const h = H * cresce, x = q * (150 + m * 160), y = -h + m * 210; return (
        <g key={`f${i}`}><path d={`M${q * 30} 0 Q${x * 0.4} ${-h * 0.7} ${x} ${y}`} fill="none" stroke="#155038" strokeWidth={13} /><path d={`M${q * 30} 0 Q${x * 0.4} ${-h * 0.7} ${x} ${y}`} fill="none" stroke="#8CC777" strokeWidth={7} />
          <g transform={`translate(${x} ${y}) rotate(${q * 26 + (q < 0 ? -1 : 1) * m * 88 + Math.sin(t * 1.3 + i) * 3}) scale(${s * cl(cresce * 1.6 - 0.6)})`}>
            <path d="M0 12 C-66 -8 -84 -84 -44 -138 C-26 -164 -8 -180 6 -214 C16 -176 40 -152 54 -124 C80 -72 58 -6 0 12 Z" fill={mistura('#FFFEF6', '#D9C08A', m)} stroke="#8FA17C" strokeWidth={5} /><path d="M0 12 C58 -6 80 -72 54 -124 C40 -152 16 -176 6 -214 C8 -130 14 -60 0 12 Z" fill="#C9D9B4" opacity={0.6} />
            <path d="M-26 -22 C-46 -60 -40 -100 -20 -132 M22 -26 C38 -60 36 -92 24 -122" fill="none" stroke="#B9CBA2" strokeWidth={4} opacity={0.8} />
            <rect x={-14} y={-106} width={28} height={104} rx={14} fill="#F3DC8C" stroke="#A98B34" strokeWidth={4} />{Array.from({ length: 12 }, (_, k) => <circle key={k} cx={k % 2 ? 5 : -5} cy={-14 - k * 7} r={3.4} fill="#C9A544" />)}</g></g>); })}
      {fs.filter((f) => !lado || Math.sign(f.q) === lado).map(({ i, q, a, z }) => {
        const L = (330 + z * 90 - Math.abs(q) * 50) * cresce, c = TOM[i % 3].map((x, k) => mistura(x, SECO[k], m * 0.55 * (0.4 + a))), ang = q * (62 + m * 34) + Math.sin(t * 1.2 + a * 6) * 1.8, cv = (q < 0 ? -1 : 1) * (40 + Math.abs(q) * 60 + m * 130), w = 40 + a * 12;
        const T = `${cv} ${-L * (1 - m * 0.2)}`;
        return <g key={i} transform={`translate(${q * 34} 0) rotate(${ang})`}><path d={`M0 0 Q${cv * 0.05} ${-L * 0.2} ${cv * 0.1} ${-L * 0.36}`} fill="none" stroke={c[2]} strokeWidth={12} /><path d={`M0 0 Q${cv * 0.05} ${-L * 0.2} ${cv * 0.1} ${-L * 0.36}`} fill="none" stroke={c[0]} strokeWidth={6} />
          <path d={`M${cv * 0.08} ${-L * 0.3} C${-w * 1.2} ${-L * 0.45} ${cv * 0.3 - w} ${-L * 0.85} ${T} C${cv * 0.5 + w * 1.3} ${-L * 0.8} ${cv * 0.2 + w * 1.4} ${-L * 0.45} ${cv * 0.08} ${-L * 0.3} Z`} fill={c[1]} stroke={c[2]} strokeWidth={4.5} />
          <path d={`M${cv * 0.08} ${-L * 0.3} Q${cv * 0.28} ${-L * 0.7} ${T} C${cv * 0.5 + w * 1.3} ${-L * 0.8} ${cv * 0.2 + w * 1.4} ${-L * 0.45} ${cv * 0.08} ${-L * 0.3} Z`} fill={c[0]} opacity={0.38} />
          <path d={`M${cv * 0.08} ${-L * 0.3} Q${cv * 0.28} ${-L * 0.7} ${T}`} fill="none" stroke={c[3]} strokeWidth={4.5} opacity={0.85} /></g>; })}
    </g>
  );
};
export const planta: PlantaPropria = ({ t, murcha, cresce }) => <Lirio t={t} murcha={murcha} cresce={cresce} />;
/* no vaso: a base em 0,0 */
export const NoVaso: React.FC<{ t: number; w?: number; h?: number; cor?: string; s?: number; id: string; murcha?: number; cresce?: number; lado?: -1 | 0 | 1; flores?: boolean; cara?: React.ReactNode }> = ({ t, w = 280, h = 220, cor = 'lilas', s = 1, id, cara, ...p }) => (
  <g transform={`scale(${s})`}><g transform={`translate(0 ${-h + 8})`}><Lirio t={t} {...p} /></g><Vaso w={w} h={h} cor={VASOS[cor]} id={id} liso={!!cara} />{cara && <g transform={`translate(0 ${-h * 0.42}) scale(${w / 440})`}>{cara}</g>}</g>
);
/* o torrão de raízes (topo em 0,0; ~230 de alto); lado: a metade que ficou */
export const Torrao: React.FC<{ lado?: -1 | 0 | 1; t?: number }> = ({ lado = 0, t = 0 }) => {
  const x0 = lado === 1 ? 0 : -128, x1 = lado === -1 ? 0 : 128;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {Array.from({ length: 15 }, (_, i) => { const x = lerp(x0 + 14, x1 - 14, i / 14) * 0.8, d = `M${x} 170 q${Math.sin(i * 2.1) * 26} 40 ${Math.sin(i * 1.3 + t) * 12} ${64 + (i % 4) * 18}`; return <g key={i} fill="none"><path d={d} stroke="#7A5230" strokeWidth={13} /><path d={d} stroke="#F6E6C4" strokeWidth={7} /></g>; })}
      <path d={`M${x0} 0 Q${(x0 + x1) / 2} 26 ${x1} 0 L${x1 * 0.8} 176 Q${(x0 + x1) * 0.4} 214 ${x0 * 0.8} 176 Z`} fill="#5A3526" stroke="#2B1712" strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => { const y = 26 + i * 12.5, k = 1 - y / 900, a = lerp(x0, x1, 0.1 + ((i * 0.37) % 0.35)) * k, b = lerp(x0, x1, 0.55 + ((i * 0.29) % 0.36)) * k, d = `M${a} ${y} C${lerp(a, b, 0.3)} ${y + 22} ${lerp(a, b, 0.6)} ${y - 16} ${b} ${y + 8}`; return <g key={i} fill="none"><path d={d} stroke="#3A2016" strokeWidth={10} /><path d={d} stroke="#F0DDB6" strokeWidth={5.5} /></g>; })}
    </g>
  );
};
/* o vaso enorme em corte: terra a mais, a encharcar; o topo em y=960 */
export const Corte: React.FC<{ t: number; molha: number; apodrece: number; children?: React.ReactNode }> = ({ t, molha: g, apodrece: a, children }) => (
  <g strokeLinejoin="round" strokeLinecap="round"><ellipse cx={540} cy={1590} rx={400} ry={40} fill="url(#sombra)" />
    <defs><clipPath id="ct"><path d="M160 1000 H920 L838 1552 Q540 1584 242 1552 Z" /></clipPath></defs>
    <path d="M160 1000 H920 L838 1552 Q540 1584 242 1552 Z" fill={mistura('#8A5A3E', '#3E2A26', g)} />
    <g clipPath="url(#ct)">{Array.from({ length: 80 }, (_, i) => <ellipse key={i} cx={170 + ((i * 131) % 750)} cy={1020 + ((i * 83) % 550)} rx={6 + (i % 4) * 4} ry={5 + (i % 3) * 3} fill={i % 3 ? '#1D0E0B' : '#B08460'} opacity={0.42} />)}
      <path d={`M100 ${1560 - g * 330} q110 ${-22 + Math.sin(t * 2) * 10} 220 0 t220 0 t220 0 t220 0 V1700 H100 Z`} fill="url(#agua)" opacity={0.5} />
      {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${200 + ((i * 167) % 690)} ${1050 + ((i * 97 + t * 26) % 470)} q17 24 0 34 q-17 -10 0 -34 Z`} fill="#8FE0F0" stroke="#fff" strokeWidth={2} opacity={g * 0.9} />)}
      {Array.from({ length: 13 }, (_, i) => { const q = (i - 6) / 6, d = `M${540 + q * 34} 1000 C${540 + q * 90} 1060 ${540 + q * 60 + Math.sin(i * 2) * 26} 1110 ${540 + q * 128} ${1170 + (i % 3) * 34}`; return <g key={i} fill="none"><path d={d} stroke={mistura('#7A5230', '#1A0B0A', a)} strokeWidth={17} /><path d={d} stroke={mistura('#FFF1D2', '#6B3A2E', a)} strokeWidth={10} /></g>; })}</g>
    {children}
    <path d="M160 1000 L242 1552 Q540 1584 838 1552 L920 1000" fill="none" stroke="#8E3B2E" strokeWidth={44} /><path d="M160 1000 L242 1552 Q540 1584 838 1552 L920 1000" fill="none" stroke="#E58A63" strokeWidth={28} /><path d="M116 962 H206 V1024 H124 Z M964 962 H874 V1024 H956 Z" fill="#E58A63" stroke="#6E2A20" strokeWidth={6} />
  </g>
);
/* uma mão que segura de lado, com a manga (os dedos em 0,0, a apontar para a direita) */
const Mao: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round"><path d="M-620 60 L-190 -56 L-160 76 L-600 260 Z" fill="#2F8F8A" stroke="#134B4C" strokeWidth={6} /><path d="M-214 -56 C-150 -96 -80 -92 -44 -62 L-30 62 C-80 102 -140 104 -186 82 Z" fill="url(#pele)" stroke="#6E3A22" strokeWidth={5} />
    {[-54, -14, 26, 62].map((y, i) => <g key={y} fill="none"><path d={`M-64 ${y} Q-10 ${y - 16} ${34 - Math.abs(i - 1) * 9} ${y + 2}`} stroke="#6E3A22" strokeWidth={44} /><path d={`M-64 ${y} Q-10 ${y - 16} ${34 - Math.abs(i - 1) * 9} ${y + 2}`} stroke="#C98456" strokeWidth={35} /></g>)}</g>
);
/* raízes a sair pelo furo, por baixo do vaso (a base do vaso em 0,0) */
export const RaizesFora: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <g fill="none" strokeLinecap="round">{Array.from({ length: 13 }, (_, i) => { const x = (i - 6) * 13, d = `M${x} -14 C${x * 1.5} 50 ${x * 2.6 + Math.sin(i * 2.4) * 44} 96 ${x * 1.9 + Math.sin(t * 1.6 + i) * 9} ${146 + (i % 4) * 26}`; return <g key={i}><path d={d} pathLength={1} strokeDasharray={`${0.15 + k * 0.85} 2`} stroke="#6B4526" strokeWidth={18} /><path d={d} pathLength={1} strokeDasharray={`${0.15 + k * 0.85} 2`} stroke="#F8E8C6" strokeWidth={11} /></g>; })}</g>
);

/* 0. o vaso gigante chega; o lírio encolhe-se */
const Hook: Cena = ({ t, w }) => {
  const e = mo(t, 0.35, 0.7), m = pr(t, 0.5, 0.8);
  return (
    <Cam de={[330, 1150, 1.45]} a={[540, 1020, 1]} k={pr(t, 0.35, 1.3)} t={t}>
      <Mesa modo="sol" t={t} cor={DAMASCO} parede="#C9655A" /><Raios t={t} />
      <g transform={`translate(${lerp(1500, 745, e)} 1580)`}><Vaso w={580} h={500} cor={VASOS.terracota} id="hg" /></g>
      <g transform={`translate(${290 - m * 20} 1560) rotate(${-m * 5 + Math.sin(t * 11) * 2 * cl((2.6 - t) * 2)})`}><NoVaso t={t} id="hp" murcha={m * 0.3} s={0.98} /></g>
      <Selo x={760} y={1330} k={mo(t, w('bigger'), 0.35)} z={2} tipo="nao" /><Po t={t} />
    </Cam>
  );
};
/* 2. terra a mais, água a mais: as raízes escurecem */
const Encharca: Cena = ({ b, t, w }) => {
  const g = pr(t, w('stays') - 0.4, 1.3), a = pr(t, w('roots') - 0.3, 0.9);
  return (
    <Cam de={[540, 1250, 1.35]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.1, 1.9)} t={t}>
      <Fundo id="pl2" c={['#D6E8F2', '#7FA9C9', '#2E4A78']} /><Tampo y={1560} escuro />
      <Corte t={t} molha={g} apodrece={a}><g transform="translate(540 1006) scale(.86)"><Lirio t={t} murcha={0.15 + 0.6 * a} /></g></Corte>
      <Etiqueta x={540} y={1470} k={mo(t, w('wet'))} tam={58} cor="#1F6E8E">Stays wet</Etiqueta>
    </Cam>
  );
};
/* 3. os sinais: raízes às voltas em cima, raízes a sair por baixo */
const Sinais: Cena = ({ b, t, w }) => {
  const c = pr(t, w('circling') - 0.5, 0.8), f = pr(t, w('coming') - 0.4, 1.1);
  return (
    <Cam de={f > 0 ? [540, 1090, 1.75] : [540, 1000, 1]} a={f > 0 ? [540, 1090, 1] : [540, 1090, 1.75]} k={f > 0 ? f : pr(t, w('circling') - 0.7, 0.8)} t={t}><Lugar lugar="varanda" t={t} />
      <ellipse cx={540} cy={1660} rx={220} ry={26} fill="url(#sombra)" />
      <g transform={`translate(540 ${lerp(1500, 1390, pr(t, b.t0 + 0.2, 0.6))}) rotate(${Math.sin(t * 1.8) * 1.4})`}><RaizesFora t={t} k={f} /><NoVaso t={t} id="sp" w={320} h={260} />
        <g fill="none" strokeLinecap="round">{[[128, 20], [104, 13], [78, 7]].map(([a, c2], i) => { const d = `M${-a} -258 A${a} ${c2} 0 0 0 ${a} -258`; return <g key={i}><path d={d} pathLength={1} strokeDasharray={`${c} 2`} stroke="#6B4526" strokeWidth={15} /><path d={d} pathLength={1} strokeDasharray={`${c} 2`} stroke="#F8E8C6" strokeWidth={9} /></g>; })}</g></g>
      <Etiqueta x={540} y={1670} k={mo(t, w('hole') - 0.1)} tam={58} cor="#A8541B">Time for a new pot</Etiqueta>
    </Cam>
  );
};
/* 4. só um tamanho acima, com furo */
const Tamanho: Cena = ({ t, b, w }) => {
  const e = w('one') - 0.5, p = pr(t, e, 0.65), x = lerp(210, 500, p), y = lerp(1330, 1300, p) - Math.sin(p * Math.PI) * 230, dr = w('water') - 0.1, sobe = 74 * pr(t, w('hole') - 0.3, 0.5);
  return (
    <Cam de={[300, 1180, 1.25]} a={[540, 1050, 1]} k={pr(t, b.t0 + 0.2, 1.7)} t={t}>
      <Mesa modo="sol" t={t} cor={['#8CC777', '#6FAE72', '#2C6547']} parede="#E9B7A0" /><Raios t={t} />
      <g opacity={0.95}><g transform="translate(890 1540)"><Vaso w={430} h={420} cor={VASOS.terracota} id="tg" /></g></g>
      <g transform="translate(190 1540)"><Vaso w={236} h={190} cor={VASOS.lilas} id="tp" /></g>
      <g transform={`translate(${x} ${y - sobe})`}>{p > 0 && p < 1 && <g transform="scale(.86)"><Torrao /></g>}<g transform="scale(.94)"><Lirio t={t} /></g></g>
      <g transform="translate(500 1540)"><path d="M-160 -4 H160 L136 34 H-136 Z" fill={VASOS.azul[1]} stroke="#25546F" strokeWidth={5} /><g transform={`translate(0 ${-sobe})`}><Vaso w={296} h={240} cor={VASOS.azul} id="tm" /></g></g>
      {t > dr && [0, 1, 2].map((i) => { const q = ((t - dr) * 1.3 + i / 3) % 1; return <path key={i} d="M0 -20 C11 -6 16 2 16 9 C16 18 9 24 0 24 C-9 24 -16 18 -16 9 C-16 2 -11 -6 0 -20 Z" fill="url(#agua)" stroke="#fff" strokeWidth={3} transform={`translate(${470 + i * 30} ${1480 + q * 56}) scale(${1.1 * Math.sin(q * Math.PI)})`} />; })}
      <Selo x={640} y={1430 - sobe} k={mo(t, w('up'))} z={1} tipo="sim" /><Selo x={890} y={1330} k={mo(t, w('up') + 0.25)} z={1.2} tipo="nao" />
      <Etiqueta x={500} y={1690} k={mo(t, w('one') + 0.15)} tam={54} cor="#1F6B45">One size up</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 5. a touceira grande vira duas, num salto */
const Dois: Cena = ({ b, t, w }) => {
  const e = w('two') - 0.35, p = mo(t, e, 0.6), treme = cl((t - e + 0.9) * 2) * (t < e ? 1 : 0);
  return (
    <Cam de={[540, 1200, 1.35]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.2, 2)} t={t}><Lugar lugar="sala" t={t} />
      <circle cx={540} cy={1160} r={620 * cl(p)} fill="url(#halo)" opacity={0.75} />
      {p <= 0 ? <g transform={`translate(540 1580) rotate(${Math.sin(t * 34) * 2.6 * treme})`}><NoVaso t={t} id="d0" w={380} h={290} s={1.12} /></g>
        : [-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 235 * p} ${1580 - Math.sin(cl(p) * Math.PI) * 90}) rotate(${d * 8 * (1 - cl(p))})`}><NoVaso t={t + d} id={`d${d + 2}`} w={280} h={220} cor={d < 0 ? 'lilas' : 'rosa'} /></g>)}
      {p > 0 && Array.from({ length: 14 }, (_, i) => { const a = i * 0.449, d = 160 + cl((t - e) * 1.6) * 330; return <path key={i} d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6 Z" fill="#FFF3B0" transform={`translate(${540 + Math.cos(a) * d} ${1130 + Math.sin(a) * d}) scale(${1.7 * cl(1.6 - (t - e))})`} />; })}
    </Cam>
  );
};
/* 6. as mãos abanam as duas metades até se soltarem */
const Maos: Cena = ({ b, t, w }) => {
  const e = w('apart') - 0.7, p = pr(t, e, 0.9), v = Math.sin(t * 6) * 4 * cl((t - w('wiggle') + 0.4) * 3) * (1 - p), s = pr(t, b.t0, 0.7);
  return (
    <Cam de={[540, 1280, 1.3]} a={[540, 1080, 1]} k={pr(t, w('halves') - 0.6, 1.2)} t={t}><Azulejo a="#F4B9A6" b="#EFAE99" junta="#C97F69" /><Tampo y={1560} />
      <ellipse cx={540} cy={1600} rx={lerp(170, 360, p)} ry={30} fill="url(#sombra)" />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * (150 * p)} ${lerp(1440, 1330, s)}) rotate(${d * p * 13 + v * d})`}><g transform="scale(1.12)"><Torrao lado={d as -1 | 1} t={t} /><Lirio t={t} lado={d as -1 | 1} /></g>
        <g transform={`translate(${d * lerp(500, 142, s)} 96) scale(${-d} 1)`}><Mao /></g></g>)}
      {p > 0 && Array.from({ length: 16 }, (_, i) => <circle key={i} cx={440 + ((i * 53) % 200)} cy={1380 + ((i * 47 + (t - e) * 420) % 210)} r={5 + (i % 4) * 3} fill={i % 2 ? '#4A2A1E' : '#8A5A3E'} />)}
    </Cam>
  );
};
/* 7. a faca atravessa o torrão */
const Faca: Cena = ({ b, t, w }) => {
  const c = w('cut') - 0.1, q = pr(t, c, 1), p = pr(t, c + 0.9, 0.7), br = cl(((t - w('clean')) * 1.4) % 2);
  return (
    <Cam de={[540, 1040, 1]} a={[540, 1300, 1.32]} k={pr(t, c - 0.5, 0.9)} t={t}><Azulejo a="#8FD0C4" b="#82C5B8" junta="#4B998C" /><Tampo y={1580} />
      <rect x={130} y={1570} width={820} height={64} rx={22} fill="#E3A266" stroke="#7E4426" strokeWidth={6} />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 46 * p} 1340) rotate(${d * p * 6})`}><g transform="scale(1.1 1.06)"><Torrao lado={d as -1 | 1} /><Lirio t={t} lado={d as -1 | 1} flores={false} /></g></g>)}
      <g transform={`translate(${540 + Math.sin(t * 16) * 9 * cl(Math.sin(q * Math.PI) * 3)} ${lerp(860, 1330, q) + p * 20}) rotate(0)`} strokeLinejoin="round"><path d="M-9 240 C-46 170 -50 -60 -44 -160 H32 V190 Q20 232 -9 240 Z" fill="url(#metal)" stroke="#3E4D57" strokeWidth={6} /><path d="M-32 -140 C-36 -20 -32 120 -14 200" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-52 -160 H42 L36 -420 Q-6 -454 -46 -420 Z" fill="#E2578F" stroke="#7E1F4D" strokeWidth={6} />{[-230, -310, -390].map((y) => <circle key={y} cx={-6} cy={y} r={12} fill="#FFD3E2" />)}
        {t > w('clean') - 0.1 && <path d="M0 -34 L9 -9 L34 0 L9 9 L0 34 L-9 9 L-34 0 L-9 -9 Z" fill="#fff" transform={`translate(24 -70) scale(${2.1 * Math.sin(br * Math.PI)})`} />}</g>
      <Etiqueta x={540} y={1690} k={mo(t, w('clean'))} tam={50} cor="#1F6577">Clean and sharp</Etiqueta>
    </Cam>
  );
};
/* 8. cada metade com raízes e folhas, no seu vaso justo */
const Metades: Cena = ({ b, t, w }) => {
  const e = w('own') - 0.4, p = pr(t, e, 0.7);
  return (
    <Cam de={[540, 1130, 1.25]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.1, 2)} t={t}><Mesa modo="tarde" t={t} cor={['#FFD98A', '#F2BD5C', '#A8700A']} parede="#6E4A8E" /><Raios t={t} k={0.5} />
      {[-1, 1].map((d) => { const x = 540 + d * 240, y = lerp(1170 + Math.sin(t * 2 + d) * 10, 1345, p); return <g key={d}>
        <g transform={`translate(${x} ${y})`}>{p < 0.98 && <g transform={`scale(${lerp(1, 0.8, p)} 1)`}><Torrao t={t} /></g>}<Lirio t={t + d} cresce={0.9} /></g>
        <g transform={`translate(${x} ${lerp(2100, 1560, pr(t, e - 0.5, 0.6))})`}><Vaso w={284} h={226} cor={VASOS[d < 0 ? 'lilas' : 'rosa']} id={`mm${d + 1}`} /></g></g>; })}
      <Etiqueta x={540} y={1400} k={mo(t, w('roots')) * cl((e - t) * 6)} tam={56} cor="#A8541B">Roots</Etiqueta><Etiqueta x={540} y={960} k={mo(t, w('leaves')) * cl((e + 0.2 - t) * 6)} tam={56} cor="#1F6B45">Leaves</Etiqueta>
      <Selo x={540} y={1440} k={mo(t, w('snug'))} z={1.2} tipo="sim" /><Po t={t} />
    </Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, null, Encharca, Sinais, Tamanho, Dois, Maos, Faca, Metades, null, null, null];
export default cenas;
