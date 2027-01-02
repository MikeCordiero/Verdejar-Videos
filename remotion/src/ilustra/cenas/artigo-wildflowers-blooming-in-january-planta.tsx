// Artigo «wildflowers blooming in January», o vídeo em que fala o amor-perfeito de inverno.
import React from 'react';
import { Etiqueta, MaoPinca, Po, Raios, cl, lerp, mo, pr } from '../arte';
import { Lugar, VASOS } from '../artigo';
import { Cam, type Cena } from '../palco';
import { Cara, Vaso, boca } from '../plantas';
import { Amor, FlorAmor } from './artigo-wildflowers-blooming-in-january';

export { planta } from './artigo-wildflowers-blooming-in-january';
type CaraP = Omit<React.ComponentProps<typeof Cara>, 't'>;
const Eu: React.FC<Omit<React.ComponentProps<typeof Amor>, 'cresce'> & { id: string; s?: number; cara?: CaraP }> = ({ t, id, s = 1, cara, ...p }) => (
  <g transform={`scale(${s})`}><g transform="translate(0 -322)"><Amor t={t} {...p} /></g><Vaso w={450} h={340} cor={VASOS.terracota} liso id={id} /><g transform="translate(0 -152)"><Cara t={t} s={1.04} {...cara} /></g></g>
);
const Carimbo: React.FC<{ x: number; y: number; k: number; children: string }> = ({ x, y, k, children }) => <g transform={`rotate(-7 ${x} ${y})`}><Etiqueta x={x} y={y} k={k} tam={60} cor="#D63A3A">{children}</Etiqueta></g>;
const Neve: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => o <= 0 ? null : <g opacity={o}>{Array.from({ length: 64 }, (_, i) => <circle key={i} cx={((i * 197) % 1300) - 110 + Math.sin(t + i) * 24} cy={((i * 131 + t * (100 + (i % 5) * 34)) % 1900) - 60} r={5 + (i % 4) * 3} fill="#fff" opacity={0.85} />)}</g>;
const Frio: React.FC<{ o: number }> = ({ o }) => <rect x={-400} y={-400} width={1880} height={2720} fill="#2F4FA0" opacity={0.5 * o} />;
/* prato do vaso; centro em 0,0 */
const Prato: React.FC<{ agua: number }> = ({ agua }) => <g><path d="M-290 -14 H290 L240 40 Q0 58 -240 40 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} strokeLinejoin="round" /><ellipse cy={-14} rx={290} ry={34} fill="#1B525B" stroke="#8AD3CD" strokeWidth={6} />{agua > 0 && <ellipse cy={-14} rx={270} ry={27} fill="url(#agua)" opacity={agua} />}</g>;
const Regador: React.FC = () => ( // o ralo está em 0,0, à esquerda
  <g strokeLinejoin="round"><path d="M420 -120 C560 -140 560 120 420 110" fill="none" stroke="#123F47" strokeWidth={44} /><path d="M420 -120 C560 -140 560 120 420 110" fill="none" stroke="#4FA9A8" strokeWidth={30} /><path d="M30 -10 L210 120 L210 60 L70 -40 Z" fill="#4FA9A8" stroke="#123F47" strokeWidth={6} /><path d="M190 -130 H430 L450 190 H180 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} /><path d="M-14 24 L60 -64 L84 -36 L20 46 Z" fill="#77C6C2" stroke="#123F47" strokeWidth={6} /><path d="M222 -90 V150" stroke="#D3F4EE" strokeWidth={15} strokeLinecap="round" opacity={0.6} /></g>
);

/* 0. neva, e o regador não pára: a água sobe e transborda */
const Hook: Cena = ({ b, t, w }) => {
  const d = w('drowning') - 0.2, tr = Math.sin(t * 42) * 5, n = pr(t, 0.2, 2);
  return (
    <Cam de={[540, 1420, 1.6]} a={[540, 1040, 1]} k={pr(t, 0.35, 1.5)} t={t}>
      <Lugar lugar="varanda" t={t} neve /><Frio o={0.55} />
      <g transform={`translate(${500 + tr} 1600)`}><Eu t={t} id="h0" s={1.06} murcha={lerp(0.35, 0.8, n)} flor={0.95} cara={{ abre: boca(b, t), humor: 'preocupada', olha: [0.6, t > d ? -0.9 : 0.1] }} /></g>
      <g transform="translate(500 1616)"><path d={`M${lerp(-250, -470, n)} 10 Q-250 ${-30 - 20 * n} 0 ${-20 - 20 * n} T${lerp(250, 470, n)} 10 Q${lerp(200, 360, n)} 70 0 78 T${lerp(-250, -470, n)} 10 Z`} fill="url(#agua)" stroke="#2C86A8" strokeWidth={6} opacity={0.88} />{[-1, 1].map((s) => <path key={s} d={`M${s * 236} -330 C${s * 290} -260 ${s * 250} -130 ${s * 268 + Math.sin(t * 9) * 5} ${lerp(-300, 0, n)}`} fill="none" stroke="#7FD3E8" strokeWidth={30} strokeLinecap="round" opacity={0.9 * n} />)}</g>
      <g transform={`translate(700 ${770 + Math.sin(t * 5) * 8}) rotate(-20)`}><Regador /></g>
      {Array.from({ length: 16 }, (_, i) => { const p = (t * 1.5 + i * 0.0625 * 3) % 1; return <path key={i} d="M0 -26 C12 -8 18 2 18 11 A18 18 0 0 1 -18 11 C-18 2 -12 -8 0 -26 Z" transform={`translate(${690 - p * 90 - (i % 4) * 30} ${lerp(800, 1270, p * p)}) scale(1.15)`} fill="url(#agua)" stroke="#2C86A8" strokeWidth={3} />; })}
      <Neve t={t} />
    </Cam>
  );
};
/* 1. com a geada, fecha as flores e espera de cachecol */
const Espera: Cena = ({ b, t, w }) => {
  const k = pr(t, w('freezes') - 0.6, 1.1);
  return (
    <Cam de={[540, 1380, 1.35]} a={[540, 1050, 1]} k={pr(t, b.t0 + 0.2, 1.8)} t={t}>
      <Lugar lugar="varanda" t={t} neve /><Frio o={0.2 + 0.6 * k} />
      <g transform={`translate(${540 + Math.sin(t * 36) * 3 * k} 1600)`}><Eu t={t * 0.7} id="h1" s={1.1} murcha={0.3 * k} flor={lerp(1, 0.05, k)} cara={{ abre: boca(b, t), olha: [Math.sin(t * 0.9) * 0.8, -0.5], humor: k > 0.5 ? 'preocupada' : 'feliz' }} />
        <g transform={`scale(1.1) translate(0 ${lerp(-1800, 0, mo(t, w('stop') - 0.5, 0.5))})`} strokeLinejoin="round"><path d="M-234 -350 Q0 -276 234 -350 L226 -296 Q0 -226 -226 -296 Z" fill="#E4483A" stroke="#7E1420" strokeWidth={6} /><path d={`M120 -262 q${40 + Math.sin(t * 2) * 8} 110 20 250 l80 -6 q40 -140 -10 -264 Z`} fill="#E4483A" stroke="#7E1420" strokeWidth={6} /><path d="M-150 -322 l6 50 M-60 -304 l4 50 M40 -302 l-2 50 M150 -190 l76 -8 M150 -110 l80 -6" stroke="#FFF1DC" strokeWidth={15} /></g></g>
      <Neve t={t} /><Etiqueta x={540} y={1690} k={mo(t, w('wait') - 0.1)} tam={54} cor="#2F4FA0">Just waiting</Etiqueta>
    </Cam>
  );
};
/* 2. o sol amacia, a neve pára e tudo abre */
const Volta: Cena = ({ b, t, w }) => {
  const m = w('mild') - 0.1, k = pr(t, m, 1.9);
  return (
    <Cam de={[540, 1230, 1.3]} a={[540, 1040, 1]} k={pr(t, m, 1.9)} t={t}>
      <Lugar lugar="varanda" t={t} /><Frio o={1 - k} /><Raios t={t} k={k} /><g transform={`translate(880 ${lerp(1100, 690, k)})`}><circle r={330} fill="url(#halo)" /><circle r={96} fill="#FFE07A" stroke="#E0A03A" strokeWidth={6} /></g>
      <g transform={`translate(540 ${1600 - Math.abs(Math.sin(t * 5)) * 20 * cl((t - w('bloom')) * 2)})`}><circle cy={-460} r={480} fill="url(#luz)" opacity={0.7 * k} /><Eu t={t} id="h2" s={1.12} murcha={0.3 * (1 - k)} flor={lerp(0.05, 1, k)} cara={{ abre: boca(b, t), olha: [0.5, -0.8] }} /></g>
      <Neve t={t} o={1 - k} />{k > 0.5 && <Po t={t} />}
      <Etiqueta x={540} y={1690} k={mo(t, w('bloom'))} tam={50} cor="#1F6B45">Mild days, new flowers</Etiqueta><Carimbo x={290} y={720} k={mo(t, w('January') - 0.1)}>I'm back!</Carimbo>
    </Cam>
  );
};
/* 4. o prato com água sai de baixo do vaso */
const SemPrato: Cena = ({ b, t, w }) => {
  const s = w('away') - 0.25, k = pr(t, s, 0.9), salto = Math.sin(cl((t - s + 0.2) / 0.9) * Math.PI) * 130;
  return (
    <Cam de={[540, 1500, 1.5]} a={[540, 1060, 1]} k={pr(t, s - 0.2, 1.3)} t={t}>
      <Lugar lugar="varanda" t={t} /><Frio o={0.25} />
      <g transform={`translate(${lerp(540, 1500, k)} 1620)`}><Prato agua={1} />{[0, 1, 2].map((i) => <path key={i} d="M0 -26 C12 -8 18 2 18 11 A18 18 0 0 1 -18 11 C-18 2 -12 -8 0 -26 Z" transform={`translate(${-180 - i * 70} ${-20 - Math.sin(cl(k * 1.4 - i * 0.1) * Math.PI) * 90})`} fill="url(#agua)" stroke="#2C86A8" strokeWidth={3} opacity={k > 0.05 && k < 0.95 ? 1 : 0} />)}</g>
      <g transform={`translate(540 ${lerp(1612, 1625, k) - salto})`}><Eu t={t} id="h4" s={1.1} murcha={0.25 * (1 - k)} flor={0.95} cara={{ abre: boca(b, t), olha: [0.3 + 0.5 * k * (1 - k) * 4, k > 0.9 ? -0.2 : 0.9], humor: k > 0.8 ? 'feliz' : 'preocupada' }} /></g>
      <Etiqueta x={540} y={1700} k={mo(t, s + 0.3)} tam={50}>No saucer in winter</Etiqueta><Carimbo x={290} y={690} k={mo(t, w('water') + 0.1)}>Dry feet!</Carimbo>
    </Cam>
  );
};
/* 5. a mão apanha as flores murchas; nascem novas */
const Apanha: Cena = ({ b, t, w }) => {
  const f = w('pick') - 0.1, n = w('new') - 0.5, p = pr(t, f, 0.6), q = pr(t, f + 0.75, 0.9), novas = t > n;
  const mx = lerp(1150, 672, p) + q * 620, my = lerp(820, 1000, p) - q * 420;
  return (
    <Cam de={[620, 1060, 1.35]} a={[540, 1050, 1]} k={pr(t, n - 0.7, 1.2)} t={t}>
      <Lugar lugar="varanda" t={t} /><Raios t={t} k={0.8} />
      <g transform="translate(540 1600)"><Eu t={t} id="h5" s={1.12} velhas={novas ? 0 : 1} tira={novas ? 0 : pr(t, f + 0.75, 0.9)} nova={novas ? mo(t, n, 0.8) : 1} cara={{ abre: boca(b, t), olha: novas ? [0, 0] : [0.8, -0.9], humor: novas ? 'pisca' : 'feliz' }} /></g>
      <g transform={`translate(${mx} ${my})`}>{q > 0 && <g transform="translate(-20 20) rotate(40)"><FlorAmor cor={0} seca={1} /></g>}<MaoPinca /></g>
      {novas && Array.from({ length: 10 }, (_, i) => { const a = i * 0.63, e = cl((t - n) / 1.4); return <circle key={i} cx={540 + Math.cos(a) * (260 + 260 * e)} cy={960 + Math.sin(a) * (200 + 220 * e)} r={14 * (1 - e)} fill="#FFE07A" />; })}
      <Etiqueta x={540} y={1690} k={mo(t, w('faded'))} tam={50} cor="#1F6B45">Pick faded flowers</Etiqueta><Po t={t} />
    </Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, Espera, Volta, null, SemPrato, Apanha, null, null];
export default cenas;
