// Artigo «spider plant no babies», o vídeo em que a planta (uma fitinha) fala.
import React from 'react';
import { Etiqueta, Po, Raios, Tesoura, lerp, mo, pr } from '../arte';
import { Lugar } from '../artigo';
import { DAMASCO, Cam, Fundo, Mesa, type Cena } from '../palco';
import { Cara, boca } from '../plantas';
import { Bolo, HASTES, NoVaso, Ponta, planta } from './artigo-spider-plant-no-babies';

export { planta };
const W = 390, H = 300;
const Rot: React.FC<{ t: number; em: number; cor?: string; children: string }> = ({ t, em, cor = '#1F6B45', children }) => <Etiqueta x={540} y={1700} k={mo(t, em)} tam={56} cor={cor}>{children}</Etiqueta>;
const Carimbo: React.FC<{ t: number; em: number; x: number; y: number; children: string }> = ({ t, em, x, y, children }) => <g transform={`rotate(-7 ${x} ${y})`}><Etiqueta x={x} y={y} k={mo(t, em, 0.35)} tam={74} cor="#D63A3A">{children}</Etiqueta></g>;

/* 0. a tesoura avança; ela treme e os filhotes também */
const Hook: Cena = ({ b, t, w }) => {
  const a = pr(t, 0, 0.7), r = pr(t, w('those') - 0.1, 0.6), x = lerp(lerp(1350, 930, a), 1020, r);
  return (
    <Cam de={[620, 1250, 1.4]} a={[540, 1050, 1]} k={pr(t, 0.4, 1.4)} t={t}><Mesa modo="sol" t={t} cor={['#7FC4C0', '#4F9FA6', '#1C5B66']} parede="#E98F6B" /><Raios t={t} />
      <g transform={`translate(${530 + Math.sin(t * 36) * 3 * (1 - r)} 1580)`}><NoVaso t={t * 1.4} id="k0" w={W} h={H} cor="azul" hastes={1} cara={<Cara t={t} abre={boca(b, t)} humor="preocupada" olha={[1, -0.8]} />} caras={<Cara t={t + 1} humor="preocupada" s={0.34} olha={[1, -0.6]} />} /></g>
      <g transform={`translate(${x} 830) rotate(${-10 + r * 14}) scale(.95)`}><Tesoura a={6 + 15 * Math.abs(Math.sin(t * 7)) * (1 - r)} /></g>
      <Etiqueta x={540} y={1700} k={mo(t, w('babies') - 0.1)} tam={62} cor="#D63A3A">My babies!</Etiqueta>
    </Cam>
  );
};
/* 1. as hastes nascem do meio e na ponta de cada uma abre um filhote com cara */
const Hastes: Cena = ({ b, t, w }) => {
  const h = w('grow') - 0.4;
  return (
    <Cam de={[540, 1380, 1.4]} a={[540, 1050, 1]} k={pr(t, h, 1.6)} t={t}><Lugar lugar="cozinha" t={t} /><Raios t={t} k={0.7} /><circle cx={540} cy={1080} r={560} fill="url(#luz)" opacity={0.5} />
      <g transform="translate(540 1590)"><NoVaso t={t} id="k1" w={W} h={H} hastes={pr(t, h, 1.5)} bebes={mo(t, w('tips') - 0.3, 0.7)} cara={<Cara t={t} abre={boca(b, t)} olha={[Math.sin(t * 1.5), -0.5]} />} caras={<Cara t={t + 2} s={0.34} />} />
        {[0, 1].map((i) => <path key={i} d={`M${HASTES[i][0] - 40} ${HASTES[i][1] - 500} l40 46 l40 -46`} transform={`translate(0 ${Math.sin(t * 6) * 14})`} opacity={mo(t, w('tips')) > 0 ? 1 : 0} fill="none" stroke="#FFC94D" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />)}</g>
      <Rot t={t} em={w('tips')}>Babies grow here</Rot><Po t={t} />
    </Cam>
  );
};
/* 2. a ponta de perto, com ela a olhar de baixo */
const Flores: Cena = ({ b, t, w }) => (
  <Cam de={[440, 900, 1.3]} a={[540, 1030, 1]} k={pr(t, b.t0, 2.2)} t={t}><Fundo id="k2f" c={['#FFE3C2', '#F2A07A', '#8E3F5C']} /><Raios t={t} /><g transform="translate(30 60)"><Ponta t={t} e0={w('flowers') - 0.6} e1={w('tiny') - 0.2} /></g>
    <g transform="translate(270 1640) scale(.84)"><NoVaso t={t} id="k2" w={W} h={H} cresce={0.72} cara={<Cara t={t} abre={boca(b, t)} olha={[0.8, -1]} />} /></g>
    {mo(t, w('tiny') + 0.2) > 0 && <g transform={`translate(650 1040) scale(${mo(t, w('tiny') + 0.2) * 0.74})`}><Cara t={t + 1.3} humor="feliz" olha={[-0.7, 0.6]} /></g>}
    <Rot t={t} em={w('flowers')} cor="#8A6A14">Flowers first</Rot><Po t={t} /></Cam>
);
/* 3. novinha, com o bolo do primeiro ano */
const Nova: Cena = ({ b, t, w }) => (
  <Cam de={[350, 1330, 1.45]} a={[540, 1060, 1]} k={pr(t, w('young') - 0.6, 1.5)} t={t}><Lugar lugar="sala" t={t} /><Raios t={t} k={0.6} />
    <g transform="translate(330 1580)"><NoVaso t={t} id="k3" w={340} h={262} cor="azul" cresce={0.5} cara={<Cara t={t} abre={boca(b, t)} olha={[t > w('year') - 0.4 ? 1 : 0, 0]} />} /></g>
    <g transform="translate(800 1580) scale(1.12)"><Bolo t={t} k={mo(t, w('least') - 0.2, 0.6)} /></g><Rot t={t} em={w('young')} cor="#5E4390">Still growing up</Rot></Cam>
);
/* 4. o canto escuro; no fim, uma nesga de luz e ela estica-se */
const Escuro: Cena = ({ b, t, w }) => {
  const l = pr(t, w('light') - 0.5, 0.8);
  return (
    <Cam de={[540, 1380, 1.4]} a={[540, 1060, 1]} k={pr(t, b.t0, 2.2)} t={t}><Lugar lugar="quarto" t={t} escuro /><path d="M1300 260 L1300 760 L620 1720 L120 1640 Z" fill="#FFE7A8" opacity={0.1 + l * 0.42} />
      <g transform={`translate(520 1590) rotate(${l * 5})`}><ellipse cy={-380} rx={480} ry={380} fill="#8C86D8" opacity={0.22} /><NoVaso t={t} id="k4" w={W} h={H} murcha={lerp(0.95, 0.35, l)} cara={<Cara t={t} abre={boca(b, t)} humor="preocupada" olha={[l, -0.7 * l]} />} /></g>
      <Carimbo t={t} em={w('corner')} x={300} y={650}>Too dark!</Carimbo><Rot t={t} em={w('light')} cor="#A86A0B">Bright, no midday sun</Rot></Cam>
  );
};
/* 5. perdida num vaso enorme, com cara de quem naufragou; depois encolhe até ficar justo */
const Enorme: Cena = ({ b, t, w }) => {
  const k = pr(t, w('snug') - 0.7, 0.8), v = lerp(800, 400, k);
  return (
    <Cam de={[540, 1080, 1.35]} a={[540, 1070, 1]} k={pr(t, w('lost') - 0.3, 1.4)} t={t}><Lugar lugar="escritorio" t={t} /><g transform={`translate(${540 + Math.sin(t * 2) * 6 * (1 - k)} 1600)`}>
      <NoVaso t={t} id="k5" w={v} h={lerp(560, 306, k)} cor="terracota" cresce={lerp(0.55, 0.95, k)} murcha={lerp(0.3, 0, k)} cara={<g transform={`scale(${lerp(0.72, 1, k)})`}><Cara t={t} abre={boca(b, t)} humor={k > 0.6 ? 'feliz' : 'preocupada'} olha={[Math.sin(t * 2.6) * (1 - k), -0.3]} /></g>} /></g>
      {k < 0.3 && <Carimbo t={t} em={w('huge') + 0.1} x={300} y={690}>Too big!</Carimbo>}<Rot t={t} em={w('snug')}>A little snug</Rot></Cam>
  );
};
/* 6. à janela, com os filhotes todos a sorrir */
const Familia: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1320, 1.35]} a={[540, 1050, 1]} k={pr(t, b.t0, 2)} t={t}><Mesa modo="sol" t={t} cor={DAMASCO} parede="#C9785A" /><Raios t={t} /><circle cx={540} cy={1060} r={580} fill="url(#halo)" opacity={0.55} />
    <g transform="translate(540 1590)"><NoVaso t={t} id="k6" w={W} h={H} hastes={pr(t, b.t0 + 0.2, 1.3)} flores={mo(t, w('stems') - 0.4)} bebes={mo(t, w('let') - 0.3, 0.8)} cara={<Cara t={t} abre={boca(b, t)} humor={t > w('time') ? 'pisca' : 'feliz'} />} caras={<Cara t={t + 2} s={0.34} />} /></g>
    <Carimbo t={t} em={w('take')} x={540} y={620}>Hello, babies!</Carimbo><Rot t={t} em={w('time') - 0.2}>Light, stems, time</Rot><Po t={t} n={36} /></Cam>
);
const cenas: (Cena | null)[] = [Hook, Hastes, Flores, Nova, Escuro, Enorme, Familia, null, null];
export default cenas;
