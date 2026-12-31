// Artigo «spider plant no babies», o vídeo do narrador. As peças (a fitinha, os filhotes, o vaso)
// servem também o vídeo da planta: artigo-…-planta.tsx importa-as daqui.
import React from 'react';
import { Etiqueta, Po, Raios, Selo, Tesoura, cl, lerp, mo, pr, rng } from '../arte';
import { Lugar, VASOS, type PlantaPropria } from '../artigo';
import { mistura } from '../flora';
import { Cam, DAMASCO, Fundo, Mesa, type Cena } from '../palco';
import { Vaso } from '../plantas';

type P2 = [number, number];
const quad = (a: P2, c: P2, b: P2, u: number): P2 => { const v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; };
/* uma fita que afila para a ponta: larguras em w */
const fita = (a: P2, c: P2, b: P2, w: number) => {
  const e: string[] = [], d: string[] = [];
  for (let i = 0; i <= 12; i++) { const u = i / 12, [x, y] = quad(a, c, b, u), [x2, y2] = quad(a, c, b, u + 0.01), l = Math.hypot(x2 - x, y2 - y) || 1, g = w * Math.min(1, 0.62 + u * 1.6) * (1 - Math.pow(u, 3)), nx = (-(y2 - y) / l) * g, ny = ((x2 - x) / l) * g; e.push(`${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)}`); d.unshift(`${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)}`); }
  return `M${[...e, ...d].join(' L')} Z`;
};
const Tira: React.FC<{ a?: P2; c: P2; b: P2; w: number; tom?: number; seca?: number }> = ({ a = [0, 0], c, b, w, tom = 0, seca = 0 }) => {
  const v = [['#4FA455', '#1F5B3F'], ['#3B8A4C', '#174A3A'], ['#6DB95F', '#27683F']][tom % 3].map((x) => mistura(x, '#C9A860', seca));
  return <g strokeLinejoin="round"><path d={fita(a, c, b, w)} fill={v[0]} stroke={v[1]} strokeWidth={3.5} /><path d={fita(a, c, b, w * 0.42)} fill={mistura('#FBF8D2', '#EBDDAE', seca)} /></g>;
};
/* o filhote: roseta pequena com raízes a despontar; centro em 0,0 (~100 de raio) */
export const Filhote: React.FC<{ s?: number; t?: number; raizes?: boolean }> = ({ s = 1, t = 0, raizes = true }) => s <= 0.01 ? null : (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 1.7) * 4})`}>
    {raizes && [-14, -4, 6, 15].map((x, i) => <path key={x} d={`M${x * 0.5} 4 q${x * 0.7} 20 ${x} ${34 + (i % 2) * 9}`} fill="none" stroke="#FFF3D6" strokeWidth={7} strokeLinecap="round" />)}
    {[-1, 1, -0.75, 0.75, -0.48, 0.48, -0.2, 0.22].map((q, i) => <Tira key={i} c={[q * 78, -92 + Math.abs(q) * 26]} b={[q * 128, -104 + Math.abs(q) * 118]} w={11} tom={i} />)}
  </g>
);
export const FlorB: React.FC<{ s?: number }> = ({ s = 1 }) => s <= 0.01 ? null : (
  <g transform={`scale(${s})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M0 0 C-13 -14 -11 -36 0 -46 C11 -36 13 -14 0 0 Z" transform={`rotate(${a})`} fill="#fff" stroke="#A9B99A" strokeWidth={3} />)}{[30, 90, 150, 210, 270, 330].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M0 0 V-21" stroke="#C9D9A4" strokeWidth={3} /><circle cy={-22} r={5} fill="#F6B52C" /></g>)}<circle r={6} fill="#8CC777" /></g>
);
/* as hastes compridas: [ponta x, ponta y, altura do arco] */
export const HASTES: [number, number, number][] = [[-345, 60, -430], [350, 20, -470], [-235, 190, -330], [245, 180, -350]];
const Haste: React.FC<{ h: [number, number, number]; k: number; bebe: number; flor: number; t: number; cara?: React.ReactNode; s?: number }> = ({ h: [x, y, arco], k, bebe, flor, t, cara, s = 0.95 }) => {
  if (k <= 0.02) return null;
  const c: P2 = [x * 0.72, arco * 1.25], b: P2 = [x + Math.sin(t * 1.3 + x) * 7, y], n = 16, pts = Array.from({ length: n + 1 }, (_, i) => quad([0, -10], c, b, (i / n) * k)), d = `M${pts.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L')}`, [fx, fy] = pts[n];
  return <g strokeLinecap="round" strokeLinejoin="round"><path d={d} fill="none" stroke="#7A7A2E" strokeWidth={13} /><path d={d} fill="none" stroke="#E3DE8C" strokeWidth={7} />
    {[0.62, 0.76, 0.9].map((u, i) => { const [px, py] = quad([0, -10], c, b, u * k); return <g key={u} transform={`translate(${px} ${py - 10}) rotate(${i * 25})`}><FlorB s={0.62 * flor} /></g>; })}
    <g transform={`translate(${fx} ${fy})`}><Filhote s={s * bebe} t={t + x} />{cara && bebe > 0.6 && <g transform={`translate(0 -14) scale(${bebe})`}>{cara}</g>}{bebe < 0.2 && <FlorB s={0.75 * flor} />}</g></g>;
};
/* a fitinha: folhas em arco com a risca creme. hastes 0..1, bebes 0..1, flores 0..1 */
export const Fitinha: React.FC<{ t: number; murcha?: number; cresce?: number; hastes?: number; bebes?: number; flores?: number; caras?: React.ReactNode; quais?: number[] }> = ({ t, murcha: m = 0, cresce = 1, hastes = 0, bebes = 1, flores = 0, caras, quais = [0, 1, 2, 3] }) => {
  const r = rng(23), fs = Array.from({ length: 26 }, (_, i) => ({ q: (((i * 11) % 26) / 25 - 0.5) * 2, a: r(), z: r() }));
  return (
    <g>
      {quais.filter((i) => i < 2).map((i) => <Haste key={i} h={HASTES[i]} t={t} k={hastes} bebe={bebes} flor={flores} cara={caras} />)}
      {fs.map(({ q, a, z }, i) => { const L = (0.78 + z * 0.34) * cresce, v = Math.sin(t * 1.2 + a * 6) * 7, H = (430 - Math.abs(q) * 170) * L * (1 - m * 0.34), x = q * 330 * L + (q < 0 ? -1 : 1) * m * 40; return <Tira key={i} tom={i} seca={m * 0.45 * a} a={[q * 40, 0]} c={[x * 0.42 + v * 0.4, -H * 1.18]} b={[x + v, -H * 0.72 + Math.abs(q) * 190 * L + m * 190]} w={17 * (0.7 + 0.3 * cresce)} />; })}
      {quais.filter((i) => i > 1).map((i) => <Haste key={i} h={HASTES[i]} t={t} k={hastes} bebe={bebes} flor={flores} cara={caras} s={0.8} />)}
    </g>
  );
};
export const planta: PlantaPropria = ({ t, murcha = 0, cresce = 1 }) => <Fitinha t={t} murcha={murcha} cresce={cresce} hastes={murcha > 0.3 ? 0 : 1} />;
/* no vaso: a base em 0,0 */
export const NoVaso: React.FC<React.ComponentProps<typeof Fitinha> & { w?: number; h?: number; cor?: string; s?: number; id: string; cara?: React.ReactNode }> = ({ w = 280, h = 220, cor = 'azul', s = 1, id, cara, quais, ...p }) => (
  <g transform={`scale(${s})`}><Vaso w={w} h={h} cor={VASOS[cor]} id={id} liso={!!cara} /><g transform={`translate(0 ${-h + 10})`}><Fitinha quais={quais} {...p} /></g>{cara && <g transform={`translate(0 ${-h * 0.42}) scale(${w / 430})`}>{cara}</g>}</g>
);
/* a janela de um bolo de anos: «um ano» */
export const Bolo: React.FC<{ t: number; k: number }> = ({ t, k }) => k <= 0 ? null : (
  <g transform={`scale(${k})`} strokeLinejoin="round"><ellipse cy={8} rx={190} ry={22} fill="url(#sombra)" /><ellipse rx={180} ry={26} fill="url(#branco)" stroke="#8D7358" strokeWidth={4} /><path d="M-140 -120 V-14 Q0 22 140 -14 V-120 Z" fill="#E9A06A" stroke="#8A4A24" strokeWidth={5} /><path d="M-140 -70 Q0 -40 140 -70" fill="none" stroke="#FFF3DA" strokeWidth={13} /><path d="M-146 -126 Q0 -176 146 -126 V-96 q-18 34 -38 4 q-20 40 -44 6 q-22 44 -46 6 q-24 36 -44 0 q-24 30 -42 -6 q-20 24 -32 -10 Z" fill="#FFC0D4" stroke="#B5557A" strokeWidth={5} />
    <text textAnchor="middle" y={-140} fontFamily="Jakarta" fontWeight={800} fontSize={150} fill="#FFC94D" stroke="#8A5A08" strokeWidth={9} paintOrder="stroke">1</text><g transform={`translate(4 -262) scale(${1 + Math.sin(t * 11) * 0.08} ${1 + Math.sin(t * 8) * 0.14})`}><circle r={74} fill="url(#halo)" /><path d="M0 22 C-26 8 -16 -22 0 -46 C16 -22 26 8 0 22 Z" fill="#FF8A2B" stroke="#C9480A" strokeWidth={4} /><path d="M0 16 C-10 6 -6 -8 0 -20 C6 -8 10 6 0 16 Z" fill="#FFE48A" /></g></g>
);
/* o vaso grande demais em corte: terra a perder de vista e meia dúzia de raízes. topo em 0,0; 760 de largo */
export const VasoEnorme: React.FC<{ t: number; k: number; cor?: string }> = ({ t, k, cor = 'terracota' }) => { const c = VASOS[cor]; return (
  <g strokeLinecap="round" strokeLinejoin="round"><ellipse cy={500} rx={360} ry={36} fill="url(#sombra)" /><path d="M-370 20 L-272 480 Q0 512 272 480 L370 20 Z" fill="#4A2A1E" stroke={c[0]} strokeWidth={30} /><path d="M-370 20 L-272 480 Q0 512 272 480 L370 20" fill="none" stroke={c[1]} strokeWidth={16} />
    {Array.from({ length: 70 }, (_, i) => { const y = 50 + ((i * 61) % 410), w = 330 - y * 0.2; return <ellipse key={i} cx={(((i * 97) % 200) / 100 - 1) * w * 0.94} cy={y} rx={8 + (i % 3) * 3} ry={6} fill={i % 3 ? '#6E4432' : '#24120D'} />; })}
    {[-1, -0.5, 0, 0.5, 1].map((q, i) => { const d = `M${q * 26} 14 q${q * 50} 40 ${q * 60 + Math.sin(t + i) * 5} ${96 + (i % 2) * 34}`; return <g key={q} fill="none"><path d={d} stroke="#2B1712" strokeWidth={21} /><path d={d} stroke="#F6E6C4" strokeWidth={13} /></g>; })}
    <g opacity={k} fill="none" stroke="#FFE3A0" strokeWidth={9} strokeDasharray="4 22"><path d="M-130 190 L-230 420 M130 190 L230 420 M0 200 V440" /></g>
    <path d="M-400 -34 H400 L388 44 H-388 Z" fill={c[1]} stroke={c[0]} strokeWidth={6} /><path d="M-370 -12 H190" stroke="#fff" strokeWidth={9} opacity={0.5} /></g>); };

/* 0. a tesoura corta uma haste e o filhote cai */
const Hook: Cena = ({ t, w }) => {
  const c = w('cutting') + 0.15, q = cl((t - c) / 0.75), ap = pr(t, 0, 0.45);
  return (
    <Cam de={[760, 1010, 1.5]} a={[560, 1040, 1]} k={pr(t, 0.5, 1.5)} t={t}><Lugar lugar="cozinha" t={t} /><Raios t={t} k={0.5} />
      <g transform="translate(470 1560)"><NoVaso t={t} id="h0" w={320} h={250} cor="rosa" hastes={1} quais={t < c ? [0, 1, 2] : [0, 2]} /></g>
      {t >= c && <g><path d="M470 1306 Q560 1010 690 905" fill="none" stroke="#7A7A2E" strokeWidth={13} strokeLinecap="round" /><path d="M470 1306 Q560 1010 690 905" fill="none" stroke="#E3DE8C" strokeWidth={7} strokeLinecap="round" />
        <g transform={`translate(${lerp(820, 850, q)} ${lerp(1330, 1590, q * q)}) rotate(${q * 50})`}><path d="M0 0 C-10 -140 -40 -250 -100 -330" fill="none" stroke="#7A7A2E" strokeWidth={13} strokeLinecap="round" /><path d="M0 0 C-10 -140 -40 -250 -100 -330" fill="none" stroke="#E3DE8C" strokeWidth={7} strokeLinecap="round" /><Filhote s={1.05} t={t} /></g></g>}
      <g transform={`translate(${lerp(1300, 860, ap)} ${900 - Math.sin(ap * 3) * 10}) rotate(-6) scale(.92)`}><Tesoura a={t < c ? 6 + 16 * cl((c - t) * 4) : 3 + 9 * Math.abs(Math.sin((t - c) * 6)) } /></g>
      <Selo x={250} y={690} k={mo(t, c + 0.35) * 1.3} tipo="nao" />
    </Cam>
  );
};
/* a ponta da haste de perto: a flor abre e dá lugar ao filhote. e0: flores; e1: filhote */
export const Ponta: React.FC<{ t: number; e0: number; e1: number }> = ({ t, e0, e1 }) => {
  const f = [0, 1, 2, 3].map((i) => mo(t, e0 + i * 0.16, 0.5)), k = mo(t, e1, 0.9);
  return <g strokeLinecap="round"><path d="M-160 640 C60 420 260 520 600 960" fill="none" stroke="#7A7A2E" strokeWidth={34} /><path d="M-160 640 C60 420 260 520 600 960" fill="none" stroke="#E3DE8C" strokeWidth={22} /><path d="M-160 634 C60 414 260 514 600 954" fill="none" stroke="#FFFBD0" strokeWidth={6} />
    {([[190, 520], [330, 600], [450, 730], [560, 880]] as P2[]).map(([x, y], i) => <g key={i} transform={`translate(${x + 26} ${y - 44}) rotate(${i * 21 + Math.sin(t * 1.5 + i) * 5})`}><FlorB s={f[i] * 1.75 * (i === 3 ? 1 - cl(k) : 1)} /></g>)}
    <g transform="translate(620 1010)"><circle r={330 * cl(k)} fill="url(#halo)" opacity={0.7} /><Filhote s={k * 2.6} t={t} /></g></g>;
};
const Pontas: Cena = ({ b, t, w }) => (
  <Cam de={[600, 960, 1.35]} a={[540, 1010, 1]} k={pr(t, b.t0, 2.6)} t={t}><Fundo id="pt" c={['#CDEBB2', '#6DB58A', '#1F5F5A']} /><Raios t={t} /><g opacity={0.35} transform="translate(900 1980) scale(2.2)"><Fitinha t={t * 0.6} /></g>
    <g transform="translate(-20 110)"><Ponta t={t} e0={w('white') - 0.9} e1={b.t0 + 0.2} /></g><Etiqueta x={600} y={1500} k={mo(t, w('tips'))} tam={62} cor="#1F6B45">Baby</Etiqueta><Etiqueta x={250} y={890} k={mo(t, w('flowers') - 0.2)} tam={54} cor="#8A6A14">Flowers</Etiqueta><Po t={t} /></Cam>
);
/* 2. arrumadinha, com os tocos; os filhotes que podiam ser, a tracejado, somem-se */
const Tocos: Cena = ({ b, t, w }) => {
  const some = pr(t, w('never') - 0.1, 0.9);
  return (
    <Cam de={[540, 1240, 1.4]} a={[540, 1030, 1]} k={pr(t, b.t0, 1.9)} t={t}><Lugar lugar="cozinha" t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#2B2A6B" opacity={0.18 + some * 0.16} />
      <g transform="translate(540 1560)"><NoVaso t={t} id="tc" w={320} h={250} cor="rosa" murcha={0.12} />{[-1, 1, -0.45, 0.5].map((q, i) => <g key={q} strokeLinecap="round"><path d={`M${q * 40} -246 q${q * 110} -200 ${q * 230} -${300 + i * 14}`} fill="none" stroke="#7A7A2E" strokeWidth={17} /><path d={`M${q * 40} -246 q${q * 110} -200 ${q * 230} -${300 + i * 14}`} fill="none" stroke="#E3DE8C" strokeWidth={10} /><ellipse cx={q * 270} cy={-546 - i * 14} rx={13} ry={9} fill="#A8743A" stroke="#6E4426" strokeWidth={3} /></g>)}</g>
      {([[190, 1230], [890, 1200], [230, 850], [850, 830]] as P2[]).map(([x, y], i) => <g key={i} opacity={0.95 * mo(t, b.t0 + 0.9 + i * 0.12) * (1 - some)} transform={`translate(${x} ${y - some * 90}) scale(${1 + some * 0.4})`}><circle r={118} fill="#fff" opacity={0.4} /><circle r={118} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="22 18" /><g transform="translate(0 30)" opacity={0.75}><Filhote s={0.72} raizes={false} /></g></g>)}
    </Cam>
  );
};
/* 3. a planta novinha e o bolo de um ano */
const Nova: Cena = ({ b, t, w }) => (
  <Cam de={[420, 1240, 1.45]} a={[540, 1040, 1]} k={pr(t, w('young') - 0.4, 1.5)} t={t}><Lugar lugar="sala" t={t} /><Raios t={t} k={0.6} />
    <g transform="translate(330 1560)"><NoVaso t={t} id="nv" w={230} h={180} cor="lilas" cresce={lerp(0.42, 0.6, mo(t, w('young') - 0.2, 0.9))} /></g>
    <g transform="translate(770 1570) scale(1.18)"><Bolo t={t} k={mo(t, w('year') - 0.5, 0.6)} /></g><Etiqueta x={330} y={1660} k={mo(t, w('young'))} tam={56} cor="#5E4390">Still young</Etiqueta><Po t={t} />
  </Cam>
);
/* 4. num canto escuro: comprida e mole */
const Escuro: Cena = ({ b, t, w }) => (
  <Cam de={[620, 1200, 1.35]} a={[540, 1040, 1]} k={pr(t, b.t0, 2.2)} t={t}><Lugar lugar="quarto" t={t} escuro /><path d="M1200 500 L1200 860 L420 1700 L160 1600 Z" fill="#CFE0FF" opacity={0.16} />
    <g transform="translate(500 1560)"><ellipse cy={-300} rx={470} ry={360} fill="#8C86D8" opacity={0.25} /><NoVaso t={t} id="es" w={300} h={235} cor="creme" murcha={lerp(0.2, 1, pr(t, w('floppy') - 0.7, 1.1))} /></g>
    <Etiqueta x={540} y={1670} k={mo(t, w('floppy'))} tam={58} cor="#5A3E9B">Floppy, no flowers</Etiqueta></Cam>
);
/* 5. para a janela; ao meio-dia o cortinado leve filtra o sol */
const ParaJanela: Cena = ({ b, t, w }) => {
  const n = pr(t, b.t0 + 0.1, 1), v = pr(t, w('midday') - 0.5, 0.8);
  return (
    <Cam de={[380, 1200, 1.3]} a={[540, 1030, 1]} k={pr(t, b.t0 + 0.1, 1.7)} t={t}><Mesa modo="sol" t={t} cor={['#8FD0A8', '#5CAE82', '#256048']} parede="#F0B872" />
      <g transform="translate(760 640)"><circle r={330} fill="url(#halo)" /><circle r={104} fill="url(#orbe)" stroke="#E07A12" strokeWidth={6} />{Array.from({ length: 12 }, (_, k) => <path key={k} d="M-13 -124 L0 -178 L13 -124 Z" transform={`rotate(${k * 30 + t * 12})`} fill="#FFC23D" />)}</g><Raios t={t} k={1 - v * 0.6} />
      <g transform={`translate(0 ${(1 - v) * -1300})`} opacity={0.86}>{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${100 + i * 80} 0 q${18 + Math.sin(t + i) * 8} 620 0 1236 h82 q${18 + Math.sin(t + i) * 8} -620 0 -1236 Z`} fill={i % 2 ? '#FFFDF4' : '#F6EBD8'} stroke="#DCCBB0" strokeWidth={2.5} />)}</g>
      <g transform={`translate(${lerp(-120, 540, n)} ${1560 - Math.abs(Math.sin(n * Math.PI * 3)) * 46})`}><NoVaso t={t} id="pj" w={300} h={235} murcha={lerp(0.7, 0, pr(t, b.t0 + 0.7, 1.2))} hastes={pr(t, w('midday'), 1.6)} bebes={0} flores={mo(t, w('off') - 0.3)} /></g>
      <Etiqueta x={540} y={1690} k={mo(t, w('bright'))} tam={56} cor="#1F6B45">Bright, no midday sun</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 6. perdida num vaso enorme */
const Enorme: Cena = ({ b, t, w }) => (
  <Cam de={[540, 960, 1.7]} a={[540, 1090, 1]} k={pr(t, w('pot') - 0.3, 1.5)} t={t}><Lugar lugar="escritorio" t={t} /><g transform="translate(540 1140)"><g transform="translate(0 -10) scale(.86)"><Fitinha t={t} murcha={0.15} cresce={0.75} /></g><VasoEnorme t={t} k={mo(t, w('big'))} /></g>
    <Etiqueta x={540} y={1500} k={mo(t, w('big'))} tam={72} cor="#A8541B">Too much room</Etiqueta><Selo x={890} y={900} k={mo(t, w('hold')) * 1.3} tipo="nao" /></Cam>
);
/* 7. as raízes empurram-na para cima; salta para um vaso só um pouco maior */
const Justo: Cena = ({ b, t, w }) => {
  const e = w('go') - 0.1, p = pr(t, e + 0.35, 0.7), up = mo(t, b.t0 + 0.6, 0.8), x = lerp(290, 760, p), y = lerp(1320 - up * 46, 1292, p) - Math.sin(p * Math.PI) * 300;
  return (
    <Cam de={[300, 1260, 1.45]} a={[540, 1060, 1]} k={pr(t, e - 0.3, 1.3)} t={t}><Lugar lugar="varanda" t={t} /><Raios t={t} k={0.7} />
      <g transform="translate(290 1560)"><Vaso w={270} h={214} cor={VASOS.lilas} id="j1" /></g><g transform="translate(760 1560)" opacity={mo(t, e - 0.4) > 0 ? 1 : 0}><g transform={`scale(${mo(t, e - 0.4)})`}><Vaso w={336} h={266} cor={VASOS.terracota} id="j2" /></g></g>
      <defs><clipPath id="jt"><path d={p > 0.92 ? 'M-400 -900 H400 V-40 H-400 Z' : p > 0 ? 'M-500 -900 H500 V400 H-500 Z' : `M-500 -900 H500 V${up * 46 + 26} H-500 Z`} /></clipPath></defs>
      <g transform={`translate(${x} ${y}) rotate(${Math.sin(p * Math.PI) * 12})`}><g clipPath="url(#jt)"><path d="M-112 0 H112 L88 168 Q0 196 -88 168 Z" fill="#5A3526" stroke="#2B1712" strokeWidth={5} />{Array.from({ length: 13 }, (_, i) => { const d = `M${-98 + i * 16} 6 q${Math.sin(i * 2) * 22} 80 ${Math.sin(i * 1.4) * 14} ${150 - Math.abs(i - 6) * 5}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#7A5230" strokeWidth={15} /><path d={d} stroke="#F6E6C4" strokeWidth={9} /></g>; })}</g><Fitinha t={t} cresce={lerp(0.8, 0.95, mo(t, e + 1, 0.8))} /></g>
      <Etiqueta x={760} y={1660} k={mo(t, w('size') - 0.3)} tam={56} cor="#1F6B45">One size up</Etiqueta>
    </Cam>
  );
};
/* 8. as hastes crescem em paz e os filhotes abrem, um a um */
const EmPaz: Cena = ({ b, t }) => (
  <Cam de={[540, 1240, 1.35]} a={[540, 1040, 1]} k={pr(t, b.t0, 2.2)} t={t}><Mesa modo="sol" t={t} cor={DAMASCO} parede="#C9785A" /><Raios t={t} /><circle cx={540} cy={1060} r={560} fill="url(#halo)" opacity={0.5} />
    <g transform="translate(540 1540)"><NoVaso t={t} id="ep" w={300} h={235} hastes={pr(t, b.t0 - 0.2, 1.5)} flores={mo(t, b.t0 + 0.7)} bebes={mo(t, b.t0 + 1.3, 0.8)} /></g><Po t={t} n={36} /></Cam>
);
const cenas: (Cena | null)[] = [Hook, Pontas, Tocos, Nova, Escuro, ParaJanela, Enorme, Justo, EmPaz, null, null];
export default cenas;
