// Artigo «why do monstera leaves have holes», o vídeo em que a planta fala.
import React from 'react';
import { Etiqueta, Po, Raios, cl, lerp, mo, pr } from '../arte';
import { Lugar, VASOS } from '../artigo';
import { Cam, Fundo, Mesa, type Cena } from '../palco';
import { Cara, Vaso, boca } from '../plantas';
import { Celulas, Estalo, FolhaM, Floresta, Furada, Lupa, Monstera, Rolo, Trepa } from './artigo-why-do-monstera-leaves-have-holes';
export { planta } from './artigo-why-do-monstera-leaves-have-holes';

/* a personagem: a monstera no vaso azul com cara; base em 0,0 */
const Eu: React.FC<{ t: number; id: string; s?: number; f?: number; cara: React.ReactNode; children?: React.ReactNode; semPlanta?: boolean }> = ({ t, id, s = 1, f = 1, cara, children, semPlanta }) => (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 2.2) * 1.2})`}><g transform="translate(0 -292)">{!semPlanta && <Monstera t={t} f={f} id={id} />}{children}</g><Vaso w={400} h={306} cor={VASOS.azul} liso id={`v${id}`} /><g transform="translate(0 -138) scale(.92)">{cara}</g></g>
);
const Carimbo: React.FC<{ x: number; y: number; k: number; children: string }> = ({ x, y, k, children }) => <g transform={`rotate(-7 ${x} ${y})`}><Etiqueta x={x} y={y} k={k} tam={52} cor="#D63A3A">{children}</Etiqueta></g>;
/* 0. pop, pop, pop: os buracos abrem-se sozinhos e ela confessa */
const Hook: Cena = ({ b, t, w }) => {
  const e = w('holes') - 0.35, m = t > w('myself') - 0.1;
  return (
    <Cam de={[540, 1330, 1.6]} a={[540, 1050, 1]} k={pr(t, 0.25, 1.1)} t={t}><Mesa modo="sol" t={t} cor={['#F08E9E', '#E2707F', '#8E2F4C']} parede="#F2B84B" /><Raios t={t} />
      <g transform={`translate(${540 + Math.sin(t * 40) * 6 * cl(1 - Math.abs(t - e - 0.4) * 2)} 1590)`}><Eu t={t} id="k0" s={1.14} f={pr(t, e, 0.8)} cara={<Cara t={t} abre={boca(b, t)} humor={m ? 'pisca' : 'preocupada'} olha={[0, m ? 0 : -0.9]} />} /></g>
      {[[300, 960], [540, 790], [790, 950], [420, 1080], [680, 1070], [560, 960]].map(([x, y], i) => <Estalo key={i} x={x} y={y} s={1.6} k={cl((t - e - i * 0.12) / 0.5)} />)}<Po t={t} />
    </Cam>
  );
};
/* 1. no palco, com orgulho */
const Palco: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1250, 1.35]} a={[540, 1060, 1]} k={pr(t, b.t0, 1.8)} t={t}><Fundo id="pal" c={['#C9477F', '#7E2262', '#2B0B36']} />
    {[-1, 1].map((d) => <path key={d} d={`M${540 + d * 480} 300 L${540 - d * 60 + Math.sin(t * 1.4 + d) * 60} 1640 H${540 + d * 260 + Math.sin(t * 1.4 + d) * 60} Z`} fill="#FFE79A" opacity={0.25} />)}
    <path d="M-400 1560 H1480 V2400 H-400 Z" fill="#4A1540" /><ellipse cx={540} cy={1590} rx={400} ry={66} fill="#FFE79A" opacity={0.55} />
    {[-1, 1].map((d) => <g key={d}>{[0, 1, 2].map((i) => <path key={i} d={`M${540 + d * (560 - i * 62)} -300 Q${540 + d * (520 - i * 62 + Math.sin(t + i) * 8)} 700 ${540 + d * (560 - i * 62)} 1600 h${d * 90} V-300 Z`} fill={['#A3213F', '#C73450', '#8A1833'][i]} stroke="#4E0A20" strokeWidth={5} />)}</g>)}
    <g transform={`translate(540 ${1600 - Math.abs(Math.sin(t * 3.2)) * 18})`}><Eu t={t} id="k1" s={1.02} cara={<Cara t={t} abre={boca(b, t)} humor={t > w('just') ? 'pisca' : 'feliz'} />} /></g>
    {Array.from({ length: 9 }, (_, i) => <path key={i} d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6 Z" fill="#FFF3B0" transform={`translate(${260 + (i * 137) % 580} ${700 + (i * 211) % 640}) scale(${1.8 * Math.abs(Math.sin(t * 2.2 + i))})`} />)}
    <Etiqueta x={540} y={1690} k={mo(t, w('damage') - 0.1)} tam={56} cor="#1F6B45">Not damage</Etiqueta></Cam>
);
/* 2. a folha enrolada em cima dela; a lupa mostra o que se passa lá dentro */
const Dentro: Cena = ({ b, t, w }) => {
  const l = mo(t, w('let') - 0.3, 0.6);
  return (
    <Cam de={[400, 1000, 1.4]} a={[540, 1050, 1]} k={pr(t, w('rolled') - 0.2, 1.4)} t={t}><Lugar lugar="cozinha" t={t} /><circle cx={400} cy={960} r={560} fill="url(#luz)" opacity={0.6} />
      <g transform="translate(400 1590)"><Eu t={t} id="k2" semPlanta cara={<Cara t={t} abre={boca(b, t)} olha={[0.5, -0.9]} />}><g transform={`translate(0 6) rotate(${Math.sin(t * 1.5) * 2})`}><path d="M0 0 V-190" stroke="#1B5439" strokeWidth={26} strokeLinecap="round" /><path d="M0 0 V-190" stroke="#8CC777" strokeWidth={16} strokeLinecap="round" /></g>
        <Furada id="kf" f={1} />{[[-62, 1], [60, 1.05]].map(([a, s], i) => <g key={i} transform={`rotate(${a + Math.sin(t + i) * 2})`}><path d="M0 0 V-120" stroke="#1B5439" strokeWidth={15} /><g transform={`translate(0 -114) rotate(${a * 0.4}) scale(${s})`}><FolhaM id="kf" /></g></g>)}
        <g transform={`translate(0 -180) rotate(${Math.sin(t * 1.5) * 3}) scale(2.3)`}><Rolo>{[[-4, -70], [2, -104], [-3, -138]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={4.2} ry={5.6} fill="#8A5226" opacity={l} />)}</Rolo></g></Eu></g>
      <path d="M410 880 L700 720 M410 910 L720 1040" stroke="#3B1547" strokeWidth={6} strokeDasharray="16 14" opacity={l} />
      <g transform={`translate(${lerp(1250, 790, l)} 860) scale(${0.98 * l})`}><Lupa id="lk"><Celulas t={t} k={pr(t, w('die') - 0.4, 1)} /></Lupa></g>
      <Etiqueta x={540} y={1690} k={mo(t, w('rolled') + 0.8)} tam={54}>Still rolled up</Etiqueta></Cam>
  );
};
/* 3. ta-da! */
const Tada: Cena = ({ b, t, w }) => {
  const e = w('ta-da') - 0.15, p = mo(t, e, 0.7), v = t > e;
  return (
    <Cam de={[540, 1200, 1.3]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.2, 1.6)} t={t}><Mesa modo="sol" t={t} cor={['#FFE08A', '#F5C657', '#A8700A']} parede="#D9708F" /><Raios t={t} k={0.6 + 0.6 * cl(p)} /><circle cx={540} cy={960} r={680 * cl(p)} fill="url(#halo)" opacity={0.8} />
      <Furada id="kt" f={1} /><g transform="translate(540 1590)"><Eu t={t} id="k3" semPlanta cara={<Cara t={t} abre={boca(b, t)} olha={[0, v ? 0 : -0.9]} humor={v && t < e + 1 ? 'pisca' : 'feliz'} />}><path d="M0 6 V-100" stroke="#1B5439" strokeWidth={30} strokeLinecap="round" /><path d="M0 6 V-100" stroke="#8CC777" strokeWidth={19} strokeLinecap="round" />
        {[[-76, 0.95], [76, 0.95]].map(([a, s], i) => <g key={i} transform={`rotate(${a + Math.sin(t + i) * 2})`}><path d="M0 0 V-130" stroke="#1B5439" strokeWidth={15} /><g transform={`translate(0 -124) rotate(${a * 0.25}) scale(${s})`}><FolhaM id="kt" /></g></g>)}
        <g transform={`translate(0 -90) rotate(${Math.sin(t * 1.5) * 2})`}>{!v ? <g transform={`scale(${2 + 0.1 * Math.sin(t * 12)} 2.3)`}><Rolo /></g> : <g transform={`scale(${lerp(0.4, 2.55, p)} ${lerp(2.2, 2.55, p)})`}><FolhaM id="kt" c={['#D2EE94', '#7FBF52', '#336B30', '#F0FAC6']} /></g>}</g></Eu></g>
      {v && Array.from({ length: 36 }, (_, i) => { const a = i * 2.4, q = t - e, d = 160 + (i % 6) * 70; return <rect key={i} x={-11} y={-17} width={22} height={34} rx={5} fill={['#FFC94D', '#E2578F', '#4FB3BF', '#7BC46A', '#fff'][i % 5]} transform={`translate(${540 + Math.cos(a) * d * cl(q * 2.2) * 1.2} ${940 + Math.sin(a) * d * cl(q * 2.2) + q * q * 190}) rotate(${q * 260 + i * 40})`} />; })}
      <Carimbo x={800} y={610} k={mo(t, e + 0.1, 0.35)}>Ta-da!</Carimbo><Etiqueta x={540} y={1690} k={mo(t, w('holes'))} tam={54} cor="#1F6B45">Born with holes</Etiqueta></Cam>
  );
};
/* 4. na floresta, com o sol a passar por ela */
const Sol: Cena = ({ b, t, w }) => {
  const n = t > w('nobody') - 0.2;
  return (
    <Cam de={[540, 760, 1.35]} a={[540, 1060, 1]} k={pr(t, w('catch') - 0.7, 1.6)} t={t}><Floresta t={t} /><circle cx={540} cy={1000} r={560} fill="url(#luz)" opacity={0.35 + 0.2 * Math.sin(t * 1.7)} />
      <g transform="translate(540 1600)"><Eu t={t} id="k4" s={1.04} cara={<Cara t={t} abre={boca(b, t)} humor={n ? 'preocupada' : 'feliz'} olha={[n ? 0.7 * Math.sin(t * 3) : 0, n ? -0.3 : -0.9]} />} /></g>
      {[[330, 960, 0], [640, 860, 1.6], [780, 1080, 3.1]].map(([x, y, f], i) => <ellipse key={i} cx={x} cy={y} rx={190} ry={150} fill="url(#luz)" opacity={0.95 * cl(Math.sin(t * 1.9 + f) * 1.6)} />)}
      {[[180, 800, -14], [900, 760, 14]].map(([x, y, g], i) => <text key={i} transform={`translate(${x} ${y}) rotate(${g + Math.sin(t * 3 + i) * 6}) scale(${mo(t, w('nobody') + i * 0.2)})`} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={230} fill="#FFC94D" stroke="#0A2A2B" strokeWidth={24} paintOrder="stroke">?</text>)}
      <Etiqueta x={540} y={1690} k={mo(t, w('nobody'))} tam={54} cor="#5A3A96">Still a mystery</Etiqueta><Po t={t} /></Cam>
  );
};
/* 5. a folha velha e inteira, já com teia de aranha de tanto esperar */
const Velha: Cena = ({ b, t, w }) => (
  <Cam de={[610, 960, 1.35]} a={[540, 1050, 1]} k={pr(t, w('get') - 0.2, 1.4)} t={t}><Lugar lugar="sala" t={t} /><Furada id="kv" f={0} />
    <g transform="translate(430 1590)"><Eu t={t} id="k5" cara={<Cara t={t} abre={boca(b, t)} humor="preocupada" olha={[0.9, -0.7]} />}><path d="M20 0 Q190 -60 262 -150" fill="none" stroke="#1B5439" strokeWidth={20} strokeLinecap="round" /><path d="M20 0 Q190 -60 262 -150" fill="none" stroke="#8CC777" strokeWidth={11} strokeLinecap="round" />
      <g transform={`translate(262 -150) rotate(${12 + Math.sin(t * 1.4) * 2}) scale(2.15)`}><FolhaM id="kv" c={['#83C672', '#37804E', '#154636', '#C0E49E']} />
        <g fill="none" stroke="#fff" strokeWidth={2} opacity={0.9 * pr(t, b.t0 + 0.3, 1)}><path d="M88 -92 L20 -178 M88 -92 L34 -120 M88 -92 L52 -150 M88 -92 L30 -80 M88 -92 L60 -42" /><path d="M66 -120 Q62 -112 66 -104 Q62 -96 66 -88 Q70 -80 76 -74 M50 -140 Q44 -128 52 -112 Q46 -100 52 -86 Q56 -72 68 -58 M34 -160 Q32 -140 42 -116 Q34 -98 40 -82 Q46 -62 62 -46" /></g></g></Eu></g>
    <g transform={`translate(${930 + Math.sin(t) * 6} ${lerp(560, 760, pr(t, w('get'), 1.6))})`}><path d="M0 -900 V0" stroke="#fff" strokeWidth={4} opacity={0.8} /><path d="M-24 0 q-26 -22 -40 6 M-24 10 q-28 -4 -36 26 M24 0 q26 -22 40 6 M24 10 q28 -4 36 26" stroke="#2B1322" strokeWidth={6} fill="none" strokeLinecap="round" /><circle cy={6} r={32} fill="#5A3A6B" stroke="#2B1322" strokeWidth={5} />{[-11, 11].map((x) => <g key={x}><circle cx={x} cy={2} r={10} fill="#fff" /><circle cx={x - 3} cy={4} r={5} fill="#1B0A16" /></g>)}</g>
    <Etiqueta x={540} y={1690} k={mo(t, w('please') - 0.1)} tam={54} cor="#A8541B">Whole stays whole</Etiqueta></Cam>
);
/* 6. a trepar, junto à janela; a folha nova abre-se */
const Sobe: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1350, 1.4]} a={[540, 1050, 1]} k={pr(t, w('pole') - 0.7, 1.5)} t={t}><Mesa modo="sol" t={t} cor={['#8FD0C8', '#5FB0A8', '#23675F']} parede="#E39A6B" /><Raios t={t} k={1.2} />
    <g transform="translate(540 1590)"><Eu t={t} id="k6" semPlanta cara={<Cara t={t} abre={boca(b, t)} olha={[0, t > w('watch') - 0.2 ? -0.9 : 0]} />}><g transform="scale(.76)"><Trepa t={t} k={pr(t, w('watch') - 0.2, 1.3)} id="kp" /></g></Eu></g>
    <Carimbo x={300} y={600} k={mo(t, w('next') - 0.1, 0.35)}>Here it comes!</Carimbo><Etiqueta x={540} y={1690} k={mo(t, w('next'))} tam={54} cor="#1F6B45">Watch the next leaf</Etiqueta><Po t={t} /></Cam>
);
const cenas: (Cena | null)[] = [Hook, Palco, Dentro, Tada, Sol, Velha, Sobe, null, null];
export default cenas;
