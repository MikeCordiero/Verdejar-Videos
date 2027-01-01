// Artigo «grow lights for houseplants», o vídeo em que a jiboia fala.
import React from 'react';
import { Etiqueta, Po, Raios, cl, lerp, mo, pr } from '../arte';
import { Lugar, VASOS } from '../artigo';
import { Cam, Fundo, type Cena } from '../palco';
import { Cara, Vaso, boca } from '../plantas';
import { Abajur, Arco, Coracao, Feixe, Graos, Jiboia, Led, Noite, QuartoNoite, Zzz } from './artigo-grow-lights-for-houseplants';
export { planta } from './artigo-grow-lights-for-houseplants';

/* a personagem: a jiboia no vaso lilás com cara; base em 0,0 */
const Eu: React.FC<{ id: string; s?: number; cara: React.ReactNode } & React.ComponentProps<typeof Jiboia>> = ({ id, s = 1, cara, ...p }) => (
  <g transform={`scale(${s}) rotate(${Math.sin(p.t * 2.2) * 1.2})`}><g transform="translate(0 -298)"><Jiboia {...p} /></g><Vaso w={410} h={312} cor={VASOS.lilas} liso id={`v${id}`} /><g transform="translate(0 -140) scale(.94)">{cara}</g></g>
);
const Carimbo: React.FC<{ x: number; y: number; k: number; children: string }> = ({ x, y, k, children }) => <g transform={`rotate(-7 ${x} ${y})`}><Etiqueta x={x} y={y} k={k} tam={56} cor="#D63A3A">{children}</Etiqueta></g>;

/* 0. o candeeiro fofo brilha; ela, rala e pálida, olha para ele aflita (é a capa: a cara não pisca) */
const Hook: Cena = ({ b, t, w }) => {
  const f = pr(t, 0.2, 1.3);
  return (
    <Cam de={[820, 1120, 1.6]} a={[540, 1080, 1]} k={pr(t, w('lamp') - 0.1, 1.2)} t={t}><Lugar lugar="quarto" t={t} /><Noite o={0.45} /><g transform="translate(880 1560) scale(1.1)"><Abajur t={t} /></g><circle cx={400} cy={1400} r={430} fill="url(#luz)" opacity={0.45} />
      <g transform={`translate(${400 + Math.sin(t * 36) * 5 * cl(1 - Math.abs(t - w('starving') - 0.2) * 2)} 1640)`}><Eu id="k0" t={t} s={1.2} estica={lerp(0.5, 0.95, f)} murcha={f * 0.45} inclina={0.2} cara={<Cara t={0.3} abre={boca(b, t)} humor="preocupada" olha={t < w('starving') - 0.2 ? [1, -0.5] : [0, 0]} />} /></g></Cam>
  );
};
/* 1. de talheres na mão, e no prato só uma migalha de luz */
const Prato: Cena = ({ b, t, w }) => {
  const p = mo(t, w('cozy') - 0.4, 0.6);
  return (
    <Cam de={[540, 1420, 1.4]} a={[540, 1070, 1]} k={pr(t, w('easy') - 0.3, 1.5)} t={t}><Lugar lugar="quarto" t={t} /><Noite o={0.25} /><g transform="translate(900 1340) scale(.82)"><Abajur t={t} /></g><circle cx={480} cy={1200} r={600} fill="url(#luz)" opacity={0.5} />
      <g transform="translate(500 1500)"><Eu id="k1" t={t} s={1.08} estica={0.5} murcha={0.15} cara={<Cara t={t} abre={boca(b, t)} humor={t > w('feed') - 0.3 ? 'preocupada' : 'feliz'} olha={t > w('cozy') - 0.2 ? [0.1, 1] : [0, 0]} />} /></g>
      <g transform={`translate(500 ${lerp(1950, 1570, p)})`} strokeLinejoin="round" strokeLinecap="round"><ellipse cy={22} rx={250} ry={40} fill="#1B0A1E" opacity={0.3} /><ellipse rx={236} ry={58} fill="#FFFDF4" stroke="#8A7CA8" strokeWidth={7} /><ellipse cy={-4} rx={160} ry={34} fill="#EAE2F4" stroke="#C3B6DA" strokeWidth={4} /><circle cy={-24} r={70} fill="url(#halo)" opacity={0.7 + 0.3 * Math.sin(t * 6)} /><circle cy={-22} r={15} fill="#FFE27A" stroke="#fff" strokeWidth={5} />
        <g stroke="#6F6A86" strokeWidth={6} fill="#DCD9EA"><path d="M-318 70 V-50 M-340 -130 V-80 Q-340 -50 -318 -50 Q-296 -50 -296 -80 V-130 M-318 -130 V-70" fill="none" strokeWidth={15} /><path d="M306 70 V-130 Q348 -90 336 -10 H322 V70 Z" /></g></g>
      <Etiqueta x={540} y={1700} k={mo(t, w('light') - 0.1)} tam={56} cor="#3B1547">Cozy isn't enough</Etiqueta></Cam>
  );
};
/* 2. um braço comprido e fininho estica-se até à luz, longe */
const Estica: Cena = ({ b, t, w }) => {
  const k = pr(t, b.t0 + 0.3, 2.6), P = (u: number) => { const v = 1 - u, c = [[250, 1230], [420, 820], [640, 1060], [800, 700]]; return [0, 1].map((i) => v * v * v * c[0][i] + 3 * v * v * u * c[1][i] + 3 * v * u * u * c[2][i] + u * u * u * c[3][i]); }, [px, py] = P(Math.max(0.05, k));
  const d = Array.from({ length: 31 }, (_, i) => { const [x, y] = P(k * i / 30); return `${i ? 'L' : 'M'}${x} ${y}`; }).join(' ');
  return (
    <Cam de={[300, 1260, 1.5]} a={[540, 1060, 1]} k={pr(t, w('long') - 0.1, 1.8)} t={t}><Fundo id="es" c={['#A98AC9', '#6B4F9E', '#2C1B52']} /><rect x={-400} y={1400} width={1900} height={1100} fill="url(#madeira)" /><path d="M-400 1400 H1500" stroke="#5E3418" strokeWidth={8} />
      <g transform="translate(-165 0)"><circle cx={960} cy={650} r={430} fill="url(#halo)" /><rect x={850} y={500} width={330} height={430} rx={14} fill="#CFEFFF" stroke="#FFF6E2" strokeWidth={22} /><circle cx={975} cy={620} r={58} fill="#FFD04D" /><path d="M1015 500 V930 M850 715 H1180" stroke="#FFF6E2" strokeWidth={14} /><path d="M850 500 L120 1100 L120 1500 L850 930 Z" fill="#FFF3C0" opacity={0.12} /></g>
      <g transform="translate(290 1610)"><Eu id="k2" t={t} s={1.12} estica={0.95} murcha={0.35} inclina={0.3} cara={<Cara t={t} abre={boca(b, t)} humor="preocupada" olha={t > w('reaching') - 0.3 ? [1, -0.9] : [0.4, -0.8]} />} /></g>
      <path d={d} fill="none" stroke="#2A5A38" strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke="#DDE3A0" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      {[0.28, 0.52, 0.76].map((u, i) => { const [x, y] = P(u); return <g key={u} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 130 : -20) + Math.sin(t * 2 + i) * 5}) scale(${0.52 * mo(k, u, 0.12)})`}><Coracao c={['#F6F8CC', '#D6DD8A', '#87964B', '#FBFBE2']} mancha="#FFFDE8" /></g>; })}
      <g transform={`translate(${px} ${py}) rotate(${48 + Math.sin(t * 9) * 9 * k}) scale(.62)`}><Coracao c={['#F6F8CC', '#D6DD8A', '#87964B', '#FBFBE2']} mancha="#FFFDE8" /></g>
      <Etiqueta x={540} y={1700} k={mo(t, w('reaching') - 0.1)} tam={56} cor="#A8541B">Stretching for light</Etiqueta></Cam>
  );
};
/* 3. desce a LED e ela ganha cor */
const Cor: Cena = ({ b, t, w }) => {
  const d = mo(t, b.t0, 0.8), on = pr(t, w('white') - 0.1, 0.25), y = lerp(200, 775, d);
  return (
    <Cam de={[540, 1380, 1.35]} a={[540, 1070, 1]} k={pr(t, b.t0 + 0.2, 1.4)} t={t}><Lugar lugar="escritorio" t={t} /><Noite o={0.6 * (1 - on)} /><g transform={`translate(540 ${y})`}><Feixe id="k3" w={600} L={860} k={on} /></g>
      <g transform="translate(540 1620)"><Eu id="k3" t={t} s={0.94} estica={lerp(0.9, 0, pr(t, w('white'), 2.6))} murcha={lerp(0.4, 0, on)} cara={<Cara t={t} abre={boca(b, t)} humor={t > w('colors') - 0.2 ? 'pisca' : 'feliz'} olha={on < 0.5 || t < w('keep') - 0.3 ? [0, -1] : [0, 0]} />} /></g><g transform={`translate(540 ${y})`}><Led w={600} on={on} /></g><Arco x={540} y={625} k={(t - w('full') + 0.1) * 1.1} /><Po t={t} />
      <Etiqueta x={540} y={1700} k={mo(t, w('full') + 0.3)} tam={56}>White, full spectrum</Etiqueta></Cam>
  );
};
/* 4. a LED lá em cima, no teto; a luz morre pelo caminho */
const Teto: Cena = ({ b, t, w }) => (
  <Cam de={[540, 700, 1.5]} a={[540, 1070, 1]} k={pr(t, w('because') - 0.5, 1.3)} t={t}><Lugar lugar="sala" t={t} /><Noite o={0.55} /><g transform="translate(540 560)"><Feixe id="k4" w={220} L={380} k={0.8} /></g><Graos x={540} y={580} y1={1130} t={t} n={24} morre={1.45} larga={260} /><g transform="translate(540 560)"><Led w={220} /></g><circle cx={540} cy={1440} r={380} fill="url(#luz)" opacity={0.4} />
    <g transform="translate(540 1640)"><Eu id="k4" t={t} s={1.02} estica={0.9} murcha={0.4} cara={<Cara t={t} abre={boca(b, t)} humor="preocupada" olha={[0, t > w('reaches') - 0.2 ? 0 : -1]} />} /></g>
    <Carimbo x={830} y={720} k={mo(t, w('long') - 0.1, 0.35)}>So far!</Carimbo><Etiqueta x={540} y={1710} k={mo(t, w('fades') - 0.1)} tam={56} cor="#3B1547">Too far away</Etiqueta></Cam>
);
/* 5. palco: a LED vira holofote, caem-lhe uns óculos de sol */
const Estrela: Cena = ({ b, t, w }) => {
  const d = pr(t, b.t0 + 0.1, 1), y = lerp(430, 735, d), o = mo(t, w('star') - 0.35, 0.45), brilho = cl((t - w('star') + 0.1) * 4);
  return (
    <Cam de={[540, 820, 1.25]} a={[540, 1070, 1]} k={pr(t, b.t0 + 0.3, 1.6)} t={t}><Fundo id="pa" c={['#8C2F6B', '#5A1A55', '#240A30']} />{[-1, 1].map((s) => <g key={s} transform={`translate(540 0) scale(${s} 1)`}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${330 + i * 90} -400 Q${300 + i * 90 + Math.sin(t + i) * 8} 700 ${340 + i * 90} 1480 H${460 + i * 90} V-400 Z`} fill={i % 2 ? '#C22F45' : '#9E1F38'} stroke="#5E0F24" strokeWidth={5} />)}</g>)}
      <rect x={-400} y={1440} width={1900} height={1000} fill="url(#madeira)" /><path d="M-400 1440 H1500" stroke="#5E3418" strokeWidth={9} /><ellipse cx={540} cy={1630} rx={430} ry={80} fill="#FFF3C0" opacity={0.55 * d} /><g transform={`translate(540 ${y})`}><Feixe id="k5" w={520} L={960} k={1} /></g><Raios t={t} k={brilho} />
      <g transform={`translate(540 ${1630 - Math.abs(Math.sin(brilho * 3.14)) * 40})`}><Eu id="k5" t={t} s={0.92} estica={lerp(0.5, 0, d)} cara={<g><Cara t={t} abre={boca(b, t)} olha={[0, -0.9]} />{o > 0 && <g transform={`translate(0 ${lerp(-420, -10, o)})`} strokeLinejoin="round"><path d="M-124 -42 H-8 Q-6 46 -62 46 Q-120 46 -124 -42 Z M8 -42 H124 Q120 46 62 46 Q6 46 8 -42 Z M-10 -32 H10" fill="#1B1030" stroke="#FFC94D" strokeWidth={9} /><path d="M-100 -24 L-70 20 M32 -24 L62 20" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.75} /></g>}</g>} /></g><g transform={`translate(540 ${y})`}><Led w={520} /></g>
      <g opacity={cl((t - w('feet') + 0.4) * 4)} stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M905 ${y + 10} V1000 M875 ${y + 42} L905 ${y + 6} L935 ${y + 42} M875 968 L905 1004 L935 968`} /></g>
      {[[150, 800], [230, 1060], [880, 1180], [130, 1290], [800, 640]].map(([a, c], i) => <path key={i} d="M0 -30 L8 -9 L30 -7 L13 8 L19 30 L0 18 L-19 30 L-13 8 L-30 -7 L-8 -9 Z" fill="#FFD04D" stroke="#fff" strokeWidth={4} transform={`translate(${a} ${c}) rotate(${Math.sin(t * 3 + i) * 20}) scale(${(1.2 + 0.4 * Math.sin(t * 5 + i)) * brilho})`} />)}
      <Carimbo x={250} y={660} k={mo(t, w('star') + 0.1, 0.35)}>Spotlight!</Carimbo><Etiqueta x={540} y={1710} k={mo(t, w('feet') - 0.1)} tam={56} cor="#1F6B45">1–2 feet above me</Etiqueta></Cam>
  );
};
/* 6. apaga-se a luz; máscara de dormir */
const Dorme: Cena = ({ b, t, w }) => {
  const off = pr(t, w('off') - 0.05, 0.18), m = mo(t, w('need') - 0.2, 0.5);
  return (
    <Cam de={[540, 900, 1.3]} a={[540, 1070, 1]} k={pr(t, w('off'), 1.7)} t={t}><QuartoNoite t={t} /><g transform="translate(440 750)"><Feixe id="k6" w={420} L={860} k={1 - off} /></g><circle cx={440} cy={1460} r={430} fill="url(#luz)" opacity={0.4} />
      <g transform="translate(440 1620)"><Eu id="k6" t={t * 0.7} s={0.94} murcha={0.12 * off} cara={<g><Cara t={t} abre={boca(b, t)} olha={[0.3, off > 0.5 ? 0 : -1]} />{m > 0 && <g transform={`translate(0 ${lerp(-150, -14, m)}) scale(${cl(m, 0, 1.05)})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 -24 Q0 -70 190 -24" fill="none" stroke="#7E1F4D" strokeWidth={18} /><path d="M-132 -44 Q0 -78 132 -44 Q146 40 76 50 Q24 54 0 22 Q-24 54 -76 50 Q-146 40 -132 -44 Z" fill="#F58FAE" stroke="#7E1F4D" strokeWidth={7} /><path d="M-96 2 Q-64 30 -32 2 M32 2 Q64 30 96 2" fill="none" stroke="#7E1F4D" strokeWidth={10} /></g>}</g>} /></g><g transform="translate(440 750)"><Led w={420} on={1 - off} /></g>
      <Zzz x={730} y={1160} t={t} o={pr(t, w('beauty'), 0.4)} /><Etiqueta x={540} y={1710} k={mo(t, w('night') - 0.1)} tam={56} cor="#4A3B86">Dark at night</Etiqueta></Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, Prato, Estica, Cor, Teto, Estrela, Dorme, null, null];
export default cenas;
