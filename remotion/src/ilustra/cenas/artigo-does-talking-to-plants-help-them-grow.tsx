// Artigo «does talking to plants help them grow», o vídeo do narrador. O balão de fala e as ondas
// servem também o vídeo da planta: artigo-…-planta.tsx importa-os daqui.
import React from 'react';
import { Etiqueta, Po, Raios, Selo, Tampo, cl, lerp, mo, pr } from '../arte';
import { Lugar, type PlantaPropria } from '../artigo';
import { Cam, DAMASCO, Fundo, Mesa, type Cena } from '../palco';
import { Folha, Pessoa } from '../plantas';
import { Lirio, NoVaso } from './artigo-how-to-repot-and-divide-a-peace-lily';

export const planta: PlantaPropria = ({ t, murcha, cresce }) => <Lirio t={t} murcha={murcha} cresce={cresce} />;
/* um balão de fala (centro em 0,0; o bico para baixo, para o lado «lado») */
export const Balao: React.FC<{ x: number; y: number; k: number; lado?: 1 | -1; w?: number; cor?: string; children?: React.ReactNode }> = ({ x, y, k, lado = -1, w = 300, cor = '#FFFDF6', children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round"><path d={`M${-w / 2 + 50} -90 H${w / 2 - 50} Q${w / 2} -90 ${w / 2} -40 V30 Q${w / 2} 80 ${w / 2 - 50} 80 H${lado * w * 0.1 + 34} L${lado * w * 0.36} 146 L${lado * w * 0.1 - 34} 80 H${-w / 2 + 50} Q${-w / 2} 80 ${-w / 2} 30 V-40 Q${-w / 2} -90 ${-w / 2 + 50} -90 Z`} fill={cor} stroke="#3B1547" strokeWidth={8} /><path d={`M${-w / 2 + 30} -30 Q${-w / 2 + 32} -66 ${-w / 2 + 70} -68`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.8} />{children}</g>
);
const Txt: React.FC<{ children: string; s?: number }> = ({ children, s = 74 }) => <text textAnchor="middle" y={s * 0.3} fontFamily="Jakarta" fontWeight={800} fontSize={s} fill="#3B1547">{children}</text>;
export const Blabla: React.FC<{ t: number }> = ({ t }) => <g>{[0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * 62} cy={-6 - Math.abs(Math.sin(t * 5 - i * 0.7)) * 20} r={20} fill={['#E2578F', '#FFB02E', '#2A8C93'][i]} />)}</g>;
/* ondas de som a sair de 0,0 para a direita */
export const Ondas: React.FC<{ t: number; n?: number; cor?: string; alcance?: number; abre?: number }> = ({ t, n = 5, cor = '#FFF3D0', alcance = 420, abre = 0.6 }) => <g fill="none" strokeLinecap="round">{Array.from({ length: n }, (_, i) => { const q = (t * 0.55 + i / n) % 1, r = 50 + q * alcance; return <path key={i} d={`M${Math.cos(abre) * r} ${-Math.sin(abre) * r} A${r} ${r} 0 0 1 ${Math.cos(abre) * r} ${Math.sin(abre) * r}`} stroke={cor} strokeWidth={17 - q * 8} opacity={Math.sin(q * Math.PI)} />; })}</g>;

/* 0. a pessoa conversa, a planta… nada: só o ponto de interrogação */
const Hook: Cena = ({ t, w }) => {
  const d = w('help') - 0.45;
  return (
    <Cam de={[330, 1080, 1.5]} a={[540, 1030, 1.0]} k={pr(t, 0.3, 1.7)} t={t}>
      <Lugar lugar="sala" t={t} />
      <g transform="translate(270 1230) scale(.84)"><Pessoa t={t} olhos="abertos" abre={t < d ? Math.abs(Math.sin(t * 9)) : 0.1} camisola={['#F2B33D', '#8F4C10']} /></g>
      <g transform="translate(800 1560)"><NoVaso t={t} id="hk" s={1.16} /></g>
      <Balao x={400} y={700} k={mo(t, 0.05, 0.35) * (1 - pr(t, d - 0.1, 0.25))}><Blabla t={t} /></Balao>
      <Balao x={700} y={690} lado={1} w={210} k={mo(t, d, 0.45) * 1.15} cor="#FFC94D"><Txt s={130}>?</Txt></Balao>
    </Cam>
  );
};
/* 2. sem orelhas (riscadas), mas as ondas fazem tremer as folhas */
const Vibra: Cena = ({ b, t, w }) => {
  const v = w('vibrations') - 0.35, on = cl((t - v) * 3), or = mo(t, w('ears') - 0.3);
  return (
    <Cam de={[620, 1030, 1.1]} a={[540, 1030, 1.0]} k={pr(t, v - 0.2, 1.5)} t={t}>
      <Fundo id="tv" c={['#7FD0C4', '#2A8C93', '#123F5A']} /><Tampo y={1480} />
      <circle cx={700} cy={1080} r={470} fill="url(#luz)" opacity={0.5} />
      <g transform={`translate(${700 + Math.sin(t * 46) * 4 * on} 1620)`}><NoVaso t={t + Math.sin(t * 38) * 0.16 * on} id="vb" s={1.14} /></g>
      <g transform={`translate(700 800) scale(${or * (1 - pr(t, v - 0.1, 0.3))})`}>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * 210} 40) scale(${s} 1)`}><path d="M0 70 C-20 30 -30 -80 40 -96 C110 -104 118 -20 82 20 C58 46 62 92 26 96 C10 96 2 86 0 70 Z" fill="url(#pele)" stroke="#6E3A22" strokeWidth={6} /><path d="M22 -30 C34 -70 84 -60 74 -20 C68 4 40 6 42 40" fill="none" stroke="#6E3A22" strokeWidth={7} strokeLinecap="round" /></g>)}<Selo x={0} y={60} k={mo(t, w('ears'))} tipo="nao" /></g>
      <g opacity={on} transform="translate(130 1100)"><path d="M-60 -52 H-8 L64 -120 V120 L-8 52 H-60 Z" fill="#FFC94D" stroke="#8F4C10" strokeWidth={8} strokeLinejoin="round" transform={`scale(${1 + 0.06 * Math.sin(t * 20)})`} /><g transform="translate(40 0)"><Ondas t={t} /></g></g>
      <Etiqueta x={540} y={1700} k={mo(t, w('sound') - 0.1)} tam={52}>Sound = vibration</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 3. a lagarta rói, a vibração corre pelo caule, e a planta arma-se */
const Lagarta: React.FC<{ t: number }> = ({ t }) => <g strokeLinejoin="round" strokeLinecap="round">{[5, 4, 3, 2, 1].map((i) => { const y = -Math.abs(Math.sin(t * 5 - i * 0.7)) * 22; return <g key={i} transform={`translate(${i * 58} ${y})`}><path d="M-12 40 v20 M12 40 v20" stroke="#5E3418" strokeWidth={10} /><circle r={48} fill={i % 2 ? '#F4C22F' : '#F08A2E'} stroke="#8F3F0A" strokeWidth={6} /><circle cx={-14} cy={-18} r={11} fill="#fff" opacity={0.5} /></g>; })}<g transform={`rotate(${Math.sin(t * 12) * 6})`}><path d="M-20 -46 q-12 -40 -34 -50 M16 -48 q6 -40 26 -54" stroke="#8F3F0A" strokeWidth={8} fill="none" /><circle r={60} fill="#E2572F" stroke="#7E1F0A" strokeWidth={6} /><circle cx={-24} cy={-12} r={17} fill="#fff" /><circle cx={-28} cy={-10} r={9} fill="#1B0A16" /><circle cx={18} cy={-14} r={15} fill="#fff" /><circle cx={14} cy={-12} r={8} fill="#1B0A16" /><path d={`M-34 20 Q-14 ${30 + Math.abs(Math.sin(t * 12)) * 18} 12 22`} stroke="#7E1F0A" strokeWidth={8} fill="none" /></g></g>;
const Rato: Cena = ({ b, t, w }) => { // a arabeta: uma roseta pequena de folhas; uma delas em grande plano
  const m = w('munching') - 0.3, df = w('defences') - 0.5, k = pr(t, m, 1.8);
  return (
    <Cam de={[700, 900, 1.35]} a={[540, 1040, 1.0]} k={pr(t, df - 0.6, 1.2)} t={t}>
      <Fundo id="tr" c={['#FFD9A0', '#EE9A78', '#8E3F5C']} /><Tampo y={1560} />
      <g transform="translate(330 1560)"><ellipse cy={4} rx={260} ry={34} fill="url(#sombra)" />{[-78, 78, -52, 50, -26, 26, 0].map((a, i) => <g key={a} transform={`rotate(${a + Math.sin(t * 2 + i) * 2 + Math.sin(t * 44 + i) * 1.3 * cl((t - m) * 2) * cl((df + 0.6 - t) * 2)}) scale(${3 - Math.abs(a) * 0.008})`}><Folha tom={i % 3} larga={1.1} /></g>)}
        <path d="M0 -40 Q30 -420 20 -640" stroke="#1F5B3F" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M0 -40 Q30 -420 20 -640" stroke="#8CC777" strokeWidth={9} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${20 + Math.cos(i * 1.26 - 1.57) * 44 * (i ? 1 : 1)} ${-650 + Math.sin(i * 1.26 - 1.57) * 40})`}>{[0, 90, 180, 270].map((a) => <ellipse key={a} cy={-15} rx={10} ry={15} transform={`rotate(${a})`} fill="#fff" stroke="#B7A78E" strokeWidth={3} />)}<circle r={7} fill="#F6B52C" /></g>)}</g>
      {/* a folha roída, à direita, com a lagarta */}
      <g transform={`translate(350 1310) rotate(74)`}><path d="M0 0 C-150 -90 -140 -420 0 -560 C60 -500 100 -430 110 -350 Q60 -350 62 -300 Q118 -300 120 -240 C116 -130 80 -40 0 0 Z" fill="#57A357" stroke="#1F5B3F" strokeWidth={7} strokeLinejoin="round" /><path d="M0 0 V-500 M0 -120 L-80 -190 M0 -240 L-92 -320 M0 -360 L-70 -430 M0 -120 L70 -180" stroke="#D9EFAE" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      <g transform={`translate(${700 - 40 * k} ${1075}) scale(1)`}><Lagarta t={t} /></g>
      {t > m && t < df + 0.5 && [0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <circle key={i} cx={lerp(650, 340, q)} cy={lerp(1180, 1400, q)} r={30 + q * 50} fill="none" stroke="#FFF3D0" strokeWidth={11} opacity={Math.sin(q * Math.PI)} />; })}
      {[[190, 960], [430, 830], [300, 1180], [130, 1270], [500, 1010]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 3 + i) * 9}) scale(${mo(t, df + i * 0.12)})`}><path d="M0 -58 L48 -40 V4 C48 34 24 52 0 62 C-24 52 -48 34 -48 4 V-40 Z" fill="#6B3FA0" stroke="#fff" strokeWidth={8} strokeLinejoin="round" /><path d="M-18 0 L-4 16 L22 -16" fill="none" stroke="#FFC94D" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></g>)}
      <Etiqueta x={540} y={1690} k={mo(t, df + 0.5)} tam={52} cor="#5B3B96">Defences up</Etiqueta>
    </Cam>
  );
};
/* 4. a abelha zumbe, a flor da onagra treme e o néctar adoça */
const Abelha: React.FC<{ t: number }> = ({ t }) => <g strokeLinejoin="round" strokeLinecap="round">{[-28, 22].map((a, i) => <ellipse key={a} cx={i ? 20 : -14} cy={-74} rx={32} ry={62} fill="#E4F7FA" stroke="#4E93A8" strokeWidth={5} opacity={0.85} transform={`rotate(${a + Math.sin(t * 60) * 16})`} />)}<ellipse rx={92} ry={60} fill="#FFC53D" stroke="#3B1F10" strokeWidth={6} /><path d="M-4 -60 Q14 0 -4 60 M36 -54 Q52 0 36 54" stroke="#3B1F10" strokeWidth={21} fill="none" /><path d="M92 0 l26 4 l-26 10 Z" fill="#3B1F10" /><circle cx={-58} cy={-10} r={14} fill="#1B0A16" /><circle cx={-62} cy={-15} r={5} fill="#fff" /><path d="M-76 20 q12 14 26 4 M-62 -50 q-14 -30 -36 -32 M-44 -56 q-4 -30 -22 -42" stroke="#3B1F10" strokeWidth={6} fill="none" /></g>;
const Doce: Cena = ({ b, t, w }) => {
  const a = w('bee') - 0.7, s = w('sweeter') - 0.4, k = pr(t, a, 0.9), enche = pr(t, s, 1.3), tr = Math.sin(t * 46) * cl((t - a) * 2) * cl((s + 1 - t) * 2);
  return (
    <Cam de={[440, 1100, 1.0]} a={[500, 1060, 1.14]} k={pr(t, s - 0.3, 1.4)} t={t}>
      <Fundo id="td" c={['#FFC9A0', '#B9709E', '#3C2A6B']} cy={0.62} /><circle cx={820} cy={1290} r={120} fill="#FFE3A0" /><circle cx={820} cy={1290} r={340} fill="url(#halo)" opacity={0.7} />
      <path d="M-300 1420 H1400 V2400 H-300 Z" fill="#2F6F95" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-100 + i * 320 + Math.sin(t + i) * 30} ${1455 + (i % 2) * 34} q60 -16 120 0 t120 0`} stroke="#CDEBF2" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />)}
      <path d="M-300 1590 Q200 1480 640 1560 T1500 1540 V2400 H-300 Z" fill="#EBCB92" stroke="#B98A4C" strokeWidth={6} />
      <g strokeLinecap="round"><path d="M440 1640 C420 1480 450 1300 440 1120" stroke="#1F5B3F" strokeWidth={26} fill="none" /><path d="M440 1640 C420 1480 450 1300 440 1120" stroke="#79B565" strokeWidth={14} fill="none" />{[[1560, -70, 2.3], [1500, 66, 2.4], [1400, -60, 2.1], [1330, 62, 1.9]].map(([y, r, z], i) => <g key={i} transform={`translate(438 ${y}) rotate(${r + Math.sin(t * 1.6 + i) * 3}) scale(${z})`}><Folha tom={i % 3} larga={0.7} /></g>)}</g>
      <g transform={`translate(${440 + tr * 5} 1050) rotate(${tr * 1.6})`}>{[45, 135, 225, 315].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M0 20 C-120 -40 -190 -190 -120 -262 C-70 -300 -30 -262 0 -232 C30 -262 70 -300 120 -262 C190 -190 120 -40 0 20 Z" fill="#FFDD4A" stroke="#A8700A" strokeWidth={6} strokeLinejoin="round" /><path d="M0 0 V-190 M-16 -30 Q-70 -110 -82 -200 M16 -30 Q70 -110 82 -200" stroke="#E9A91E" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
        <circle r={74} fill="#E58F14" opacity={0.6} /><circle r={lerp(26, 62, enche)} fill="#FFB02E" stroke="#fff" strokeWidth={6} /><ellipse cx={-16} cy={-18} rx={13} ry={8} fill="#fff" opacity={0.9} />{Array.from({ length: 8 }, (_, i) => { const A = i * 0.785 + 0.39; return <g key={i}><path d={`M${Math.cos(A) * 30} ${Math.sin(A) * 30} L${Math.cos(A) * 112} ${Math.sin(A) * 112}`} stroke="#C7D86A" strokeWidth={7} /><ellipse cx={Math.cos(A) * 116} cy={Math.sin(A) * 116} rx={18} ry={10} fill="#F29A2E" stroke="#8F4C10" strokeWidth={3} transform={`rotate(${(A * 180) / Math.PI + 90} ${Math.cos(A) * 116} ${Math.sin(A) * 116})`} /></g>; })}</g>
      {enche > 0 && Array.from({ length: 6 }, (_, i) => { const A = i * 1.047 + t * 0.4; return <path key={i} transform={`translate(${440 + Math.cos(A) * 330} ${1050 + Math.sin(A) * 330}) scale(${enche * (0.8 + 0.3 * Math.sin(t * 4 + i))})`} d="M0 -34 L9 -9 L34 0 L9 9 L0 34 L-9 9 L-34 0 L-9 -9 Z" fill="#FFF6D8" />; })}
      <g transform={`translate(${lerp(1250, 830, k) + Math.sin(t * 2.3) * 22} ${820 + Math.sin(t * 3.1) * 26})`}><g transform="translate(-60 20) rotate(150)"><Ondas t={t} alcance={300} n={4} /></g><Abelha t={t} /></g>
      <Etiqueta x={480} y={1600} k={mo(t, s + 0.3)} tam={54} cor="#A8541B">Sweeter nectar</Etiqueta>
    </Cam>
  );
};
/* 5. a voz chega à planta, e a marca na parede não sobe */
const Nada: Cena = ({ b, t, w }) => {
  const n = w('nobody') - 0.2;
  return (
    <Cam de={[500, 1180, 1.25]} a={[540, 1040, 1.0]} k={pr(t, b.t0, 2.4)} t={t}>
      <Lugar lugar="sala" t={t} />
      <rect x={880} y={620} width={130} height={770} rx={14} fill="url(#madeira)" stroke="#5E3418" strokeWidth={6} />{Array.from({ length: 23 }, (_, i) => <path key={i} d={`M880 ${1350 - i * 31} h${i % 4 ? 30 : 58}`} stroke="#5E3418" strokeWidth={6} />)}
      <g transform="translate(600 1600)"><NoVaso t={t} id="nd" s={1.2} /></g>
      <path d="M470 745 H1010" stroke="#D63A3A" strokeWidth={10} strokeDasharray="26 18" strokeLinecap="round" opacity={cl((t - n) * 3)} />
      <Balao x={250} y={790} k={mo(t, w('voice') - 0.3)}><Blabla t={t} /></Balao>
      <Etiqueta x={540} y={1700} k={mo(t, w('shown') - 0.1)} tam={54}>Not proven</Etiqueta>
    </Cam>
  );
};
/* 6. horas a falar: o relógio dispara e o bafo é só uma nuvenzinha */
export const Relogio: React.FC<{ v: number }> = ({ v }) => <g strokeLinecap="round"><circle cx={6} cy={12} r={178} fill="#1B0A1E" opacity={0.3} /><circle r={172} fill="#FFFDF4" stroke="#DE3F3F" strokeWidth={22} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -142 V-122" stroke="#3B1547" strokeWidth={i % 3 ? 7 : 13} transform={`rotate(${i * 30})`} />)}<path d="M0 0 V-76" stroke="#3B1547" strokeWidth={17} transform={`rotate(${v * 30})`} /><path d="M0 0 V-116" stroke="#3B1547" strokeWidth={10} transform={`rotate(${v * 360})`} /><circle r={14} fill="#DE3F3F" /></g>;
const Horas: Cena = ({ b, t, w }) => {
  const h = w('hours') - 0.8, v = 9 + 0.1 * (t - b.t0) + 5 * pr(t, h, 1.8);
  return (
    <Cam de={[330, 1100, 1.35]} a={[540, 1030, 1.0]} k={pr(t, h - 0.3, 1.3)} t={t}>
      <Lugar lugar="escritorio" t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#1A1244" opacity={0.45 * pr(t, h, 1.8)} />
      <g transform="translate(270 1230) scale(.84)"><Pessoa t={t} olhos={t > h + 1 ? 'fechados' : 'abertos'} abre={Math.abs(Math.sin(t * 9))} camisola={['#E2578F', '#7E1F4D']} /></g>
      <g transform="translate(820 1600)"><NoVaso t={t} id="hr" s={0.92} /></g>
      {[0, 1, 2, 3].map((i) => { const q = (t * 0.4 + i / 4) % 1; return <g key={i} transform={`translate(${lerp(330, 760, q)} ${1310 - Math.sin(q * Math.PI) * 130}) scale(${0.45 + q * 0.5})`} opacity={Math.sin(q * Math.PI)}><path d="M-80 30 A40 40 0 0 1 -62 -40 A56 56 0 0 1 44 -50 A44 44 0 0 1 78 32 Z" fill="#fff" stroke="#8FA9B8" strokeWidth={6} /><text textAnchor="middle" y={12} fontFamily="Jakarta" fontWeight={800} fontSize={46} fill="#3B5B6B">CO₂</text></g>; })}
      <g transform={`translate(440 700) scale(${mo(t, h - 0.1)}) rotate(${Math.sin(t * 30) * 2 * cl((t - h) * 2)})`}><Relogio v={v} /></g>
    </Cam>
  );
};
/* 7. quem conversa aproxima-se, e a planta está melhor */
const Olhos: React.FC<{ t: number; lx?: number; ly?: number }> = ({ t, lx = 0, ly = 0 }) => <g>{[-58, 58].map((x) => <g key={x} transform={`translate(${x} 0) scale(1 ${(t * 0.4) % 1 > 0.95 ? 0.1 : 1})`}><ellipse rx={50} ry={58} fill="#FFFDF6" stroke="#2A0A22" strokeWidth={8} /><circle cx={lx} cy={ly} r={26} fill="#2A0A22" /><circle cx={lx - 8} cy={ly - 9} r={9} fill="#fff" /></g>)}</g>;
const Atencao: Cena = ({ b, t, w }) => {
  const l = w('look') - 0.6, k = pr(t, l, 0.9);
  return (
    <Cam de={[540, 1030, 1.0]} a={[560, 1060, 1.16]} k={pr(t, l, 1.8)} t={t}>
      <Mesa modo="sol" t={t} cor={DAMASCO} parede="#C9688A" /><Raios t={t} k={0.5 + 0.5 * k} />
      <g transform="translate(700 1580)"><NoVaso t={t} id="at" s={1.12} murcha={lerp(0.28, 0, k)} /></g>
      <g transform={`translate(${lerp(150, 230, k)} ${lerp(1250, 1230, k)}) rotate(${5 * k}) scale(.84)`}><Pessoa t={t} olhos="abertos" camisola={['#3F9A98', '#134B4C']} abre={t < l ? Math.abs(Math.sin(t * 9)) : 0.5} /></g>
      <Balao x={300} y={760} w={280} k={mo(t, l - 0.1)}><g transform="translate(0 -6) scale(.84)"><Olhos t={t} lx={20} ly={12 + Math.sin(t * 2.4) * 10} /></g></Balao><Po t={t} />
    </Cam>
  );
};
/* 8. virar uma folha ao contrário, com a lupa: pulgões por baixo */
const Vira: Cena = ({ b, t, w }) => {
  const o = w('turn') - 0.2, k = pr(t, o, 0.8), lp = mo(t, w('check') - 0.5, 0.6), z = Math.cos(k * Math.PI), baixo = z < 0;
  const pulgao = (x: number, y: number, i: number) => <g key={i} transform={`translate(${x + Math.sin(t * 2 + i) * 4} ${y}) rotate(${i * 50})`} strokeLinecap="round"><path d="M-20 -8 l-13 -9 M-20 8 l-13 9 M0 -14 l-4 -15 M0 14 l-4 15 M16 -12 l12 -12 M16 12 l12 12" stroke="#4A3A10" strokeWidth={4} /><ellipse rx={24} ry={16} fill="#D9A62E" stroke="#4A3A10" strokeWidth={4} /><circle cx={22} r={9} fill="#7A5A14" /></g>;
  return (
    <Cam de={[540, 1010, 1.25]} a={[540, 1060, 1.0]} k={pr(t, b.t0, 2)} t={t}>
      <Lugar lugar="cozinha" t={t} /><g transform="translate(300 1610)" opacity={0.95}><NoVaso t={t} id="vi" s={0.98} /></g><circle cx={600} cy={1080} r={500} fill="url(#luz)" opacity={0.6} />
      <g transform="translate(330 1330) rotate(48)"><path d="M0 120 V0" stroke="#155038" strokeWidth={34} strokeLinecap="round" /><path d="M0 120 V0" stroke="#8CC777" strokeWidth={19} strokeLinecap="round" />
        <g transform={`scale(${z} 1)`}><path d="M0 0 C-190 -110 -180 -480 0 -720 C180 -480 190 -110 0 0 Z" fill={baixo ? '#A9D08A' : '#3F9150'} stroke="#155038" strokeWidth={9} strokeLinejoin="round" /><path d="M0 0 C190 -110 180 -480 0 -720 Z" fill="#155038" opacity={baixo ? 0.12 : 0.3} /><path d={`M0 -10 V-690 ${[130, 240, 350, 460].map((y) => `M0 ${-y} Q-60 ${-y - 50} -110 ${-y - 50} M0 ${-y} Q60 ${-y - 50} 110 ${-y - 50}`).join(' ')}`} stroke={baixo ? '#6FA45C' : '#D4EFB0'} strokeWidth={8} fill="none" strokeLinecap="round" />
          {baixo && [[-50, -260], [30, -310], [-20, -380], [60, -240], [-70, -340], [36, -430]].map(([x, y], i) => pulgao(x, y, i))}</g></g>
      {lp > 0 && <g transform={`translate(${lerp(1100, 610, lp)} ${lerp(1500, 1095, lp)})`}><path d="M128 128 L300 300" stroke="#3A1C2C" strokeWidth={56} strokeLinecap="round" /><path d="M150 150 L296 296" stroke="#E2578F" strokeWidth={36} strokeLinecap="round" /><circle r={170} fill="#E4F7FA" opacity={0.22} /><circle r={172} fill="none" stroke="#3A1C2C" strokeWidth={34} /><circle r={172} fill="none" stroke="#FFC94D" strokeWidth={20} /><path d="M-116 -50 Q-90 -110 -30 -124" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.85} /></g>}
      <Etiqueta x={540} y={1690} k={mo(t, w('pests') - 0.1)} tam={54} cor="#A8541B">Look underneath</Etiqueta>
    </Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, null, Vibra, Rato, Doce, Nada, Horas, Atencao, Vira, null, null, null];
export default cenas;
