// Artigo «houseplant not growing», o vídeo do narrador: exemplo de cenas à medida num artigo.
// null = o quadro automático da "cena" do plano (artigo.tsx) chega bem para essa fala.
import React from 'react';
import { Etiqueta, Po, Raios, cl, lerp, mo, pr } from '../arte';
import { Lugar, VASOS } from '../artigo';
import { Flora, FolhaGrande } from '../flora';
import { DAMASCO, Cam, Mesa, type Cena } from '../palco';
import { Vaso } from '../plantas';

const Monstera: React.FC<{ t: number; murcha?: number; cresce?: number; s?: number; w?: number }> = ({ t, murcha, cresce, s = 1, w = 300 }) => (
  <g transform={`scale(${s})`}><g transform={`translate(0 ${-(w * 0.8) + 4})`}><Flora cfg={{ forma: 'folhagem', nome: 'monstera' }} t={t} murcha={murcha} cresce={cresce} /></g><Vaso w={w} h={w * 0.8} cor={VASOS.azul} id={`m${w}`} /></g>
);
/* a régua de medir crianças: os meses passam e a marca fica sempre à mesma altura */
const Hook: Cena = ({ t, w }) => (
  <Cam de={[640, 1000, 1.5]} a={[540, 1030, 1]} k={pr(t, 0.3, 2)} t={t}>
    <Lugar lugar="sala" t={t} />
    <rect x={742} y={560} width={190} height={770} rx={16} fill="url(#madeira)" stroke="#5E3418" strokeWidth={6} />
    {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M742 ${1300 - i * 30} h${i % 4 ? 34 : 66}`} stroke="#5E3418" strokeWidth={6} strokeLinecap="round" />)}
    {['Mar', 'Jun', 'Sep', 'Dec'].map((m, i) => <Etiqueta key={m} x={856} y={850 - i * 74} k={mo(t, 0.35 + i * 0.36, 0.3)} tam={42} cor={['#2F7F8A', '#5C8F5E', '#C7772B', '#D63A3A'][i]}>{m}</Etiqueta>)}
    <path d={`M${lerp(740, 330, pr(t, 0.3, 0.5))} 886 H742`} stroke="#D63A3A" strokeWidth={11} strokeDasharray="26 18" strokeLinecap="round" />
    <g transform={`translate(400 1520) rotate(${Math.sin(t * 9) * 2.4 * cl(1 - Math.abs(t - w('stopped') - 0.3) * 2)})`}><Monstera t={t} s={1.06} cresce={0.86} murcha={0.3} /></g>
  </Cam>
);
/* inverno: o sol passa baixo e depressa, a planta dorme */
const Inverno: Cena = ({ b, t }) => {
  const p = ((t - b.t0) / 2.4) % 1, a = Math.PI * p;
  return (
    <Cam de={[540, 820, 1.35]} a={[540, 1030, 1]} k={pr(t, b.t0, 2)} t={t}>
      <Mesa modo="neve" t={t} cor={DAMASCO} parede="#8A6E9E" />
      <path d="M190 1080 A350 300 0 0 1 890 1080" fill="none" stroke="#FFE7A8" strokeWidth={7} strokeDasharray="4 26" strokeLinecap="round" opacity={0.7} />
      <g transform={`translate(${540 - Math.cos(a) * 350} ${1080 - Math.sin(a) * 300})`} opacity={cl(Math.sin(a) * 4)}><circle r={190} fill="url(#halo)" opacity={0.7} /><circle r={58} fill="#FFD976" stroke="#E0A03A" strokeWidth={5} /></g>
      <rect x={-300} y={-300} width={1700} height={2600} fill="#1A1244" opacity={0.42 * (1 - Math.sin(a))} />
      <g transform={`translate(540 1520) scale(1 ${1 + Math.sin(t * 1.8) * 0.012})`}><Monstera t={t * 0.5} murcha={0.22} cresce={0.95} s={1.04} /></g>
      {[0, 1, 2].map((i) => { const q = ((t - b.t0) * 0.45 + i / 3) % 1; return <text key={i} x={770 + q * 110 + Math.sin(q * 8) * 18} y={1010 - q * 270} fontFamily="Jakarta" fontWeight={800} fontSize={52 + q * 60} fill="#fff" stroke="#3B2A6B" strokeWidth={9} paintOrder="stroke" opacity={cl(q * 5) * cl((1 - q) * 3)}>z</text>; })}
    </Cam>
  );
};
/* as raízes saem por baixo do vaso */
const Raizes: Cena = ({ b, t, w }) => {
  const sobe = mo(t, b.t0 + 0.5, 0.7), r = pr(t, w('poking') - 0.5, 1.3);
  return (
    <Cam de={[540, 1000, 1.25]} a={[540, 1240, 1.12]} k={pr(t, w('poking') - 0.6, 1.2)} t={t}>
      <Lugar lugar="varanda" t={t} />
      <ellipse cx={540} cy={1624} rx={210} ry={26} fill="url(#sombra)" />
      <g transform={`translate(540 ${lerp(1600, 1350, sobe)}) rotate(${Math.sin(t * 2) * 1.6})`}>
        {Array.from({ length: 13 }, (_, i) => { const x = (i - 6) * 17, d = `M${x} -14 C${x * 1.5} 60 ${x * 2.6 + Math.sin(i * 2.4) * 50} 110 ${x * 1.7 + Math.sin(t * 1.6 + i) * 9} ${170 + (i % 4) * 26}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} pathLength={1} strokeDasharray={`${0.2 + r * 0.8} 2`} stroke="#6B4526" strokeWidth={19} /><path d={d} pathLength={1} strokeDasharray={`${0.2 + r * 0.8} 2`} stroke="#F3DDB4" strokeWidth={11} /></g>; })}
        <Monstera t={t} s={1.02} murcha={0.35} cresce={0.86} />
      </g>
      <Etiqueta x={540} y={1690} k={mo(t, w('poking'))} tam={56} cor="#A8541B">No room left</Etiqueta>
    </Cam>
  );
};
/* o vaso novo é só um bocadinho maior; a planta salta para lá e cresce */
const VasoMaior: Cena = ({ b, t, w }) => {
  const e = w('bigger') - 0.55, p = pr(t, e, 0.6), x = lerp(290, 730, p), y = lerp(1284, 1210, p) - Math.sin(p * Math.PI) * 260;
  return (
    <Cam de={[330, 1180, 1.3]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.2, 1.8)} t={t}>
      <Mesa modo="sol" t={t} cor={DAMASCO} parede="#E39A6B" /><Raios t={t} />
      <g transform="translate(290 1520)"><Vaso w={290} h={232} cor={VASOS.azul} id="vp" /></g>
      <g transform={`translate(${x} ${y}) rotate(${Math.sin(p * Math.PI) * 16})`}>{p > 0 && p < 1 && <path d="M-104 0 H104 L78 170 Q0 196 -78 170 Z" fill="#5A3322" stroke="#2B1712" strokeWidth={5} />}<Flora cfg={{ forma: 'folhagem', nome: 'monstera' }} t={t} cresce={lerp(0.68, 1, mo(t, e + 0.6, 1))} /></g>
      <g transform="translate(730 1520)"><Vaso w={376} h={312} cor={VASOS.terracota} id="vg" /></g>
      <Etiqueta x={730} y={1610} k={mo(t, w('little'))} tam={52} cor="#1F6B45">A little bigger</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* folha nova pequena e pálida; depois, passo a passo para a luz */
const Passos: Cena = ({ b, t, w }) => {
  const m = w('move') - 0.25, n = [0, 0.75, 1.5].reduce((a, d) => a + pr(t, m + d, 0.4), 0) / 3, salto = Math.abs(Math.sin(n * 3 * Math.PI));
  if (t < m) return (
    <Cam de={[540, 1130, 1.25]} a={[540, 1060, 1]} k={pr(t, b.t0, 2)} t={t}><Lugar lugar="quarto" t={t} escuro />
      <g transform={`translate(370 1400) rotate(-7) scale(${2.5 * mo(t, b.t0)})`}><FolhaGrande c={['#8CC777', '#3B8250', '#174A3A', '#C6E6A2']} cortes /></g>
      <g transform={`translate(800 1400) rotate(${8 + Math.sin(t * 3) * 2}) scale(${1.05 * mo(t, w('small') - 0.2)})`}><FolhaGrande c={['#F4F7C4', '#D5DE8C', '#8C9A4E', '#FBFBE2']} /></g>
      <Etiqueta x={370} y={1510} k={mo(t, b.t0 + 0.4)} tam={52}>Before</Etiqueta><Etiqueta x={800} y={1510} k={mo(t, w('small'))} tam={52} cor="#A8541B">New leaf</Etiqueta></Cam>
  );
  return (
    <Cam de={[400, 1100, 1.2]} a={[560, 1030, 1]} k={pr(t, m, 2.2)} t={t}><Mesa modo="sol" t={t} cor={DAMASCO} parede="#C9785A" /><Raios t={t} k={0.5 + n} />
      <path d="M-400 -400 H1480 V2320 H-400 Z" fill="#1B0F3A" opacity={0.5 * (1 - n)} />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={210 + i * 160} cy={1590} rx={62} ry={16} fill={n * 3 >= i - 0.1 ? '#FFC94D' : '#fff'} opacity={n * 3 >= i - 0.1 ? 0.95 : 0.35} />)}
      <g transform={`translate(${210 + n * 480} ${1540 - salto * 56})`}><Monstera t={t} s={0.95} murcha={lerp(0.5, 0, n)} cresce={lerp(0.78, 1, n)} /></g><Po t={t} /></Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, null, Inverno, null, Raizes, VasoMaior, null, null, null, null, Passos, null, null];
export default cenas;
