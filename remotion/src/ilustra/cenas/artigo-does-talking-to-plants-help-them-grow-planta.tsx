// Artigo «does talking to plants help them grow», o vídeo em que a planta fala.
import React from 'react';
import { Etiqueta, Po, Raios, Tampo, cl, lerp, mo, pr } from '../arte';
import { Lugar } from '../artigo';
import { Cam, DAMASCO, Fundo, Mesa, type Cena } from '../palco';
import { Cara, Pessoa, boca } from '../plantas';
import { Balao, Blabla, Ondas, Relogio } from './artigo-does-talking-to-plants-help-them-grow';
import { NoVaso } from './artigo-how-to-repot-and-divide-a-peace-lily';

type CaraP = Omit<React.ComponentProps<typeof Cara>, 't'>;
const Eu: React.FC<{ t: number; id: string; s?: number; murcha?: number } & { cara?: CaraP }> = ({ t, id, s = 1, murcha, cara }) => <NoVaso t={t} id={id} s={s} murcha={murcha} w={390} h={300} cara={<Cara t={t} s={1.02} {...cara} />} />;
const Carimbo: React.FC<{ x: number; y: number; k: number; children: string }> = ({ x, y, k, children }) => <g transform={`rotate(-7 ${x} ${y})`}><Etiqueta x={x} y={y} k={k} tam={60} cor="#D63A3A">{children}</Etiqueta></g>;

/* 0. a pessoa fala, fala, de olhos no telemóvel; a planta murcha ao lado */
const Hook: Cena = ({ b, t, w }) => {
  const n = w('never') - 0.2;
  return (
    <Cam de={[700, 1240, 1.45]} a={[540, 1040, 1.0]} k={pr(t, 0.3, 1.8)} t={t}>
      <Lugar lugar="quarto" t={t} />
      <g transform={`translate(230 1180) rotate(-7) scale(.78)`}><Pessoa t={t} olhos="fechados" estilo="liso" abre={Math.abs(Math.sin(t * 9))} camisola={['#2A8C93', '#0E3F4A']} /></g>
      <g transform="translate(250 1560) rotate(-12)"><circle r={270} fill="url(#luz)" opacity={0.6} /><rect x={-95} y={-170} width={190} height={340} rx={30} fill="#1B1530" stroke="#0B0716" strokeWidth={7} /><circle cy={-128} cx={-54} r={20} fill="#4E5F69" /><path d="M-128 20 q-20 40 0 90 M128 -10 q20 40 0 90" stroke="#B97449" strokeWidth={50} strokeLinecap="round" fill="none" /></g>
      {[0, 1].map((i) => <Balao key={i} x={380 - i * 190} y={740 + i * 20 + Math.sin(t * 3 + i) * 8} w={240} k={mo(t, 0.05 + i * 0.4) * (i ? 0.7 : 0.95)}><Blabla t={t + i} /></Balao>)}
      <g transform={`translate(${760 + Math.sin(t * 40) * 6 * cl(1 - Math.abs(t - n - 0.2) * 3)} 1610)`}><Eu t={t} id="ph" s={1.08} murcha={lerp(0.35, 0.85, pr(t, 0.2, 1.8))} cara={{ abre: boca(b, t), humor: 'preocupada', olha: [-0.9, -0.3] }} /></g>
    </Cam>
  );
};
/* 2. sem orelhas, mas a sentir as vibrações */
const Vibra: Cena = ({ b, t, w }) => {
  const v = w('vibrations') - 0.5, on = cl((t - v) * 3), or = mo(t, w('ears') - 0.2) * (1 - pr(t, v, 0.3));
  return (
    <Cam de={[600, 1130, 1.1]} a={[540, 1040, 1.0]} k={pr(t, v - 0.3, 1.3)} t={t}>
      <Fundo id="pv" c={['#FFD08A', '#E8825E', '#7A2C5E']} /><Tampo y={1480} />
      <g transform={`translate(${650 + Math.sin(t * 46) * 5 * on} 1600)`}><Eu t={t + Math.sin(t * 38) * 0.15 * on} id="pv2" s={1.04} cara={{ abre: boca(b, t), olha: on ? [-0.9, 0] : [0, 0] }} />
        {or > 0 && [-1, 1].map((s) => <g key={s} transform={`translate(${s * 205} -200) scale(${s * or} ${or})`} opacity={0.9}><path d="M0 70 C-20 30 -30 -80 40 -96 C110 -104 118 -20 82 20 C58 46 62 92 26 96 C10 96 2 86 0 70 Z" fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="20 16" strokeLinecap="round" /></g>)}</g>
      <g opacity={on} transform="translate(120 1120)"><path d="M-60 -52 H-8 L64 -120 V120 L-8 52 H-60 Z" fill="#FFC94D" stroke="#8F4C10" strokeWidth={8} strokeLinejoin="round" transform={`scale(${1 + 0.06 * Math.sin(t * 20)})`} /><g transform="translate(40 0)"><Ondas t={t} alcance={330} /></g></g>
      <Etiqueta x={540} y={1690} k={mo(t, w('ears'))} tam={50}>No ears</Etiqueta><Carimbo x={300} y={690} k={mo(t, w('vibrations') + 0.3)}>Fact!</Carimbo>
    </Cam>
  );
};
/* 3. horas e horas de conversa; a planta adormece a ouvir */
const Horas: Cena = ({ b, t, w }) => {
  const h = w('hours') - 0.9, k = pr(t, h, 2);
  return (
    <Cam de={[640, 1130, 1.1]} a={[540, 1030, 1.0]} k={pr(t, h - 0.4, 1.3)} t={t}>
      <Lugar lugar="sala" t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#1A1244" opacity={0.5 * k} />
      <g transform="translate(640 1600)"><Eu t={t} id="pr" s={1.02} cara={{ abre: boca(b, t), olha: [-0.7, -0.8], humor: k > 0.6 ? 'preocupada' : 'feliz' }} /></g>
      <g transform={`translate(270 830) scale(${mo(t, h - 0.1)})`}><Relogio v={9 + 5 * k} /></g>
      {[0, 1, 2].map((i) => { const q = (t * 0.4 + i / 3) % 1; return <g key={i} transform={`translate(${lerp(-60, 470, q)} ${1290 - Math.sin(q * Math.PI) * 90}) scale(${0.55 + q * 0.4})`} opacity={Math.sin(q * Math.PI)}><path d="M-80 30 A40 40 0 0 1 -62 -40 A56 56 0 0 1 44 -50 A44 44 0 0 1 78 32 Z" fill="#fff" stroke="#8FA9B8" strokeWidth={6} /><text textAnchor="middle" y={12} fontFamily="Jakarta" fontWeight={800} fontSize={46} fill="#3B5B6B">CO₂</text></g>; })}
      <Etiqueta x={540} y={1690} k={mo(t, h)} tam={50}>Hours of talking</Etiqueta><Carimbo x={270} y={1090} k={mo(t, h + 1.5)}>Overblown!</Carimbo>
    </Cam>
  );
};
/* 4. a pessoa pára, aproxima-se e repara na folha amarela */
const Repara: Cena = ({ b, t, w }) => {
  const p = w('stop') - 0.3, n = w('notice') - 0.2, k = pr(t, p, 0.9);
  return (
    <Cam de={[700, 1200, 1.25]} a={[540, 1040, 1.0]} k={pr(t, p - 0.2, 1.5)} t={t}>
      <Mesa modo="sol" t={t} cor={DAMASCO} parede="#8E5AA0" /><Raios t={t} />
      <g transform={`translate(${lerp(-400, 165, k)} 1200) rotate(4) scale(.72)`}><Pessoa t={t} olhos="abertos" estilo="liso" camisola={['#2A8C93', '#0E3F4A']} abre={0.4} /></g>
      <g transform="translate(765 1610)"><Eu t={t} id="pn" s={1.1} cara={{ abre: boca(b, t), olha: [-0.9, -0.5] }} />
        <g transform={`translate(-120 -330) rotate(${-68 + Math.sin(t * 1.5) * 3})`}><path d="M0 0 C-58 -60 -50 -210 0 -300 C50 -210 58 -60 0 0 Z" fill="#F4C93C" stroke="#8A6410" strokeWidth={6} /><path d="M0 0 V-270" stroke="#FFF1B0" strokeWidth={6} /></g></g>
      <circle cx={480} cy={1150} r={130} fill="none" stroke="#D63A3A" strokeWidth={15} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(t, n, 0.6)} 1`} transform="rotate(-80 480 1150)" />
      <Balao x={650} y={690} lado={-1} w={170} k={mo(t, n + 0.2)} cor="#FFC94D"><text textAnchor="middle" y={42} fontFamily="Jakarta" fontWeight={800} fontSize={130} fill="#3B1547">!</text></Balao>
      <Etiqueta x={540} y={1690} k={mo(t, n + 0.1)} tam={50} cor="#1F6B45">Look closely</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 5. o mesmo ar caído, duas causas: terra seca ou água a mais */
const Duas: Cena = ({ b, t, w }) => {
  const s = w('thirsty') - 0.3, m = w('much') - 0.5;
  const med = (x: number, k: number, cor: string, f: React.ReactNode) => <g transform={`translate(${x} ${760 + Math.sin(t * 2 + x) * 7}) scale(${k})`}><circle r={190} fill="url(#halo)" opacity={0.7} /><circle r={152} fill="#FFF7E6" /><circle r={136} fill={cor} />{f}</g>;
  const gota = <path d="M0 -84 C40 -28 60 2 60 32 A60 60 0 0 1 -60 32 C-60 2 -40 -28 0 -84 Z" fill="url(#agua)" stroke="#2C86A8" strokeWidth={7} />;
  return (
    <Cam de={[540, 1250, 1.3]} a={[540, 1040, 1.0]} k={pr(t, s - 0.5, 1.2)} t={t}>
      <Fundo id="pd" c={['#BFE3D4', '#5FA9A0', '#1F4E63']} /><Tampo y={1480} />
      <g transform="translate(540 1610)"><Eu t={t} id="pd2" s={1.08} murcha={pr(t, b.t0, 1) * 0.95} cara={{ abre: boca(b, t), humor: 'preocupada', olha: [t > m ? 0.9 : t > s ? -0.9 : 0, -0.8] }} /></g>
      {med(235, mo(t, s), '#E9B278', <g><path d="M-110 40 Q0 -10 110 40 Q70 120 0 126 Q-70 120 -110 40 Z" fill="#B98658" stroke="#5E3820" strokeWidth={6} /><path d="M-60 36 L-30 74 L-46 104 M20 24 L8 66 L40 96" stroke="#5E3820" strokeWidth={8} fill="none" strokeLinecap="round" /><g transform="translate(0 -52) scale(.62)" opacity={0.9}><path d="M0 -84 C40 -28 60 2 60 32 A60 60 0 0 1 -60 32 C-60 2 -40 -28 0 -84 Z" fill="none" stroke="#fff" strokeWidth={13} strokeDasharray="24 18" /></g></g>)}
      {med(845, mo(t, m), '#8CCBE2', <g>{[[-62, 20, 0.62], [62, 20, 0.62], [0, -24, 0.86]].map(([x, y, z], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 4 + i) * 6}) scale(${z})`}>{gota}</g>)}</g>)}
      <text x={540} y={800} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={96} fill="#fff" stroke="#1F4E63" strokeWidth={14} paintOrder="stroke" opacity={cl((t - m) * 4)}>or</text>
      <Etiqueta x={540} y={1690} k={mo(t, m + 0.2)} tam={50}>Thirsty or soaked?</Etiqueta>
    </Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, null, Vibra, Horas, Repara, Duas, null, null, null];
export default cenas;
