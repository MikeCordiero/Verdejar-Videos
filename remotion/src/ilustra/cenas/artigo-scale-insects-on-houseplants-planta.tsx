// Artigo «scale insects on houseplants», o vídeo em que a planta fala.
import React from 'react';
import { Etiqueta, Po, Raios, cl, lerp, mo, pr } from '../arte';
import { Dedo, Lugar, VASOS } from '../artigo';
import { AMEIXA, Cam, Fundo, Mesa, type Cena } from '../palco';
import { Cara, Vaso, boca } from '../plantas';
import { Bolha, Borrifador, Cotonete, Figueira, Lapa, Lira, MaoSegura, NoVaso } from './artigo-scale-insects-on-houseplants';
export { planta } from './artigo-scale-insects-on-houseplants';

/* a personagem: a figueira-lira no vaso creme com cara; base em 0,0; os filhos têm a raiz em 0,0 */
const Eu: React.FC<{ id: string; s?: number; cara: React.ReactNode; children?: React.ReactNode } & React.ComponentProps<typeof Figueira>> = ({ id, s = 1, cara, children, ...p }) => (
  <g transform={`scale(${s}) rotate(${Math.sin(p.t * 2.2) * 1.2})`}><g transform="translate(0 -292)"><Figueira {...p} />{children}</g><Vaso w={400} h={306} cor={VASOS.creme} liso id={`v${id}`} /><g transform="translate(0 -138) scale(.92)">{cara}</g></g>
);
const Carimbo: React.FC<{ x: number; y: number; k: number; children: string }> = ({ x, y, k, children }) => <g transform={`rotate(-7 ${x} ${y})`}><Etiqueta x={x} y={y} k={k} tam={54} cor="#D63A3A">{children}</Etiqueta></g>;
const Brilho: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <path d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6 Z" fill="#fff" transform={`translate(${x} ${y}) scale(${k})`} />;
const LUGARES: [number, number, number, number][] = [[-176, -196, 1.05, -12], [150, -250, 1.15, 10], [-70, -404, 0.95, -6], [16, -96, 1.05, 4], [196, -96, 0.9, 16]];
/* 0. cinco bichos a beber por palhinhas; ela, em apuros, olha para cima (a cara não pisca: este quadro é a capa) */
const Hook: Cena = ({ b, t, w }) => {
  const e = w('drinking') - 0.3, m = t > w('think') - 0.1;
  return (
    <Cam de={[600, 1000, 1.7]} a={[540, 1060, 1]} k={pr(t, 0.45, 1.2)} t={t}><Fundo id="k0f" c={['#FFB59A', '#DB4F62', '#5E1440']} /><Raios t={t} /><path d="M-400 1520 H1480 V2400 H-400 Z" fill="#4A1138" /><circle cx={540} cy={1050} r={600} fill="url(#halo)" opacity={0.75} />
      <g transform={`translate(${540 + Math.sin(t * 36) * 4 * cl(1 - Math.abs(t - e - 0.6))} 1650)`}><Eu id="k0" t={t} s={1.25} murcha={lerp(0, 0.3, pr(t, e, 1.6))} cara={<Cara t={0.3} abre={boca(b, t)} humor="preocupada" olha={m ? [0, 0] : [0.4, -0.9]} />}>
        {LUGARES.map(([x, y, s, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + 0.07 * Math.sin(t * 7 + i))})`}><path d="M46 10 Q74 -6 70 44" stroke="#7E1F4D" strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M46 10 Q74 -6 70 44" stroke="#FFD0E0" strokeWidth={8} fill="none" strokeLinecap="round" />{[0, 1].map((q) => { const p = (t * 1.4 + q / 2 + i * 0.2) % 1; return <circle key={q} cx={lerp(70, 48, p)} cy={lerp(44, 8, p) - Math.sin(p * 3) * 6} r={5} fill="#F5C02E" />; })}<Lapa t={t} i={i} acorda={mo(t, 0.15 + i * 0.06, 0.3)} patas={1} olha={0.7} /></g>)}</Eu></g></Cam>
  );
};
/* 1. ela aponta-os: não são dela. os bichos fingem que dormem quando ela olha */
const Apresenta: Cena = ({ b, t, w }) => {
  const e = w('those') - 0.2, f = w("aren't") - 0.2;
  return (
    <Cam de={[540, 1420, 1.45]} a={[540, 1060, 1]} k={pr(t, w('those') - 0.7, 1.4)} t={t}><Lugar lugar="sala" t={t} /><circle cx={540} cy={1040} r={600} fill="url(#luz)" opacity={0.55} />
      <g transform="translate(540 1600)"><Eu id="k1" t={t} s={1.1} cara={<Cara t={t} abre={boca(b, t)} humor={t > f ? 'preocupada' : 'feliz'} olha={t > e ? [Math.sin(t * 2.4), -0.8] : [0, 0]} />}>
        {LUGARES.map(([x, y, s, r], i) => <g key={i} transform={`translate(${x} ${y})`}><g transform={`rotate(${r}) scale(${s})`}><Lapa t={t} i={i} acorda={mo(t, f + 0.15 * i, 0.3)} patas={cl((t - f) * 3)} /></g><circle r={82 * mo(t, e + i * 0.13, 0.4)} fill="none" stroke="#FFC94D" strokeWidth={9} strokeDasharray="26 15" transform={`rotate(${t * 40})`} /></g>)}</Eu></g>
      <Etiqueta x={540} y={1690} k={mo(t, f)} tam={56} cor="#A8303A">Not part of me</Etiqueta></Cam>
  );
};
/* 2. a unha: um piparote e ele salta */
const Unha: Cena = ({ b, t, w }) => {
  const e = w('flakes'), q = cl((t - e) / 1), x = lerp(1150, 0, pr(t, w('fingernail') - 0.7, 0.8)), sai = pr(t, e + 0.4, 0.8);
  return (
    <Cam de={[520, 1000, 1.5]} a={[540, 1060, 1]} k={pr(t, e - 0.1, 1)} t={t}><Mesa modo="sol" t={t} cor={['#8FD0C8', '#5FB0A8', '#23675F']} parede="#F2B84B" /><Raios t={t} />
      <g transform="translate(470 1600)"><Eu id="k2" t={t} s={1.12} cara={<Cara t={t} abre={boca(b, t)} humor={t > e + 0.2 ? 'pisca' : 'preocupada'} olha={t > e ? [-0.8, -0.8] : [0.6, -0.9]} />}><ellipse cx={20} cy={-190} rx={56} ry={30} fill="#E0BE8C" opacity={q > 0 ? 0.9 : 0} /></Eu></g>
      <g transform={`translate(${492 - q * 700} ${1050 - Math.sin(q * Math.PI * 0.85) * 420 + q * q * 200}) rotate(${-q * 520}) scale(1.75)`}><Lapa t={t} acorda={mo(t, w('push'), 0.3)} patas={cl(q * 6)} olha={0.8} /></g>
      {q > 0 && q < 0.6 && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${-60 - q * 130} V${-90 - q * 170}`} stroke="#FFF3B0" strokeWidth={12} strokeLinecap="round" opacity={1 - q * 1.6} transform={`translate(492 1060) rotate(${i * 45})`} />)}
      <g transform={`translate(${590 + x + (q > 0 ? -34 * cl(q * 6) : 0) + sai * 420} 1050) rotate(62) scale(.95)`}><Dedo manga="#7C3F7D" /></g>
      <Carimbo x={310} y={640} k={mo(t, w('got') - 0.1, 0.35)}>Found one!</Carimbo><Etiqueta x={540} y={1690} k={mo(t, w('fingernail') - 0.1)} tam={54}>Fingernail test</Etiqueta></Cam>
  );
};
/* 3. à noite, com a lanterna: a folha vira-se e lá estão eles, ao longo da nervura */
const Verso: Cena = ({ b, t, w }) => {
  const v = pr(t, w('under') - 0.35, 0.9), e = w('hide') - 0.2;
  return (
    <Cam de={[640, 900, 1.4]} a={[540, 1060, 1]} k={pr(t, w('hide') - 0.6, 1.4)} t={t}><Lugar lugar="quarto" t={t} escuro />
      <path d="M1120 1500 L420 520 L980 420 Z" fill="#FFF0B0" opacity={0.28 * v} /><circle cx={745} cy={880} r={430} fill="url(#luz)" opacity={0.75 * v} />
      <g transform="translate(330 1600)"><Eu id="k3" t={t} s={0.98} cara={<Cara t={t} abre={boca(b, t)} humor="preocupada" olha={[0.9, -0.9]} />} /></g>
      <path d="M350 1130 Q520 1260 690 1180" fill="none" stroke="#154636" strokeWidth={30} strokeLinecap="round" /><path d="M350 1130 Q520 1260 690 1180" fill="none" stroke="#8CC777" strokeWidth={17} strokeLinecap="round" />
      <g transform={`translate(690 1185) rotate(${14 + Math.sin(t * 1.3) * 2}) scale(${2.35 * Math.max(0.04, Math.abs(Math.cos(v * Math.PI)))} 2.35)`}><Lira verso={v > 0.5} />{v > 0.5 && [-40, -84, -128, -172, -216].map((y, i) => <g key={y} transform={`translate(${(i % 2 ? 5 : -5) + (t < e + 0.9 && t > e ? Math.sin(t * 34 + i) * 1.6 : 0)} ${y}) rotate(${i % 2 ? 14 : -14}) scale(.36)`}><Lapa t={t} i={i} acorda={mo(t, e + i * 0.1, 0.3)} patas={cl((t - e) * 3)} olha={0.6} /></g>)}</g>
      <g transform="translate(985 1480) rotate(-34)" strokeLinejoin="round"><rect x={-46} y={0} width={92} height={270} rx={24} fill="#E2578F" stroke="#5E1440" strokeWidth={6} /><path d="M-46 14 L-80 -84 H80 L46 14 Z" fill="#FFC94D" stroke="#7A4A08" strokeWidth={6} /><ellipse cy={-84} rx={80} ry={22} fill="#FFFBE0" stroke="#7A4A08" strokeWidth={6} /><rect x={-14} y={70} width={28} height={52} rx={14} fill="#fff" /></g>
      <Etiqueta x={540} y={1690} k={mo(t, w('hide'))} tam={56} cor="#5A3A96">Look underneath</Etiqueta></Cam>
  );
};
/* 4. longe dos amigos; o cotonete leva os bichos um a um */
const AMao: Cena = ({ b, t, w }) => {
  const k = pr(t, w('away') - 0.4, 1.2), e = w('lift') - 0.1, d = Math.max(1.6, b.t1 - e), ordem = [2, 1, 4, 3, 0], q = cl((t - e) / d) * 5, a = LUGARES[ordem[Math.min(4, Math.floor(q))]], z = LUGARES[ordem[Math.min(4, Math.floor(q) + 1)]], f = pr(q % 1, 0.45, 0.55);
  const px = lerp(a[0], z[0], q >= 5 ? 1 : f), py = lerp(a[1], z[1], q >= 5 ? 1 : f), X = lerp(560, 430, k), entra = 1 - pr(t, e - 0.6, 0.6);
  return (
    <Cam de={[600, 1200, 1.3]} a={[540, 1060, 1]} k={pr(t, b.t0, 1.7)} t={t}><Lugar lugar="cozinha" t={t} />
      <g transform={`translate(${lerp(840, 960, k)} 1500) scale(.62)`}><NoVaso t={t + 2} id="k4a" cor="azul" /></g><g transform={`translate(${lerp(90, -40, k)} 1500) scale(.6)`}><NoVaso t={t + 4} id="k4b" cor="rosa" /></g>
      <g transform={`translate(${X} ${1610 - Math.abs(Math.sin(k * Math.PI * 3)) * 24})`}><Eu id="k4" t={t} s={1.08} cara={<Cara t={t} abre={boca(b, t)} humor={t > e + d * 0.7 ? 'pisca' : 'feliz'} olha={t > e ? [0.4, -0.9] : [0.8, 0]} />}>
        {LUGARES.map(([x, y, s, r], i) => { const n = ordem.indexOf(i), g = cl((q - n) * 2.4); return g >= 1 ? <Brilho key={i} x={x} y={y} k={2 * Math.abs(Math.sin(t * 2.4 + i))} /> : <g key={i} transform={`translate(${x} ${y - g * 50}) rotate(${r + g * 120}) scale(${s * (1 - g * 0.85)})`}><Lapa t={t} i={i} acorda={1} patas={cl(g * 5)} /></g>; })}
        <g transform={`translate(${px + entra * 900 + 10} ${py}) rotate(40) scale(.86)`}><Cotonete /><g transform="translate(0 -330) rotate(-40)"><MaoSegura manga="#E2578F" /></g></g></Eu></g>
      <Etiqueta x={540} y={1690} k={mo(t, w('hand') - 0.3)} tam={56} cor="#1F6B45">Off by hand</Etiqueta></Cam>
  );
};
/* 5. banho de sabão, e as semanas a passar */
const Banho: Cena = ({ b, t, w }) => {
  const e = w('soap') - 0.25, s = w('come') - 0.15;
  return (
    <Cam de={[540, 1360, 1.35]} a={[540, 1060, 1]} k={pr(t, b.t0 + 0.2, 1.5)} t={t}><Lugar lugar="casa-de-banho" t={t} />
      <g transform="translate(450 1600)"><Eu id="k5" t={t} s={1.08} cara={<Cara t={t} abre={boca(b, t)} humor={t > e && t < s ? 'pisca' : 'feliz'} olha={t > s ? [0.7, -0.9] : [0, 0]} />} /></g>
      {t > e && Array.from({ length: 34 }, (_, i) => { const p = ((t - e) * 0.8 + i * 0.173) % 1; return <Bolha key={i} x={lerp(800, 170 + (i * 83) % 560, p)} y={lerp(1010, 760 + (i * 97) % 520, p) - Math.sin(p * 3) * 70} r={10 + (i % 5) * 8} o={(1 - p * 0.75) * cl((t - e) * 3)} />; })}
      {Array.from({ length: 13 }, (_, i) => <Bolha key={i} x={250 + i * 34} y={1296 + (i % 3) * 14 + Math.sin(t * 2 + i) * 4} r={(24 + (i % 4) * 8) * mo(t, e + 0.3 + i * 0.05)} />)}
      <g transform={`translate(${lerp(1200, 800, mo(t, e - 0.6, 0.6))} ${1000 + Math.sin(t * 9) * 4}) scale(.86)`}><Borrifador aperta={t > e ? 0.5 + 0.5 * Math.sin(t * 9) : 0} /></g>
      {[1, 2, 3].map((n, i) => <g key={n} transform={`translate(${245 + i * 295} 640) rotate(${(i - 1) * 4 + Math.sin(t * 2 + i) * 2}) scale(${mo(t, s + i * 0.35)})`}><rect x={-108} y={-96} width={216} height={196} rx={26} fill="#FFFDF4" stroke="#7E1420" strokeWidth={6} /><path d="M-108 -40 V-70 Q-108 -96 -82 -96 H82 Q108 -96 108 -70 V-40 Z" fill="#DE3F3F" stroke="#7E1420" strokeWidth={6} /><text textAnchor="middle" y={-53} fontFamily="Jakarta" fontWeight={800} fontSize={34} fill="#fff">WEEK</text><text textAnchor="middle" y={74} fontFamily="Jakarta" fontWeight={800} fontSize={122} fill="#3B1547">{n}</text></g>)}
      <Etiqueta x={540} y={1690} k={mo(t, w('soap'))} tam={56} cor="#A8456A">Soap, then repeat</Etiqueta></Cam>
  );
};
/* 6. a folha nova abre-se limpa */
const Limpa: Cena = ({ b, t, w }) => {
  const e = w('open') - 0.3;
  return (
    <Cam de={[540, 860, 1.5]} a={[540, 1050, 1]} k={pr(t, w('clean') + 0.2, 1.3)} t={t}><Mesa modo="tarde" t={t} cor={AMEIXA} parede="#E0787A" /><Raios t={t} k={1.1} /><circle cx={540} cy={960} r={640} fill="url(#halo)" opacity={0.7} />
      <g transform={`translate(540 ${1600 - Math.abs(Math.sin(t * 3)) * 14 * cl(t - w('winning') + 0.5)})`}><Eu id="k6" t={t} s={1.1} ponta={mo(t, e, 0.9)} cara={<Cara t={t} abre={boca(b, t)} humor={t > w('winning') - 0.2 ? 'pisca' : 'feliz'} olha={[0, t < w('stay') ? -0.9 : 0]} />} /></g>
      {[[500, 700], [610, 640], [360, 940], [740, 900], [300, 1130], [800, 1120]].map(([x, y], i) => <Brilho key={i} x={x} y={y} k={2.4 * Math.abs(Math.sin(t * 2.2 + i)) * cl((t - e) * 2)} />)}
      <Carimbo x={815} y={600} k={mo(t, w("we're") - 0.1, 0.35)}>Bug free!</Carimbo><Etiqueta x={540} y={1690} k={mo(t, w('clean'))} tam={56} cor="#1F6B45">Clean new leaves</Etiqueta><Po t={t} n={36} /></Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, Apresenta, Unha, Verso, AMao, Banho, Limpa, null, null];
export default cenas;
