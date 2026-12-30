// Artigo «how to increase humidity for houseplants», o vídeo do narrador. As peças (a calateia, o
// borrifador, o humidificador, o medidor) servem também o vídeo da planta: artigo-…-planta.tsx importa-as daqui.
import React from 'react';
import { Etiqueta, Po, Raios, Selo as SeloBase, cl, lerp, mo, pr, rng } from '../arte';
import { Lugar, VASOS, type PlantaPropria } from '../artigo';
import { Flora, mistura } from '../flora';
import { Cam, Guardar, Mesa, type Cena } from '../palco';
import { Vaso } from '../plantas';

export const Selo: React.FC<{ x: number; y: number; k: number; z?: number; tipo: 'sim' | 'nao' }> = ({ x, y, k, z = 1.3, tipo }) => <g transform={`translate(${x} ${y}) scale(${z})`}><SeloBase x={0} y={0} k={k} tipo={tipo} /></g>;
const FORMA = 'M0 0 C-66 -4 -104 -62 -88 -124 C-76 -172 -34 -204 0 -226 C34 -204 76 -172 88 -124 C104 -62 66 -4 0 0 Z';
/* a folha da calateia: redonda, verde-escura, com riscas prateadas; seca = bordas castanhas; verso = roxa por trás */
export const FolhaCal: React.FC<{ seca?: number; verso?: boolean; tom?: number }> = ({ seca = 0, verso, tom = 0 }) => {
  const f = verso ? '#8E4A78' : mistura(['#2F8150', '#276F49', '#3A8C54'][tom % 3], '#8C8A44', seca * 0.45), r = verso ? '#B9729F' : mistura('#D3EBC0', '#E6D79A', seca * 0.6), e = verso ? '#4D1F44' : '#123F31';
  return (
    <g strokeLinecap="round" strokeLinejoin="round"><defs><clipPath id="calf"><path d={FORMA} /></clipPath></defs>
      <path d={FORMA} fill={f} />
      <g clipPath="url(#calf)" fill="none">
        {[-1, 1].map((d) => [0, 1, 2, 3, 4, 5].map((k) => { const y = -20 - k * 33; return <path key={`${d}${k}`} d={`M${d * 5} ${y} Q${d * 46} ${y - 12} ${d * 96} ${y - 52}`} stroke={r} strokeWidth={verso ? 6 : 14 - k * 0.8} opacity={verso ? 0.6 : 0.92} />; }))}
        <path d="M0 0 C66 -4 104 -62 88 -124 C76 -172 34 -204 0 -226 Z" fill={e} opacity={0.2} />
        {seca > 0.05 && <><path d={FORMA} stroke="#8A5226" strokeWidth={62 * seca} strokeDasharray="46 9 70 5" /><path d={FORMA} stroke="#C98B45" strokeWidth={30 * seca} /></>}
      </g>
      <path d="M0 0 V-214" stroke={r} strokeWidth={7} fill="none" /><path d={FORMA} fill="none" stroke={seca > 0.3 && !verso ? '#5E3418' : e} strokeWidth={5} />
      {!verso && <path d="M-66 -70 C-70 -108 -56 -140 -34 -162" fill="none" stroke="#fff" strokeWidth={7} opacity={0.4} />}
    </g>
  );
};
/* raiz em 0,0, ~450 de alto */
export const Calatea: React.FC<{ t: number; murcha?: number; cresce?: number; seca?: number }> = ({ t, murcha: m = 0, cresce = 1, seca }) => {
  const r = rng(23), s = seca ?? cl(m * 1.1), fs = Array.from({ length: 13 }, (_, i) => ({ q: (((i * 5) % 13) / 12 - 0.5) * 2, a: r(), z: i / 12 }));
  return <g strokeLinecap="round">{fs.map(({ q, a, z }, i) => {
    const g = cl(cresce * 1.5 - (1 - z) * 0.3 - a * 0.2), H = (330 - Math.abs(q) * 90 - z * 130 + a * 40) * g, v = Math.sin(t * 1.2 + a * 6) * 1.6;
    return <g key={i} transform={`rotate(${q * (54 + m * 26) + v})`}><path d={`M0 0 Q${q * 30} ${-H * 0.55} 0 ${-H}`} fill="none" stroke="#4D1F44" strokeWidth={13} /><path d={`M0 0 Q${q * 30} ${-H * 0.55} 0 ${-H}`} fill="none" stroke="#A8628E" strokeWidth={6} />
      <g transform={`translate(0 ${-H + 6}) rotate(${q * 34 + (q < 0 ? -1 : 1) * m * 78 + Math.sin(t * 1.7 + a * 9) * 3}) scale(${(0.8 + a * 0.2) * g})`}><FolhaCal seca={s * (0.6 + a * 0.4)} verso={i < 4} tom={i} /></g></g>; })}</g>;
};
export const planta: PlantaPropria = ({ t, murcha, cresce }) => <Calatea t={t} murcha={murcha} cresce={cresce} />;
/* no vaso: a base em 0,0 */
export const NoVaso: React.FC<{ t: number; w?: number; h?: number; cor?: string; s?: number; id: string; murcha?: number; cresce?: number; seca?: number; flora?: React.ReactNode; cara?: React.ReactNode; liso?: boolean }> = ({ t, w = 290, h = 228, cor = 'rosa', s = 1, id, cara, flora, liso, ...p }) => (
  <g transform={`scale(${s})`}><g transform={`translate(0 ${-h + 8})`}>{flora ?? <Calatea t={t} {...p} />}</g><Vaso w={w} h={h} cor={VASOS[cor]} id={id} liso={liso || !!cara} />{cara && <g transform={`translate(0 ${-h * 0.42}) scale(${w / 440})`}>{cara}</g>}</g>
);
/* névoa macia que sobe de (x,y) e se espalha; dir: para que lado deriva */
export const Nevoa: React.FC<{ x: number; y: number; t: number; k: number; dir?: number; n?: number; alto?: number; r?: number }> = ({ x, y, t, k, dir = 1, n = 14, alto = 420, r = 60 }) => (
  <g><defs><radialGradient id="nev"><stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset=".45" stopColor="#F2FDFF" stopOpacity=".6" /><stop offset="1" stopColor="#EAFBFF" stopOpacity="0" /></radialGradient></defs>{Array.from({ length: n }, (_, i) => { const p = (t * 0.32 + i / n) % 1; return <circle key={i} cx={x + dir * p * p * 420 + Math.sin(p * 7 + i * 2) * 26} cy={y - Math.sin(p * 1.9) * alto} r={r * (0.6 + p * 2.5)} fill="url(#nev)" opacity={0.85 * k * cl(p * 8) * (1 - p)} />; })}</g>
);
/* o borrifador; o bico em 0,0, a apontar para a direita; aperta 0..1 */
export const Borrifador: React.FC<{ aperta?: number; cor?: string }> = ({ aperta = 0, cor = '#2F9AA0' }) => (
  <g strokeLinejoin="round" strokeLinecap="round"><path d="M-196 96 C-196 150 -256 170 -256 240 V452 Q-256 486 -222 486 H-66 Q-32 486 -32 452 V240 C-32 170 -92 150 -92 96 Z" fill="#DDF5F7" stroke="#2C6E7A" strokeWidth={6} /><path d="M-246 290 Q-196 274 -144 290 T-42 290 V448 Q-42 476 -70 476 H-218 Q-246 476 -246 448 Z" fill="url(#agua)" /><path d="M-226 250 V430" stroke="#fff" strokeWidth={13} opacity={0.75} /><path d="M-144 100 V440" stroke="#2C6E7A" strokeWidth={5} opacity={0.5} />
    <rect x={-206} y={52} width={124} height={56} rx={12} fill="#F2B33D" stroke="#8F4C10" strokeWidth={6} /><path d="M-220 -46 H-40 L-6 -22 V22 H-40 Q-70 26 -84 58 H-200 Q-240 10 -220 -46 Z" fill={cor} stroke="#134B4C" strokeWidth={6} /><rect x={-16} y={-24} width={26} height={48} rx={6} fill="#F2B33D" stroke="#8F4C10" strokeWidth={5} />
    <path d={`M-66 26 Q${-26 - aperta * 26} 60 ${-34 - aperta * 34} 130`} fill="none" stroke="#134B4C" strokeWidth={30} /><path d={`M-66 26 Q${-26 - aperta * 26} 60 ${-34 - aperta * 34} 130`} fill="none" stroke="#F2B33D" strokeWidth={19} /><path d="M-204 -28 H-70" stroke="#fff" strokeWidth={9} opacity={0.5} /></g>
);
/* o jato do borrifador a partir de 0,0; k 0..1 vai do bico ao fim */
export const Jato: React.FC<{ k: number; some?: number }> = ({ k, some = 0 }) => k <= 0 ? null : (
  <g opacity={1 - some}>{Array.from({ length: 46 }, (_, i) => { const a = ((i * 0.618) % 1 - 0.5) * 0.95, d = (60 + ((i * 97) % 330)) * k; return <circle key={i} cx={20 + Math.cos(a) * d} cy={Math.sin(a) * d - some * 60} r={(5 + (i % 4) * 3) * (1 - some * 0.6)} fill={i % 3 ? '#E9FBFF' : '#9FE3F0'} stroke="#6FC0D6" strokeWidth={1.5} />; })}</g>
);
/* o humidificador: base em 0,0, ~340 de alto; a saída em 0,-340 */
export const Humidificador: React.FC<{ t: number }> = ({ t }) => (
  <g strokeLinejoin="round" strokeLinecap="round"><ellipse cy={6} rx={190} ry={24} fill="url(#sombra)" /><path d="M-130 -60 C-150 -190 -96 -300 0 -340 C96 -300 150 -190 130 -60 Z" fill="#CFF1F6" stroke="#2C6E7A" strokeWidth={6} /><path d={`M-134 -120 Q-66 ${-136 + Math.sin(t * 2) * 6} 0 -120 T134 -120 L130 -60 H-130 Z`} fill="url(#agua)" />{[0, 1, 2, 3].map((i) => { const p = (t * 0.6 + i * 0.25) % 1; return <circle key={i} cx={-70 + i * 46} cy={-66 - p * 54} r={7} fill="#fff" opacity={0.8 * (1 - p)} />; })}
    <path d="M-142 -70 H142 L128 -10 Q0 14 -128 -10 Z" fill="url(#branco)" stroke="#7A6A58" strokeWidth={6} /><circle cy={-36} r={17} fill="#58C08A" stroke="#1F6B45" strokeWidth={5} /><rect x={-34} y={-362} width={68} height={34} rx={14} fill="url(#branco)" stroke="#7A6A58" strokeWidth={6} /><path d="M-92 -140 C-92 -210 -62 -262 -28 -290" fill="none" stroke="#fff" strokeWidth={14} opacity={0.85} /></g>
);
/* o medidor de humidade; centro em 0,0, raio 150; v 0..1 */
export const Medidor: React.FC<{ v: number; s?: number }> = ({ v, s = 1 }) => {
  const arco = (a: number, b: number) => { const p = (g: number) => `${Math.cos(g) * 108} ${Math.sin(g) * 108}`, A = Math.PI * (0.85 + a * 1.3), B = Math.PI * (0.85 + b * 1.3); return `M${p(A)} A108 108 0 0 1 ${p(B)}`; };
  return <g transform={`scale(${s})`} strokeLinecap="round"><circle cx={6} cy={14} r={156} fill="#1B0A1E" opacity={0.25} /><circle r={154} fill="#F2B33D" stroke="#8F4C10" strokeWidth={6} /><circle r={134} fill="#FFFDF4" stroke="#8F4C10" strokeWidth={4} /><g fill="none" strokeWidth={26} strokeLinecap="butt"><path d={arco(0, 0.34)} stroke="#E8894B" /><path d={arco(0.34, 0.68)} stroke="#58B07A" /><path d={arco(0.68, 1)} stroke="#3D9CC4" /></g>
    <path d="M0 40 C-22 64 -22 90 0 98 C22 90 22 64 0 40 Z" fill="url(#agua)" stroke="#2C86A8" strokeWidth={4} /><g transform={`rotate(${-117 + v * 234})`}><path d="M-9 14 L0 -98 L9 14 Z" fill="#C2303A" stroke="#6E1420" strokeWidth={3} strokeLinejoin="round" /></g><circle r={16} fill="#3B1547" /></g>;
};
/* a medalha do lugar no ranking */
const Medalha: React.FC<{ n: number; k: number }> = ({ n, k }) => {
  const c = ({ 5: ['#B9A9A0', '#6E5F58'], 4: ['#E0A070', '#8A4A22'], 3: ['#D98C4A', '#7E4014'], 2: ['#D5DEE6', '#66788A'], 1: ['#FFD04A', '#A8700A'] } as Record<number, string[]>)[n];
  return k <= 0 ? null : <g transform={`translate(190 650) scale(${k}) rotate(${(1 - k) * 40})`} strokeLinejoin="round"><path d="M-62 50 L-92 178 L-40 146 L0 186 L40 146 L92 178 L62 50 Z" fill="#D63A3A" stroke="#7E1420" strokeWidth={5} /><circle r={108} fill="#fff" /><circle r={94} fill={c[0]} stroke={c[1]} strokeWidth={6} /><text textAnchor="middle" y={37} fontFamily="Jakarta" fontWeight={800} fontSize={104} letterSpacing={-4} fill="#3A1430">#{n}</text></g>;
};
const Taca: React.FC = () => <g strokeLinejoin="round"><path d="M-60 -118 C-130 -130 -124 -30 -40 -34 M60 -118 C130 -130 124 -30 40 -34" fill="none" stroke="#A8700A" strokeWidth={20} /><path d="M-70 -140 H70 C70 -50 44 -10 0 -6 C-44 -10 -70 -50 -70 -140 Z" fill="url(#vidradoB)" stroke="#8F4C10" strokeWidth={6} /><path d="M-14 -8 H14 V34 H54 V62 H-54 V34 H-14 Z" fill="url(#vidrado)" stroke="#8F4C10" strokeWidth={6} /><path d="M-44 -120 C-44 -80 -34 -56 -22 -42" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} /></g>;

/* 0. o mostrador de inútil a génio por trás da calateia estaladiça; o ponteiro toca no génio e cai para o inútil (é aí que está o borrifador, na capa também) */
const Hook: Cena = ({ t, w }) => {
  const g = lerp(0.12, 0.9, pr(t, w('genius') - 0.5, 0.5) - mo(t, w('genius') + 0.08, 0.3)) + Math.sin(t * 9) * 0.03, seg = ['#D63A3A', '#F08A3C', '#F7C93E', '#8CC45A', '#2F9A5B'];
  return (
    <Cam de={[540, 1180, 1.35]} a={[540, 1030, 1]} k={pr(t, 0.2, 1.6)} t={t}><Mesa modo="tarde" t={t} cor={['#4F9FA6', '#3A858E', '#1C4B58']} parede="#7E4A7C" />
      <g transform="translate(540 1000)"><circle r={470} fill="url(#halo)" opacity={0.7} /><path d="M-430 24 A430 430 0 0 1 430 24 Z" fill="#FFF7E6" stroke="#3B1547" strokeWidth={9} strokeLinejoin="round" />
        {seg.map((c, i) => { const p = (k: number) => `${-Math.cos((k * Math.PI) / 5) * 345} ${-Math.sin((k * Math.PI) / 5) * 345}`; return <path key={c} d={`M${p(i + 0.03)} A345 345 0 0 1 ${p(i + 0.97)}`} fill="none" stroke={c} strokeWidth={112} />; })}
        <g transform={`rotate(${-90 + g * 180})`}><path d="M-15 0 L-15 -300 H-46 L0 -396 L46 -300 H15 V0 Z" fill="#3B1547" stroke="#fff" strokeWidth={7} strokeLinejoin="round" /></g></g>
      <g transform={`translate(540 1590) rotate(${Math.sin(t * 9) * 1.4})`}><NoVaso t={t} id="hk" s={0.98} murcha={0.3} seca={0.7} /></g>
      <Etiqueta x={215} y={1060} k={mo(t, w('useless') - 0.1)} tam={56} cor="#D63A3A">Useless</Etiqueta><Etiqueta x={865} y={1060} k={mo(t, w('genius') - 0.1)} tam={56} cor="#1F6B45">Genius</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 1. uma folha enorme: a borda seca à vista; por baixo a terra ainda escura */
const Bordas: Cena = ({ b, t, w }) => {
  const s = pr(t, b.t0 + 0.1, 1.4);
  return (
    <Cam de={[420, 860, 1.5]} a={[540, 1040, 1]} k={pr(t, w('soil') - 0.7, 1.1)} t={t}><Lugar lugar="sala" t={t} />
      <g strokeLinejoin="round"><ellipse cx={540} cy={1330} rx={450} ry={92} fill={VASOS.rosa[2]} stroke={VASOS.rosa[0]} strokeWidth={7} /><ellipse cx={540} cy={1338} rx={416} ry={72} fill="#33190F" />{Array.from({ length: 56 }, (_, k) => { const a = k * 2.4, q = Math.sqrt((k + 0.5) / 56); return <ellipse key={k} cx={540 + Math.cos(a) * q * 385} cy={1338 + Math.sin(a) * q * 60} rx={13} ry={7} fill={k % 4 === 0 ? '#7FC4D6' : k % 2 ? '#57331F' : '#1D0D07'} opacity={k % 4 === 0 ? 0.7 : 1} />; })}
        {[[430, 1235, 2.65, -11, 0.75], [770, 1245, 1.95, 16, 0.6]].map(([x, y, z, g, q], i) => <g key={i}><path d={`M${540 + (x - 540) * 0.4} 1352 Q${540 + (x - 540) * 0.6} 1290 ${x} ${y}`} fill="none" stroke="#4D1F44" strokeWidth={34} strokeLinecap="round" /><path d={`M${540 + (x - 540) * 0.4} 1352 Q${540 + (x - 540) * 0.6} 1290 ${x} ${y}`} fill="none" stroke="#A8628E" strokeWidth={18} strokeLinecap="round" /><g transform={`translate(${x} ${y}) rotate(${g + Math.sin(t * 1.3 + i) * 1.5}) scale(${z})`}><FolhaCal seca={0.12 + s * q} tom={i} /></g></g>)}<path d="M90 1330 C90 1450 990 1450 990 1330 L930 1760 H150 Z" fill={VASOS.rosa[1]} stroke={VASOS.rosa[0]} strokeWidth={7} /><path d="M160 1450 L196 1660" stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.45} /></g>
      <Etiqueta x={760} y={650} k={mo(t, w('crispy') - 0.1)} tam={56} cor="#A8541B">Crispy edges</Etiqueta><Etiqueta x={540} y={1560} k={mo(t, w('damp') - 0.1)} tam={56} cor="#1F6E8E">Soil still damp</Etiqueta>
    </Cam>
  );
};
/* 2. #5: o borrifo chega, evapora, e o relógio só andou uns minutos */
const Borrifa: Cena = ({ b, t, w }) => {
  const e = w('misting') - 0.35, k = pr(t, e, 0.5), some = pr(t, w('gone') - 0.4, 0.9), m = pr(t, w('water') - 0.2, 2.4);
  return (
    <Cam de={[380, 1000, 1.4]} a={[540, 1030, 1]} k={pr(t, b.t0 + 0.4, 1.8)} t={t}><Mesa modo="sol" t={t} cor={['#F9C98F', '#EFA765', '#B0662C']} parede="#6FA9A0" /><Raios t={t} />
      <g transform="translate(705 1560)"><NoVaso t={t} id="bo" s={0.88} murcha={0.25} seca={0.55} /></g>
      <g transform={`translate(${300 + 14 * Math.sin(cl((t - e) * 2) * Math.PI)} 1080)`}><Jato k={k} some={some} /><Borrifador aperta={cl(k * 2) - some} /></g>
      {some > 0 && some < 1 && <Nevoa x={640} y={960} t={t} k={1 - some} dir={0.3} />}
      <g transform={`translate(840 690) scale(${mo(t, w('water') - 0.3)})`} strokeLinecap="round"><circle r={128} fill="#FFFDF4" stroke="#3B1547" strokeWidth={13} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -106 V-92" transform={`rotate(${i * 30})`} stroke="#3B1547" strokeWidth={8} />)}<path d={`M0 0 L0 -96 A96 96 0 0 1 ${Math.sin(m * 1.05) * 96} ${-Math.cos(m * 1.05) * 96} Z`} fill="#F08A3C" opacity={0.65} /><path d="M0 0 V-88" transform={`rotate(${m * 60})`} stroke="#D63A3A" strokeWidth={11} /><path d="M0 0 L-46 -30" stroke="#3B1547" strokeWidth={13} /><circle r={11} fill="#3B1547" /></g>
      <Medalha n={5} k={mo(t, b.t0 + 0.1)} /><Etiqueta x={540} y={1665} k={mo(t, w('gone'))} tam={58} cor="#D63A3A">Gone in minutes</Etiqueta>
    </Cam>
  );
};
/* 3. #4: o prato de pedras, com um fiozinho de vapor; as pedras caem uma a uma */
const Pedras: Cena = ({ b, t, w }) => {
  const e = b.t0 + 0.3, ag = pr(t, w('wet') - 0.4, 0.8), pousa = mo(t, w('pebbles') + 0.1, 0.6), cor = ['#D8CFC2', '#A9B4BB', '#C9A98A', '#8E9AA0', '#E9E1D2'];
  return (
    <Cam de={[540, 1420, 1.6]} a={[540, 1040, 1]} k={pr(t, w('pebbles') - 0.1, 1.3)} t={t}><Lugar lugar="cozinha" t={t} />
      <ellipse cx={540} cy={1612} rx={460} ry={40} fill="url(#sombra)" /><ellipse cx={540} cy={1490} rx={380} ry={62} fill="#1B525B" /><ellipse cx={540} cy={1500} rx={356 * ag} ry={50 * ag} fill="url(#agua)" />
      {Array.from({ length: 40 }, (_, i) => { const a = i * 2.4, q = Math.sqrt((i + 0.5) / 40), p = pr(t, e + i * 0.022, 0.4); return p <= 0 ? null : <g key={i} transform={`translate(${540 + Math.cos(a) * q * 326} ${1484 + Math.sin(a) * q * 40 - (1 - p) * 700}) rotate(${i * 37 % 40 - 20})`}><ellipse rx={36} ry={24} fill={cor[i % 5]} stroke="#4E565C" strokeWidth={4} /><ellipse cx={-10} cy={-9} rx={12} ry={5} fill="#fff" opacity={0.7} /></g>; })}
      <g transform={`translate(540 ${lerp(700, 1478, pousa)})`} opacity={cl(pousa * 5)}><NoVaso t={t} id="pd" s={0.94} murcha={0.2} seca={0.4} /></g>
      <path d="M150 1490 C150 1590 930 1590 930 1490 L880 1586 Q540 1650 200 1586 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} strokeLinejoin="round" /><path d="M206 1550 Q300 1590 420 1600" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
      {[0, 1, 2, 3].map((i) => { const p = (t * 0.4 + i * 0.25) % 1; return <path key={i} d={`M${230 + i * 206} ${1450 - p * 130} q20 -26 0 -52 t0 -52`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.75 * ag * Math.sin(p * Math.PI)} />; })}
      <Medalha n={4} k={mo(t, b.t0 + 0.1)} /><Etiqueta x={540} y={1690} k={mo(t, w('little') - 0.1)} tam={56} cor="#A8541B">Just a little</Etiqueta>
    </Cam>
  );
};
export const Vizinhas: React.FC<{ t: number; k: (i: number) => number; id: string; liso?: boolean }> = ({ t, k, id, liso }) => (
  <g><g transform={`translate(${lerp(-300, 225, k(0))} 1500)`}><NoVaso t={t} id={`${id}a`} liso={liso} cor="azul" s={0.82} flora={<Flora cfg={{ forma: 'palmeira', nome: '' }} t={t} />} /></g><g transform={`translate(${lerp(1400, 862, k(1))} 1500)`}><NoVaso t={t + 3} id={`${id}b`} liso={liso} cor="lilas" s={0.84} flora={<Flora cfg={{ forma: 'folhagem', nome: 'monstera' }} t={t + 3} />} /></g></g>
);
/* 4. #3: as vizinhas chegam-se, e as gotas passam de folha em folha */
const Grupo: Cena = ({ b, t, w }) => {
  const s = pr(t, w('share') - 0.3, 0.7);
  return (
    <Cam de={[540, 1200, 1.3]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.1, 1.6)} t={t}><Lugar lugar="sala" t={t} /><Raios t={t} k={0.7} />
      <Vizinhas t={t} id="gr" k={(i) => mo(t, b.t0 + 0.15 + i * 0.2, 0.7)} /><g transform="translate(540 1600)"><NoVaso t={t} id="grc" s={0.96} seca={0.22} /></g>
      <Nevoa x={300} y={1180} t={t} k={s} dir={0.6} /><Nevoa x={780} y={1180} t={t + 1} k={s} dir={-0.6} />
      {Array.from({ length: 9 }, (_, i) => { const p = (t * 0.45 + i / 9) % 1, d = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${540 + d * lerp(330, 40, p)} ${1000 - Math.sin(p * Math.PI) * 190 - (i % 3) * 40}) scale(${1.25 * s})`} d="M0 -26 C12 -8 18 2 18 11 A18 18 0 0 1 -18 11 C-18 2 -12 -8 0 -26 Z" fill="url(#agua)" stroke="#2C86A8" strokeWidth={3} opacity={Math.sin(p * Math.PI)} />; })}
      <Medalha n={3} k={mo(t, b.t0 + 0.1)} /><Etiqueta x={540} y={1690} k={mo(t, w('free') - 0.1)} tam={58} cor="#1F6B45">Free!</Etiqueta>
    </Cam>
  );
};
/* a casa de banho com janela: luz, vapor da banheira; serve também a fala de partilha */
const Banheiro: React.FC<{ t: number; vapor: number; children?: React.ReactNode }> = ({ t, vapor, children }) => (
  <g><Lugar lugar="casa-de-banho" t={t} /><g strokeLinejoin="round"><rect x={70} y={530} width={440} height={560} rx={16} fill="url(#caixilho)" stroke="#8A7460" strokeWidth={6} /><rect x={100} y={560} width={380} height={500} fill="#BFE8F2" /><circle cx={360} cy={680} r={210} fill="url(#luz)" /><path d="M100 1060 V930 Q200 850 300 930 T480 910 V1060 Z" fill="#8CC79A" /><path d="M290 560 V1060 M100 800 H480" stroke="#F4E6CE" strokeWidth={18} /><path d="M100 560 L480 560 L980 1700 L300 1700 Z" fill="url(#raio)" opacity={0.9} /></g>
    <g strokeLinejoin="round"><path d="M620 1290 H1240 V1560 Q1240 1640 1150 1640 H720 Q620 1640 620 1500 Z" fill="url(#branco)" stroke="#8A7460" strokeWidth={6} /><rect x={590} y={1262} width={700} height={48} rx={24} fill="#fff" stroke="#8A7460" strokeWidth={6} />{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={660 + i * 48} cy={1254 - (i % 3) * 20 + Math.sin(t * 2 + i) * 4} r={34 + (i % 3) * 9} fill="#F4FCFF" stroke="#A9D3E2" strokeWidth={4} />)}</g>
    <Nevoa x={820} y={1200} t={t} k={vapor * 1.1} dir={-0.8} n={18} alto={560} r={80} />{children}</g>
);
const Banho: Cena = ({ b, t, w }) => (
  <Cam de={[330, 830, 1.5]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.4, 1.9)} t={t}><Banheiro t={t} vapor={pr(t, w('even') - 0.8, 1)}><g transform={`translate(385 1600)`}><NoVaso t={t} id="bn" s={1} seca={0.08} cresce={lerp(0.85, 1, pr(t, b.t0, 2))} /></g></Banheiro><Po t={t} />
    <g transform="translate(700 60)"><Medalha n={2} k={mo(t, b.t0 + 0.1)} /></g><Etiqueta x={540} y={1690} k={mo(t, w('humid') - 0.2)} tam={56} cor="#1F6E8E">Bright and humid</Etiqueta></Cam>
);
const Partilha: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1040, 1.08]} a={[500, 1080, 1.16]} k={pr(t, b.t0, 2.4)} t={t}><Banheiro t={t} vapor={1}><g transform="translate(385 1600)"><NoVaso t={t} id="bn" s={1} seca={0.08} /></g></Banheiro>
    <g transform={`translate(${lerp(1300, 800, mo(t, b.t0 + 0.1, 0.6))} 700) rotate(-6) scale(.62)`}><g transform="translate(120 0)"><Jato k={cl(((t - b.t0) % 0.9) * 2.4)} some={cl(((t - b.t0) % 0.9) * 2.4 - 1)} /></g><Borrifador aperta={cl(Math.sin(t * 7))} /></g>
    <g transform="translate(790 1130) scale(1.25)"><Guardar x={0} y={0} t={t} em={w('send')} tipo="enviar" /></g></Cam>
);
/* 7. #1: o humidificador no pódio, a névoa a envolver a calateia, a taça */
const Vence: Cena = ({ b, t, w }) => {
  const e = w('humidifier') - 0.35, k = mo(t, e, 0.6), n = pr(t, e + 0.3, 0.9);
  return (
    <Cam de={[300, 1280, 1.5]} a={[540, 1040, 1]} k={pr(t, e, 1.2)} t={t}><Mesa modo="tarde" t={t} cor={['#F08E9E', '#E2707F', '#8E2F4C']} parede="#3D8A8E" /><circle cx={320} cy={1150} r={560 * cl(k)} fill="url(#halo)" opacity={0.8} />
      {k > 0 && Array.from({ length: 12 }, (_, i) => <path key={i} d="M-26 0 L0 -900 L26 0 Z" transform={`translate(320 1200) rotate(${i * 30 + t * 9})`} fill="#FFE9A8" opacity={0.16} />)}
      <g transform="translate(745 1590)"><NoVaso t={t} id="vc" s={0.88} seca={lerp(0.35, 0.02, n)} cresce={lerp(0.88, 1, n)} /></g>
      <path d="M130 1470 H510 L530 1600 H110 Z" fill="#FFC94D" stroke="#8F4C10" strokeWidth={6} strokeLinejoin="round" /><text x={320} y={1572} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={90} fill="#3A1430">#1</text>
      <g transform={`translate(320 ${lerp(900, 1470, cl(k, 0, 1))}) scale(${cl(k * 3)})`}><Humidificador t={t} /></g><Nevoa x={320} y={1105} t={t} k={n * 1.5} dir={1.1} n={20} alto={300} r={74} />
      <g transform={`translate(850 700) scale(${1.1 * mo(t, e + 0.35)}) rotate(${Math.sin(t * 3) * 5})`}><Taca /></g>
      {[0, 1, 2].map((i) => <path key={i} d="M0 -30 L8 -8 L30 0 L8 8 L0 30 L-8 8 L-30 0 L-8 -8 Z" fill="#fff" stroke="#6FC0D6" strokeWidth={3} transform={`translate(${190 + i * 130} ${1380 - (i % 2) * 130}) scale(${mo(t, w('clean') - 0.1 + i * 0.12) * (1 + 0.15 * Math.sin(t * 6 + i))})`} />)}
      <Etiqueta x={540} y={1690} k={mo(t, w('clean') - 0.2)} tam={56} cor="#1F6B45">Close and clean</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 8. o medidor ao lado da planta: o ponteiro sobe até ao verde */
const Mede: Cena = ({ b, t, w }) => {
  const v = lerp(0.05, 0.5, mo(t, w('check'), 1.4)) + Math.sin(t * 5) * 0.012;
  return (
    <Cam de={[740, 1200, 1.55]} a={[540, 1040, 1]} k={pr(t, w('meter') - 0.4, 1.3)} t={t}><Lugar lugar="escritorio" t={t} /><Raios t={t} k={0.6} />
      <g transform="translate(310 1590)"><NoVaso t={t} id="md" s={0.94} seca={0.06} /></g>
      <path d="M660 1590 L700 1440 H840 L880 1590 Z" fill="url(#madeira)" stroke="#5E3418" strokeWidth={6} strokeLinejoin="round" /><g transform="translate(770 1270)"><Medidor v={v} s={1.38} /></g>
      <Selo x={930} y={1030} k={mo(t, w('fine') - 0.1)} tipo="sim" /><Etiqueta x={540} y={1690} k={mo(t, w('meter') - 0.1)} tam={56} cor="#1F6E8E">Check your air first</Etiqueta><Po t={t} />
    </Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, Bordas, Borrifa, Pedras, Grupo, Banho, Partilha, Vence, Mede, null, null];
export default cenas;
