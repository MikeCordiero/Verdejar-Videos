// Artigo «how to water a peperomia», o vídeo em que a planta fala.
import React from 'react';
import { Etiqueta, Po, Raios, cl, lerp, mo, pr } from '../arte';
import { Dedo, Lugar, VASOS } from '../artigo';
import { Cam, Fundo, type Cena } from '../palco';
import { Cara, Vaso, boca } from '../plantas';
import { Chuveiro, Gorda, Gota, Peperomia, Regador, TOM } from './artigo-how-to-water-a-peperomia';
export { planta } from './artigo-how-to-water-a-peperomia';

/* a personagem: a peperómia no vaso cor-de-rosa com cara; base em 0,0 */
const Eu: React.FC<{ s?: number; cara: React.ReactNode; gordo?: number } & React.ComponentProps<typeof Peperomia>> = ({ s = 1, cara, gordo = 0, ...p }) => (
  <g transform={`scale(${s}) rotate(${Math.sin(p.t * 2.2) * 1.2})`}><g transform="translate(0 -292) scale(1.08)"><Peperomia {...p} /></g><g transform={`scale(${1 + gordo * 0.14} 1)`}><Vaso w={400} h={306} cor={VASOS.rosa} liso id={`v${p.id}`} /></g><g transform="translate(0 -138) scale(.92)">{cara}</g></g>
);
const Carimbo: React.FC<{ x: number; y: number; k: number; children: string }> = ({ x, y, k, children }) => <g transform={`rotate(-7 ${x} ${y})`}><Etiqueta x={x} y={y} k={k} tam={54} cor="#D63A3A">{children}</Etiqueta></g>;
const Brilho: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <path d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6 Z" fill="#fff" transform={`translate(${x} ${y}) scale(${k})`} />;

/* 0. a água já lhe chega ao queixo e o regador continua (é a capa: a cara não pisca) */
const Hook: Cena = ({ b, t, w }) => {
  const n = pr(t, 0, 1.8), y = lerp(1690, 1575, n) + Math.sin(t * 2.6) * 8, onda = (d: number) => `M-400 ${y + d} ${Array.from({ length: 12 }, (_, i) => `q80 ${(i % 2 ? 1 : -1) * 26} 160 0`).join(' ')}`;
  return (
    <Cam de={[600, 1150, 1.5]} a={[540, 1050, 1]} k={pr(t, 0.4, 1.3)} t={t}><Fundo id="q0f" c={['#FFE08F', '#F58F63', '#A2305E']} /><Raios t={t} /><circle cx={500} cy={1000} r={600} fill="url(#halo)" opacity={0.8} />
      <g transform={`translate(${470 + Math.sin(t * 36) * 4 * cl(1 - Math.abs(t - w('goner')) * 2)} ${1660 + Math.sin(t * 2.6) * 8})`}><Eu id="q0" t={t} s={1.28} murcha={lerp(0, 0.35, n)} amarela={lerp(0, 0.5, n)} cara={<Cara t={0.3} abre={boca(b, t)} humor="preocupada" olha={t < w('goner') - 0.2 ? [0.8, -0.9] : [0, 0]} />} /></g>
      <path d={`${onda(0)} V2400 H-400 Z`} fill="#3DA6C9" opacity={0.55} /><path d={onda(0)} fill="none" stroke="#E4FBFF" strokeWidth={13} strokeLinecap="round" /><path d={`${onda(120)} V2400 H-400 Z`} fill="#1E6C9A" opacity={0.45} />
      {Array.from({ length: 12 }, (_, i) => { const p = (t * 0.5 + i * 0.137) % 1; return <circle key={i} cx={90 + i * 82 + Math.sin(t * 3 + i) * 10} cy={lerp(1860, y + 20, p)} r={8 + (i % 3) * 6} fill="none" stroke="#E4FBFF" strokeWidth={5} opacity={1 - p} />; })}
      <Chuveiro x={710} y={770} y1={1300} t={t} n={24} larga={240} /><g transform={`translate(725 730) rotate(${-6 + Math.sin(t * 3) * 2}) scale(.68)`}><Regador /></g></Cam>
  );
};
/* 1. enxotou a água; a barriga cheia */
const Cheia: Cena = ({ b, t, w }) => {
  const f = mo(t, w('full') - 0.2, 0.6);
  return (
    <Cam de={[540, 1400, 1.4]} a={[540, 1060, 1]} k={pr(t, w("i'm") + 0.5, 1.4)} t={t}><Lugar lugar="escritorio" t={t} /><circle cx={540} cy={1080} r={620} fill="url(#luz)" opacity={0.6} />
      <g transform="translate(540 1600)"><Eu id="q1" t={t} s={1.14} gordo={f} cara={<Cara t={t} abre={boca(b, t)} humor={t > w('full') - 0.1 ? 'pisca' : 'feliz'} olha={[0, 0]} />} /></g>
      <g transform={`translate(${lerp(820, 1500, pr(t, w('not') + 0.3, 0.7))} 700) scale(.5)`}><Regador /></g><g transform={`translate(830 790) scale(${mo(t, w('not') - 0.15) * (1 - pr(t, w('full') - 0.2, 0.3))})`}><circle r={150} fill="none" stroke="#DE3F3F" strokeWidth={34} /><path d="M-104 -104 L104 104" stroke="#DE3F3F" strokeWidth={34} /></g>
      <g transform={`translate(860 820) scale(${f})`} strokeLinejoin="round" strokeLinecap="round"><rect x={-110} y={-62} width={200} height={124} rx={26} fill="#FFFDF4" stroke="#3B1547" strokeWidth={10} /><rect x={94} y={-26} width={26} height={52} rx={10} fill="#3B1547" />{[0, 1, 2].map((i) => <rect key={i} x={-90 + i * 56} y={-42} width={46} height={84} rx={10} fill="#45B4D6" opacity={mo(t, w('full') - 0.1 + i * 0.12) > 0.3 ? 1 : 0} />)}</g>
      <Etiqueta x={540} y={1690} k={mo(t, w('thirsty') - 0.1)} tam={56} cor="#1F6E8C">Not thirsty</Etiqueta></Cam>
  );
};
/* 2. as folhas ficam transparentes: garrafas de água; ela bebe de uma com palhinha */
const Garrafas: Cena = ({ b, t, w }) => {
  const g = w('bottles') - 0.4, s = w('sip') - 0.2, n = lerp(0.95, 0.62, cl((t - s) / 2));
  return (
    <Cam de={[480, 880, 1.45]} a={[540, 1060, 1]} k={pr(t, g, 1.4)} t={t}><Lugar lugar="janela" t={t} /><Raios t={t} />
      <g transform="translate(400 1600)"><Eu id="q2" t={t} s={1.1} agua={t > g ? 0.85 : undefined} cara={<Cara t={t} abre={t > s && t < s + 0.5 ? 0.15 : boca(b, t)} humor={t > s ? 'pisca' : 'feliz'} olha={t > s ? [0.9, 0] : [0, -0.9]} />} /></g>
      <g transform={`translate(860 1480) rotate(${4 + Math.sin(t * 1.6) * 2}) scale(${2.1 * mo(t, s - 0.5, 0.5)})`}><Gorda c={TOM[0]} agua={n} t={t} id="q2g" /><path d="M-6 -70 L-20 -214 L-84 -208" fill="none" stroke="#7E1F4D" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /><path d="M-6 -70 L-20 -214 L-84 -208" fill="none" stroke="#FFD0E0" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /></g>
      <Etiqueta x={540} y={1690} k={mo(t, w('water') - 0.1)} tam={56} cor="#1F6E8C">Water in my leaves</Etiqueta><Po t={t} /></Cam>
  );
};
/* 4. o dedo cutuca-lhe a terra; sai sujo, e a pessoa vai-se embora */
const Cutuca: Cena = ({ b, t, w }) => {
  const f = pr(t, w('finger') - 0.3, 0.6), s = pr(t, w("it's") - 0.1, 0.5), v = pr(t, w('walk') - 0.1, 0.8);
  return (
    <Cam de={[620, 900, 1.35]} a={[540, 1060, 1]} k={pr(t, w('soil') - 0.1, 1.4)} t={t}><Lugar lugar="quarto" t={t} /><circle cx={500} cy={1100} r={600} fill="url(#luz)" opacity={0.55} />
      <g transform={`translate(460 1600) scale(1.2)`}><g transform="translate(-50 -292) rotate(-9) scale(.98)"><Peperomia id="q4" t={t} /></g><Vaso w={400} h={306} cor={VASOS.rosa} liso id="vq4" /><g transform="translate(0 -138) scale(.92)"><Cara t={t} abre={boca(b, t)} humor={v > 0.3 ? 'pisca' : f > 0.5 && s < 0.5 ? 'preocupada' : 'feliz'} olha={v > 0 ? [0.9, -0.3] : [0.7, -0.9]} /></g></g>
      <defs><clipPath id="cu"><path d={s > 0.02 ? 'M-400 -900 H1900 V2400 H-400 Z' : 'M-400 -900 H1900 V1236 H-400 Z'} /></clipPath></defs>
      <g clipPath="url(#cu)"><g transform={`translate(${615 + v * 760} ${lerp(900, 1290, f) - s * 250 + Math.sin(v * 12) * 16}) scale(.82)`}><Dedo manga="#F2B33D" />{s > 0 && [[-16, -20], [10, -34], [-4, -64], [18, -84], [-20, -92]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={14} ry={10} fill="#3B2018" stroke="#160906" strokeWidth={3} />)}</g></g>
      {s > 0.5 && [0, 1].map((i) => { const p = (t * 0.9 + i / 2) % 1; return <Gota key={i} x={650 + v * 760} y={lerp(1060, 1230, p * p)} s={1.1} o={1 - p} />; })}
      <Etiqueta x={540} y={1690} k={mo(t, w('damp') - 0.1)} tam={58} cor="#1F4E78">Damp? Wait</Etiqueta></Cam>
  );
};
/* 5. um bom gole na varanda; depois salta do prato */
const Gole: Cena = ({ b, t, w }) => {
  const r = w('good') - 0.4, e = w('saucer') - 0.5, chove = cl((t - r) * 3) * cl((w("don't") - t) * 3 + 0.5), k = pr(t, e, 0.7), x = lerp(430, 380, k);
  return (
    <Cam de={[560, 900, 1.35]} a={[540, 1060, 1]} k={pr(t, r + 0.5, 1.5)} t={t}><Lugar lugar="varanda" t={t} /><circle cx={480} cy={1080} r={600} fill="url(#luz)" opacity={0.5} />
      <g transform={`translate(${lerp(430, 830, k)} ${1640 + k * 10}) scale(.92) rotate(${k * 12})`} strokeLinejoin="round"><path d="M-270 -34 H270 L222 22 Q0 38 -222 22 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} /><ellipse cy={-34} rx={270} ry={36} fill="#1B525B" stroke="#8AD3CD" strokeWidth={6} />{t > r && k < 0.9 && <ellipse cy={-32} rx={244} ry={26} fill="url(#agua)" opacity={1 - k} />}</g>
      <g transform={`translate(${x} ${1610 - Math.sin(k * Math.PI) * 130})`}><Eu id="q5" t={t} s={1.12} murcha={lerp(0.4, 0, pr(t, r, 1.4))} cara={<Cara t={t} abre={boca(b, t)} humor={chove > 0.5 ? 'pisca' : 'feliz'} olha={t > e ? [0.9, 0.8] : [0.5, -0.9]} />} /></g>
      <Chuveiro x={650} y={740} y1={1230} t={t} o={chove} larga={260} n={26} /><g transform={`translate(${lerp(1400, 665, cl(chove * 1.2))} 700) rotate(-5) scale(.66)`}><Regador /></g>
      {[[200, 760], [360, 620], [600, 720], [720, 960], [130, 1040]].map(([a, c], i) => <Brilho key={i} x={a} y={c} k={2.4 * Math.abs(Math.sin(t * 2.2 + i)) * cl((t - e) * 2)} />)}
      <Carimbo x={790} y={640} k={mo(t, e + 0.35, 0.35)}>Much better!</Carimbo><Etiqueta x={540} y={1700} k={mo(t, w('saucer') - 0.1)} tam={56} cor="#1F6B45">Empty the saucer</Etiqueta></Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, Cheia, Garrafas, null, Cutuca, Gole, null, null];
export default cenas;
