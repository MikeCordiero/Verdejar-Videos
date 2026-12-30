// «Never rub olive oil into your dry, flaky skin!»: a girassol conta, na 1.ª pessoa.
import React from 'react';
import { Etiqueta, Gata, Po, Raios, Selo as SeloBase, Tampo, cl, lerp, mo, pr, rng } from '../arte';
import { Cara, Folha, Pessoa, Vaso, boca } from '../plantas';
import { AMEIXA, Azulejo, Cam, Fundo, Guardar, Mesa, Painel, Seguir, type Cena, type PropsCena } from '../palco';

const MAR: [string, string, string] = ['#2F8F96', '#257A84', '#124A56'];
const VERDE_VASO: [string, string, string] = ['#1C565F', '#77C6C2', '#2E7F86'];

/* o selo em grande: a escala vai por fora, para a cruz não rodar */
const Selo: React.FC<{ x: number; y: number; k: number; z?: number; tipo: 'sim' | 'nao' }> = ({ x, y, k, z = 1, tipo }) => <g transform={`translate(${x} ${y}) scale(${z})`}><SeloBase x={0} y={0} k={k} tipo={tipo} /></g>;
/* a cabeça do girassol (centro em 0,0; ~290 de raio), com a cara no disco */
const Cabeca: React.FC<{ t: number; cara?: React.ReactNode }> = ({ t, cara }) => (
  <g strokeLinejoin="round">
    {[0, 1].map((f) => Array.from({ length: 19 }, (_, i) => <g key={`${f}${i}`} transform={`rotate(${i * 18.95 + f * 9.5 + Math.sin(t * 1.3 + i) * 1.2})`}>
      <path d={`M-30 -130 C-58 -196 -34 -262 0 ${f ? -276 : -296} C34 -262 58 -196 30 -130 Z`} fill={f ? '#FFC928' : '#F09A1A'} stroke="#A85E08" strokeWidth={4} />
      <path d="M0 -140 V-252 M-14 -146 Q-24 -196 -12 -232" stroke={f ? '#FFF0A0' : '#FFC95A'} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} /></g>))}
    <circle r={166} fill="#5A2D12" stroke="#33170A" strokeWidth={6} />
    {Array.from({ length: 74 }, (_, i) => { const a = i * 2.39996, d = 128 + (i % 3) * 13; return <ellipse key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} rx={8} ry={5} fill={i % 2 ? '#A8662A' : '#2A1208'} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * d} ${Math.sin(a) * d})`} />; })}
    <circle r={120} fill="#E0A052" /><ellipse cx={-30} cy={-44} rx={74} ry={54} fill="#F3C27C" opacity={0.6} />
    {cara}
  </g>
);
/* a girassol no vaso: a base em 0,0, ~900 de alto */
const Girassol: React.FC<{ t: number; b?: PropsCena['b']; s?: number; humor?: 'feliz' | 'preocupada' | 'pisca'; olha?: [number, number]; vaso?: boolean; id?: string }> = ({ t, b, s = 1, humor, olha, vaso = true, id = 'vg' }) => (
  <g transform={`scale(${s})`}>
    <g transform={`translate(0 ${vaso ? -190 : 0}) rotate(${Math.sin(t * 1.1) * 1.4})`}>
      <path d="M0 0 C-22 -140 18 -260 0 -400" stroke="#1F5B3F" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M-3 0 C-25 -140 15 -260 -3 -400" stroke="#6FAE58" strokeWidth={20} fill="none" strokeLinecap="round" />
      {[[-1, -90, 2.1], [1, -140, 2], [-1, -30, 1.6], [1, -50, 1.7]].map(([d, y, z], i) => <g key={i} transform={`translate(${d * 4} ${y}) rotate(${d * 66 + Math.sin(t * 1.6 + i) * 4}) scale(${z})`}><Folha tom={i % 3} larga={1.25} /></g>)}
      <g transform={`translate(0 -470) rotate(${Math.sin(t * 1.7) * 3})`}><Cabeca t={t} cara={<g transform="translate(0 6)"><Cara t={t} s={0.8} abre={b ? boca(b, t) : 0} humor={humor} olha={olha} /></g>} /></g>
    </g>
    {vaso && <Vaso w={270} h={200} cor={VERDE_VASO} id={id} />}
  </g>
);
/* o azeite: garrafa alta, verde; a base em 0,0, o gargalo em 0,-430 */
const Azeite: React.FC<{ nivel?: number }> = () => (
  <g strokeLinejoin="round"><ellipse cy={2} rx={110} ry={18} fill="url(#sombra)" />
    <path d="M-86 0 V-230 C-86 -290 -32 -296 -32 -350 V-410 H32 V-350 C32 -296 86 -290 86 -230 V0 Q0 14 -86 0 Z" fill="#6E8F2C" stroke="#2C3F10" strokeWidth={6} />
    <path d="M-72 -8 V-222 C-60 -250 60 -250 72 -222 V-8 Q0 4 -72 -8 Z" fill="#B9C43A" opacity={0.75} />
    <rect x={-40} y={-436} width={80} height={36} rx={9} fill="#D6A24E" stroke="#5E3A12" strokeWidth={5} />
    <path d="M-86 -186 Q0 -172 86 -186 V-54 Q0 -40 -86 -54 Z" fill="#FFF6DC" stroke="#2C3F10" strokeWidth={4} />
    <g transform="translate(0 -122)"><path d="M-56 26 Q0 -34 56 -26" stroke="#4B6A22" strokeWidth={6} fill="none" strokeLinecap="round" />{[[-24, -14, -50], [20, -36, -20], [30, 0, 60]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={24} ry={8} fill="#7FA33A" transform={`rotate(${r} ${x} ${y})`} />)}<ellipse cx={-4} cy={18} rx={18} ry={23} fill="#5C7A22" stroke="#2C3F10" strokeWidth={4} /><ellipse cx={-10} cy={10} rx={4} ry={7} fill="#DCEB9A" /></g>
    <path d="M-66 -226 C-62 -262 -18 -276 -18 -340" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);
/* o óleo de girassol: frasco dourado com rolha; a etiqueta leva o texto */
const Oleo: React.FC<{ txt?: [string, string]; faixa?: string }> = ({ txt, faixa = '#1F6B45' }) => (
  <g strokeLinejoin="round"><ellipse cy={2} rx={130} ry={20} fill="url(#sombra)" />
    <path d="M-110 -8 V-250 C-110 -300 -40 -300 -40 -346 V-380 H40 V-346 C40 -300 110 -300 110 -250 V-8 Q0 12 -110 -8 Z" fill="url(#vidradoB)" stroke="#8F4C10" strokeWidth={6} />
    <rect x={-46} y={-432} width={92} height={62} rx={12} fill="#F6EBD4" stroke="#8F6A3A" strokeWidth={5} />
    <path d="M-110 -232 H110 V-40 Q0 -26 -110 -40 Z" fill="#FFF9E8" stroke="#8F4C10" strokeWidth={4} />
    <g transform={`translate(0 ${txt ? -196 : -132}) scale(${txt ? 0.13 : 0.25})`}><Cabeca t={0} /></g>
    {txt && <g><rect x={-108} y={-150} width={216} height={96} fill={faixa} />{txt.map((l, i) => <text key={l} y={-112 + i * 42} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={40} fill="#fff">{l}</text>)}</g>}
    <path d="M-88 -244 C-84 -276 -30 -286 -26 -330" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.75} />
  </g>
);
const Gota: React.FC<{ x: number; y: number; k?: number; cor?: 'oliva' | 'sol' | 'agua' }> = ({ x, y, k = 1, cor = 'sol' }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M0 -44 C24 -14 34 4 34 20 C34 40 18 50 0 50 C-18 50 -34 40 -34 20 C-34 4 -24 -14 0 -44 Z" fill={cor === 'agua' ? 'url(#agua)' : cor === 'sol' ? '#FFC93A' : '#A9B52E'} stroke={cor === 'agua' ? '#1F6E8E' : cor === 'sol' ? '#A8660F' : '#4C5A12'} strokeWidth={4.5} /><path d="M-16 20 Q-15 4 -5 -8" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.85} /></g>
);
/* antebraço e mão, da esquerda para a direita; o pulso em 0,0. seca: 0..1 (manchas e escamas) */
const Braco: React.FC<{ seca?: number; brilho?: number }> = ({ seca = 0, brilho = 0 }) => {
  const dedos = [['M210 -34 Q330 -72 420 -46', 48], ['M224 -6 Q350 -22 446 6', 50], ['M218 26 Q340 26 424 54', 47], ['M196 54 Q290 66 364 92', 41]] as [string, number][];
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {dedos.map(([d, w]) => <g key={d}><path d={d} stroke="#6E3A22" strokeWidth={w + 10} fill="none" /><path d={d} stroke="#C07B50" strokeWidth={w} fill="none" /></g>)}
      <path d="M-900 -170 C-560 -180 -260 -110 0 -72 C90 -84 170 -78 236 -54 C262 0 250 56 206 82 C130 104 60 88 0 74 C-260 112 -560 168 -900 170 Z" fill="url(#pele)" stroke="#6E3A22" strokeWidth={5} />
      <path d="M60 -66 Q130 -132 230 -126" stroke="#6E3A22" strokeWidth={58} fill="none" /><path d="M60 -64 Q130 -130 230 -126" stroke="#C98456" strokeWidth={48} fill="none" />
      <path d="M-860 -128 C-540 -136 -260 -76 -30 -44" stroke="#F0BE96" strokeWidth={15} fill="none" opacity={0.65} />
      <g opacity={seca}>{[[-150, -4, 84, 36], [-360, 20, 116, 48], [-590, -30, 96, 44], [90, 8, 60, 28]].map(([x, y, a, c], i) => <g key={i}><ellipse cx={x} cy={y} rx={a} ry={c} fill="#E4705E" opacity={0.6} />{Array.from({ length: 9 }, (_, j) => { const q = j * 2.4, d = Math.sqrt((j + 0.5) / 9); return <path key={j} d="M-13 5 L-3 -9 L14 -5 L8 8 Z" fill="#FFE9D6" stroke="#B26A4C" strokeWidth={2.5} transform={`translate(${x + Math.cos(q) * d * a * 0.85} ${y + Math.sin(q) * d * c * 0.8}) rotate(${j * 47})`} />; })}</g>)}</g>
      <g opacity={brilho}><path d="M-640 -40 C-420 -60 -230 -20 -60 0" stroke="#FFE9A8" strokeWidth={42} fill="none" opacity={0.55} /><path d="M-600 -56 C-420 -70 -260 -40 -120 -22" stroke="#fff" strokeWidth={11} fill="none" opacity={0.9} /></g>
    </g>
  );
};
/* o muro da pele: tijolos (células) presos com massa (gorduras). fraco 0..1; monta: quantas filas já caíram */
const Muro: React.FC<{ t: number; fraco?: number; monta?: number; ouro?: number; y0?: number }> = ({ t, fraco = 0, monta = 9, ouro = 0, y0 = 800 }) => {
  const r = rng(9), out: React.ReactNode[] = [];
  for (let l = 6; l >= 0; l--) for (let c = -1; c < 6; c++) {
    const a = r(), z = r(), k = cl(monta - (6 - l) - a * 0.4), f = fraco * (l < 4 ? 1 - l * 0.2 : 0.15);
    if (k <= 0) continue;
    out.push(<g key={`${l}${c}`} transform={`translate(${c * 232 + (l % 2) * 116 + 40 + (z - 0.5) * 56 * f} ${y0 + 62 + l * 132 - (1 - k) * (1 - k) * 700 + (a - 0.5) * 30 * f}) rotate(${(a - 0.5) * 26 * f + Math.sin(t * 5 + a * 9) * f * 1.4})`}>
      <rect x={-102} y={-52} width={204} height={104} rx={30} fill={['#F2A58E', '#EC957F', '#F7B7A0'][Math.floor(z * 3)]} stroke="#8C3F3A" strokeWidth={5} /><rect x={-102} y={-52} width={204} height={104} rx={30} fill="#D9342E" opacity={0.42 * f} />
      <path d="M-76 -28 Q-40 -40 26 -38" stroke="#FFE3D6" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.8} /><ellipse cx={12} cy={8} rx={27} ry={18} fill="#C9616A" stroke="#8C3F3A" strokeWidth={3.5} /></g>);
  }
  return <g><rect x={-400} y={y0} width={1880} height={1700} fill="#5A2030" /><rect x={-400} y={y0} width={1880} height={1700} fill={ouro ? '#FFC93A' : '#F2D58E'} opacity={cl((monta - 4) / 2) * (1 - fraco * 0.92)} />{out}</g>;
};

/* 0. o azeite a cair no braço seco; a girassol manda parar */
const Hook: Cena = ({ b, t, w }) => {
  const c = pr(t, 0.15, 0.5), p = w('dry'), n = mo(t, p, 0.4);
  return (
    <Cam de={[640, 1250, 1.6]} a={[540, 1010, 1.02]} k={pr(t, 0.5, 1.5)} t={t}>
      <Mesa modo="sol" t={t} cor={MAR} parede="#2A6F7C" /><Raios t={t} />
      <g transform="translate(300 1440)"><Girassol t={t} b={b} s={1.02} humor="preocupada" olha={[0.9, 0.3]} /></g>
      {t < p + 0.5 && <path d={`M770 880 C752 1000 700 1180 ${694 + Math.sin(t * 12) * 3} ${lerp(900, 1484, c)}`} stroke="#A9B52E" strokeWidth={22} strokeLinecap="round" fill="none" />}
      <g transform="translate(680 1545) scale(.86)"><Braco seca={1} /></g>
      <ellipse cx={690} cy={1484} rx={100 * c} ry={20 * c} fill="#B9C43A" stroke="#6F7D1C" strokeWidth={4} opacity={0.9} />
      <g transform={`translate(${900 + n * 20} 730) rotate(${-146 + n * 10}) translate(0 215)`}><Azeite /></g>
      <Selo x={880} y={800} k={n} z={1.5} tipo="nao" /><Po t={t} />
    </Cam>
  );
};
/* 1. parece macio, mas o muro racha por baixo; o frasco dela aparece */
const Prazer: Cena = ({ b, t, w }) => {
  const l = mo(t, b.t0 + 0.2), f = pr(t, w('leave') - 0.2, 0.9), g = mo(t, w('my') - 0.1);
  return (
    <Cam de={[620, 900, 1.2]} a={[540, 1030, 1]} k={pr(t, w('weaker'), 1.4)} t={t}>
      <Fundo id="o1" c={['#FFD9A0', '#F08E6A', '#A33A55']} /><Tampo y={1500} />
      <defs><clipPath id="o1c"><circle r={236} /></clipPath></defs>
      <g transform={`translate(760 790) scale(${l})`}><circle r={262} fill="#FFF7E6" stroke="#5A2030" strokeWidth={6} /><g clipPath="url(#o1c)"><g transform="scale(.62) translate(-540 -1130)"><Muro t={t} fraco={f} /></g><rect x={-260} y={-260} width={520} height={134} fill="#FBE3C4" /><path d="M-260 -140 H260" stroke="#B9C43A" strokeWidth={26} /></g></g>
      <g transform="translate(330 1580)"><Girassol t={t} b={b} s={1.08} humor={t < w("i'm") - 0.2 ? 'preocupada' : 'feliz'} olha={[t < w("i'm") - 0.2 ? 0.8 : 0, t < w("i'm") - 0.2 ? -0.6 : 0]} /></g>
      <g transform={`translate(790 1590) scale(${g * 1.18}) rotate(${Math.sin(t * 2.4) * 2})`}><circle cy={-190} r={300} fill="url(#halo)" /><Oleo /></g>
    </Cam>
  );
};
/* 2. da cara para dentro da pele: o muro monta-se fila a fila */
const Parede: Cena = ({ b, t, w }) => {
  const z = w('brick') - 0.55, m = lerp(0, 8.2, cl((t - z) / 1.5));
  if (t < z) return (
    <Cam de={[540, 1050, 1]} a={[440, 1080, 1.9]} k={pr(t, b.t0 + 0.1, z - b.t0 - 0.05)} t={t}><Fundo id="o2a" c={['#9ADBD0', '#3F9FA3', '#164F63']} />
      <g transform="translate(540 1050) scale(1.15)"><Pessoa t={t} olhos="abertos" estilo="liso" camisola={['#FFC93A', '#A8660F']} /></g>
      <g transform="translate(428 1108)"><circle r={78} fill="#FFF6D8" opacity={0.35} /><circle r={78} fill="none" stroke="#FFF6D8" strokeWidth={11} /><path d="M-55 56 L-120 122" stroke="#5E3418" strokeWidth={26} strokeLinecap="round" /></g></Cam>
  );
  return (
    <Cam de={[540, 1250, 1.3]} a={[540, 1030, 1]} k={pr(t, z, 1.9)} t={t}>
      <Fundo id="o2" c={['#BDEBE4', '#5FB9BE', '#1F6577']} /><Muro t={t} monta={m} />
      <g transform={`translate(${lerp(1400, 810, pr(t, z + 0.9, 0.7))} 812)`}><Girassol t={t} b={b} s={0.46} vaso={false} olha={[-0.7, 0.8]} /></g>
      <Etiqueta x={380} y={1130} k={mo(t, w('bricks'))} tam={62} cor="#8C2F4A">Cells</Etiqueta>
      <g opacity={cl((t - w('fats') + 0.1) * 6)}><path d="M-300 1192 H1400 M-300 1324 H1400" stroke="#FFF3B0" strokeWidth={24} opacity={0.6 + 0.4 * Math.sin(t * 7)} /></g>
      <Etiqueta x={640} y={1390} k={mo(t, w('fats'))} tam={62} cor="#A8660F">Natural fats</Etiqueta>
    </Cam>
  );
};
/* 3. o azeite entra: a massa desfaz-se, os tijolos soltam-se, a água foge */
const Fraco: Cena = ({ b, t, w }) => {
  const f = pr(t, w('loosen') - 0.4, 1.6), red = pr(t, w('leave') - 0.1, 0.8);
  return (
    <Cam de={[540, 760, 1.25]} a={[540, 1060, 1]} k={pr(t, w('after') - 0.3, 1.6)} t={t}>
      <Fundo id="o3" c={['#F7E7A8', '#D2B65A', '#7D6424']} /><Muro t={t} fraco={f} y0={900} />
      <path d={`M-300 902 Q300 ${880 + Math.sin(t * 2) * 8} 540 896 T1400 900`} stroke="#A9B52E" strokeWidth={34 * pr(t, b.t0 + 0.3, 1)} fill="none" opacity={0.92} />
      <path d={`M584 700 C566 780 562 830 ${560 + Math.sin(t * 11) * 3} 892`} stroke="#A9B52E" strokeWidth={20} strokeLinecap="round" fill="none" opacity={cl((w('after') + 0.4 - t) * 4)} />
      <g transform={`translate(${lerp(760, 1500, pr(t, w('after') + 0.2, 0.7))} 560) rotate(-128) translate(0 190) scale(.92)`}><Azeite /></g>
      {Array.from({ length: 11 }, (_, i) => { const q = (t * 0.42 + i * 0.137) % 1; return <Gota key={i} x={110 + ((i * 197) % 880)} y={930 + q * 640} k={0.62 * Math.sin(q * Math.PI)} cor="oliva" />; })}
      {f > 0.3 && Array.from({ length: 7 }, (_, i) => { const q = (t * 0.5 + i / 7) % 1; return <Gota key={i} x={160 + i * 128 + Math.sin(q * 7 + i) * 20} y={1240 - q * 620} k={0.95 * Math.sin(q * Math.PI) * f} cor="agua" />; })}
      <rect x={-400} y={900} width={1880} height={1700} fill="#E4281E" opacity={0.24 * red * (0.75 + 0.25 * Math.sin(t * 5))} />
      <Etiqueta x={330} y={720} k={mo(t, w("oleic")) * cl((w("after") + 0.4 - t) * 6)} tam={62} cor="#5C6B16">Oleic acid</Etiqueta>
      <g transform={`translate(230 906) translate(0 ${(1 - pr(t, w('after') + 0.3, 0.6)) * 900})`}><Girassol t={t} b={b} s={0.42} vaso={false} humor="preocupada" olha={[0.7, 0.8]} /></g>
    </Cam>
  );
};
/* 4. no campo: a gota dela, com o ácido linoleico lá dentro */
const Linoleico: Cena = ({ b, t, w }) => {
  const k = mo(t, w('linoleic') - 0.5, 0.6), e = pr(t, w('uses') - 0.2, 0.7);
  return (
    <Cam de={[330, 1000, 1.55]} a={[540, 1030, 1]} k={pr(t, w('rich') - 0.3, 1.5)} t={t}>
      <Fundo id="o4" c={['#D8F1F7', '#7CC4E4', '#2F7FB8']} cy={0.6} /><circle cx={860} cy={560} r={300} fill="url(#halo)" /><circle cx={860} cy={560} r={74} fill="#FFE27A" />
      <path d="M-400 1170 Q300 1090 1480 1180 V2400 H-400 Z" fill="#6FAE58" stroke="#2C6547" strokeWidth={5} />
      {[0, 1, 2].map((f) => Array.from({ length: 9 - f * 2 }, (_, i) => <g key={`${f}${i}`} transform={`translate(${-60 + i * (150 + f * 60) + f * 50} ${1230 + f * 105}) scale(${0.2 + f * 0.09})`}><path d="M0 0 V-420" stroke="#1F5B3F" strokeWidth={34} /><g transform="translate(-40 -120) rotate(-60) scale(2)"><Folha tom={1} /></g><g transform="translate(20 -160) rotate(60) scale(2)"><Folha tom={2} /></g><g transform="translate(0 -440)"><Cabeca t={t + i} /></g></g>))}
      <path d="M-400 1540 Q540 1480 1480 1550 V2400 H-400 Z" fill="#3B8250" />
      <g transform="translate(300 1620)"><Girassol t={t} b={b} s={1.18} vaso={false} olha={[0.7 * cl(k), 0]} /></g>
      <path d="M-400 1580 Q200 1530 700 1590 T1480 1570 V2400 H-400 Z" fill="#2C6547" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-60 + i * 52} 1600 q${Math.sin(t * 2 + i) * 9} -34 ${8 + Math.sin(t * 2 + i) * 14} -${56 + (i % 3) * 20}`} stroke="#2C6547" strokeWidth={13} strokeLinecap="round" fill="none" />)}
      <g transform={`translate(${lerp(770, 790, e)} ${1010 + Math.sin(t * 2) * 8}) scale(${k})`}><circle r={360} fill="url(#halo)" /><path d="M0 -270 C130 -110 200 0 200 92 C200 206 108 268 0 268 C-108 268 -200 206 -200 92 C-200 0 -130 -110 0 -270 Z" fill="#FFC93A" stroke="#A8660F" strokeWidth={8} />
        <path d="M-138 100 Q-134 10 -72 -78" stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.8} />
        <g fill="none" stroke="#7A2C05" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round"><path d="M-130 130 L-84 88 L-38 130 L8 88 L54 130 L100 88 L144 124" pathLength={1} strokeDasharray={`${pr(t, w('linoleic') - 0.2, 0.9)} 2`} /><path d="M-72 118 L-42 146 M20 118 L50 146" stroke="#E2578F" opacity={pr(t, w('linoleic') + 0.5, 0.3)} /></g></g>
      <Etiqueta x={770} y={1370} k={mo(t, w('linoleic') + 0.2)} tam={54} cor="#A8541B">Linoleic acid</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 5. o muro inteiro, dourado: a água bate e fica */
const Forte: Cena = ({ b, t, w }) => {
  const o = pr(t, w('wall') - 0.5, 1.2);
  return (
    <Cam de={[540, 1300, 1.35]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.1, 1.9)} t={t}>
      <Fundo id="o5" c={['#FFF0B8', '#FFB45E', '#D9623F']} /><Raios t={t} k={0.6} /><Muro t={t} fraco={0.75 * (1 - o)} ouro={1} y0={1010} />
      <path d="M-300 1010 H1400" stroke="#FFF3B0" strokeWidth={26 * o} />
      <g transform="translate(350 1016)"><Girassol t={t} b={b} s={0.76} vaso={false} humor={t > w('holds') ? 'pisca' : 'feliz'} /></g>
      {Array.from({ length: 6 }, (_, i) => <Gota key={i} x={120 + i * 170} y={1290 + (i % 2) * 180 - Math.abs(Math.sin(t * 2.6 + i)) * 120} k={mo(t, w('holds') - 0.3 + i * 0.1) * 1.35} cor="agua" />)}
      <Selo x={830} y={760} k={mo(t, w('strong') + 0.05)} z={1.6} tipo="sim" />
    </Cam>
  );
};
/* 6. na loja: dois frascos parecidos, e o que conta é a etiqueta */
const Loja: Cena = ({ b, t, w }) => {
  const h = w('want') - 0.3, o = w('closer') - 1.4;
  return (
    <Cam de={[540, 1010, 0.98]} a={t < o ? [370, 1060, 1.32] : [580, 1040, 1.06]} k={t < o ? pr(t, w('label') - 0.3, 1) : 1} t={t}>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#3D7F78" />
      {[560, 1300].map((y) => <g key={y}><rect x={-400} y={y - 560} width={1880} height={560} fill="#2C625E" /><rect x={-400} y={y - 560} width={1880} height={60} fill="#1B423F" opacity={0.6} /></g>)}
      {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${-30 + i * 160} 560) scale(.78)`} opacity={0.9}>{i % 3 === 1 ? <Azeite /> : i % 3 ? <g><rect x={-66} y={-210} width={132} height={210} rx={18} fill={['#E2578F', '#F58A2C', '#8755BF'][i % 3]} stroke="#3A1430" strokeWidth={5} /><rect x={-72} y={-246} width={144} height={46} rx={12} fill="#F6EBD4" stroke="#3A1430" strokeWidth={5} /><rect x={-50} y={-150} width={100} height={80} rx={12} fill="#FFF6DC" /></g> : <Oleo />}</g>)}
      {[560, 1300].map((y) => <rect key={y} x={-400} y={y} width={1880} height={46} fill="url(#madeira)" stroke="#4A2417" strokeWidth={4} />)}
      <g transform="translate(330 1300) scale(1.3)"><Oleo txt={['HIGH', 'linoleic']} /></g>
      <g transform="translate(770 1300) scale(1.3)"><Oleo txt={['HIGH', 'oleic']} faixa="#8C5A16" /></g>
      {t > w('read') - 0.3 && t < o && <g transform={`translate(${lerp(1000, 330, pr(t, w('read') - 0.3, 0.8)) + Math.sin(t * 2) * 8} 1168)`}><circle r={182} fill="#fff" opacity={0.13} /><circle r={182} fill="none" stroke="#FFC94D" strokeWidth={22} /><path d="M132 136 L250 262" stroke="#7E4426" strokeWidth={44} strokeLinecap="round" /></g>}
      <Selo x={470} y={830} k={mo(t, h + 0.5)} z={1.25} tipo="sim" />
      <g transform={`translate(${lerp(1300, 985, pr(t, o + 0.5, 0.5))} 1300) scale(.86)`}><Azeite /></g>
      <Selo x={800} y={760} k={mo(t, o + 0.3)} z={1.25} tipo="nao" />
      <g transform="translate(560 1850)"><Girassol t={t} b={b} s={0.74} vaso={false} olha={[t < o ? -0.8 : 0.8, -0.8]} /></g><Tampo y={1690} />
    </Cam>
  );
};
/* 7. o duche; depois o braço húmido e as gotas dela */
const Duche: Cena = ({ b, t, w }) => {
  const s = w('smooth') - 0.45, ch = cl((w('pat') - 0.1 - t) * 4), g = pr(t, w('while') - 0.4, 1);
  if (t < s) return (
    <Cam de={[540, 760, 1.2]} a={[540, 1040, 1]} k={pr(t, b.t0, 1.8)} t={t}><Azulejo a="#8FD0DC" b="#80C4D2" junta="#4E9DB0" />
      <g transform="translate(540 1200)"><Pessoa t={t} camisola={['#FFFDF6', '#A9B8C4']} cabelo={['#5A2A1A', '#6E3420']} estilo="liso" /></g>
      {t > w('pat') - 0.35 && <g transform={`translate(${540 + Math.sin(t * 8) * 34} ${lerp(2100, 1560, pr(t, w('pat') - 0.35, 0.5))})`}><path d="M-330 -110 Q0 -40 330 -110 L360 330 Q0 400 -360 330 Z" fill="#E2578F" stroke="#7E1F4D" strokeWidth={6} /><path d="M-300 200 Q0 270 318 200 M-306 244 Q0 314 324 244" stroke="#FFD3E2" strokeWidth={14} fill="none" /></g>}
      <path d="M540 -300 V500" stroke="#64757F" strokeWidth={40} /><path d="M330 560 Q340 486 540 480 Q740 486 750 560 Z" fill="url(#metal)" stroke="#3E4D57" strokeWidth={6} />
      <g opacity={ch}>{Array.from({ length: 46 }, (_, i) => { const x = 345 + ((i * 89) % 395), y = 580 + ((i * 173 + t * 1300) % 1000); return <path key={i} d={`M${540 + (x - 540) * (1 + (y - 560) / 1100)} ${y} v46`} stroke="#E9FBFF" strokeWidth={8} strokeLinecap="round" opacity={0.85} />; })}{[0, 1, 2, 3].map((i) => <circle key={i} cx={170 + i * 250} cy={1500 - ((t * 60 + i * 120) % 500)} r={130} fill="#fff" opacity={0.17} />)}</g></Cam>
  );
  return (
    <Cam de={[540, 1160, 1.12]} a={[540, 1050, 1]} k={pr(t, s, 1.6)} t={t}><Azulejo a="#F6B79E" b="#F1A98E" junta="#CE7A62" /><Tampo y={1560} />
      <g transform="translate(300 1520)"><Girassol t={t} b={b} s={0.98} olha={[0.8, 0.5]} /></g>
      <g transform="translate(660 1500) scale(.88)"><Braco brilho={g} />{[[-520, 30], [-390, -60], [-250, 40], [-90, -20], [40, 30], [150, -30], [-650, -40]].map(([x, y], i) => <Gota key={i} x={x} y={y} k={0.4 + 0.12 * Math.sin(t * 3 + i)} cor="agua" />)}</g>
      <g transform={`translate(${830 + Math.sin(t * 1.6) * 40} 960)`}><path d="M-17 0 L-6 190 H6 L17 0 Z" fill="#FFE9A0" stroke="#A8660F" strokeWidth={5} /><rect x={-34} y={-44} width={68} height={48} rx={10} fill="#F6EBD4" stroke="#8F6A3A" strokeWidth={5} /><path d="M-26 -44 C-46 -130 46 -130 26 -44 Z" fill="#E2578F" stroke="#7E1F4D" strokeWidth={5} /></g>
      {[0, 1, 2].map((i) => { const q = cl((t - s - 0.5 - i * 0.6) / 0.45); return q > 0 && q < 1 && <Gota key={i} x={830} y={lerp(1190, 1440, q * q)} k={0.85} />; })}
      <Etiqueta x={740} y={1690 - 60} k={mo(t, w('damp') - 0.1)} tam={56} cor="#1F6E8E">Still damp</Etiqueta>
    </Cam>
  );
};
/* 8. o teste no braço, uns dias a passar; e quem é alérgico salta */
const Teste: Cena = ({ b, t, w }) => {
  const d = pr(t, w('wait') - 0.2, 1.3), a = w('allergic') - 0.35, noite = Math.sin(d * 2 * Math.PI) ** 2;
  if (t < a) return (
    <Cam de={[560, 1180, 1.15]} a={[540, 1030, 1]} k={pr(t, w('wait') - 0.7, 1)} t={t}><Fundo id="o8" c={['#FFE9B8', '#F2B36A', '#B8623F']} /><rect x={-400} y={-400} width={1880} height={2720} fill="#1B1450" opacity={0.75 * noite} />
      {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={500 + ((i * 97) % 500)} r={4 + (i % 3) * 2} fill="#FFF6D8" opacity={noite} />)}
      <g transform={`translate(540 1180) rotate(${d * 720})`}><g transform="translate(0 -560)"><circle r={170} fill="url(#halo)" /><circle r={70} fill="#FFD23F" stroke="#E08A12" strokeWidth={6} /></g><path d="M-26 500 a70 70 0 1 0 70 96 a56 56 0 0 1 -70 -96 Z" fill="#F4F0FF" stroke="#9A8FC8" strokeWidth={5} /></g>
      <Tampo y={1560} />
      <g transform="translate(250 1520)"><Girassol t={t} b={b} s={0.96} olha={[0.8, 0.7]} /></g>
      <g transform="translate(670 1500) scale(.9)"><Braco /><g transform="translate(-90 -4)"><circle r={58 * mo(t, w('test') + 0.2)} fill="#FFC93A" opacity={0.55} /><circle r={80 * mo(t, w('inner') - 0.2)} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="22 16" /></g></g>
      <Gota x={590} y={lerp(1040, 1450, cl((t - w('test') + 0.25) / 0.45) ** 2)} k={t < w('test') + 0.25 ? 1 : 0} />
      <Etiqueta x={760} y={1650} k={mo(t, w('wait') + 0.4)} tam={56}>A few days</Etiqueta></Cam>
  );
  return (
    <Cam de={[700, 1150, 1.3]} a={[540, 1030, 1]} k={pr(t, a, 1.2)} t={t}><Fundo id="o8b" c={['#C9B2EA', '#7E5AB0', '#35195E']} /><Tampo y={1480} escuro />
      <g transform="translate(320 1590)"><Girassol t={t} b={b} s={1.1} humor="preocupada" olha={[0.7, 0.5]} /></g>
      <g transform="translate(790 1480)"><ellipse cy={6} rx={220} ry={26} fill="url(#sombra)" />{Array.from({ length: 34 }, (_, i) => { const l = Math.floor(i / 9), x = -160 + (i % 9) * 40 + (l % 2) * 18; return <g key={i} transform={`translate(${x * (1 - l * 0.16)} ${-150 - l * 26}) rotate(${(i * 53) % 90 - 45})`}><path d="M0 -36 C22 -10 22 20 0 32 C-22 20 -22 -10 0 -36 Z" fill="#2B2330" stroke="#0F0A14" strokeWidth={3} /><path d="M-7 -14 V20 M7 -14 V20" stroke="#EDE6DA" strokeWidth={5} strokeLinecap="round" /></g>; })}<path d="M-210 -140 H210 Q180 0 0 4 Q-180 0 -210 -140 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={5} /></g>
      <Selo x={800} y={960} k={mo(t, w('skip') - 0.1)} z={1.8} tipo="nao" /></Cam>
  );
};
/* 9. o bebé dorme; o muro dele ainda vai a meio */
const Bebe: Cena = ({ b, t, w }) => {
  const m = mo(t, w('their') - 0.1), re = Math.sin(t * 1.7) * 6;
  return (
    <Cam de={[640, 1240, 1.35]} a={[540, 1030, 1]} k={pr(t, b.t0 + 0.1, 2)} t={t}>
      <Fundo id="o9" c={['#6E7FC4', '#3A3F86', '#1A1748']} />{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={(i * 223) % 1080} cy={480 + ((i * 131) % 620)} r={3 + (i % 3) * 2} fill="#FFF6D8" opacity={0.4 + 0.5 * Math.abs(Math.sin(t + i))} />)}
      <Tampo y={1640} escuro />
      <g transform="translate(690 1440)">
        <path d="M-330 -60 Q0 -10 340 -60 L300 190 Q0 240 -290 190 Z" fill="#F6EBD4" stroke="#8F6A3A" strokeWidth={6} />
        <ellipse cx={-130} cy={-90} rx={190} ry={74} fill="#fff" stroke="#B9C4DE" strokeWidth={5} />
        <g transform={`translate(-110 ${-150 + re * 0.4})`}><ellipse cx={-122} cy={14} rx={22} ry={30} fill="#D99A6C" stroke="#6E3A22" strokeWidth={5} /><ellipse cx={122} cy={14} rx={22} ry={30} fill="#D99A6C" stroke="#6E3A22" strokeWidth={5} /><circle r={126} fill="#E2A97E" stroke="#6E3A22" strokeWidth={5} /><path d="M-10 -124 C-34 -160 24 -180 20 -146 C18 -130 0 -136 4 -146" fill="none" stroke="#4A2817" strokeWidth={9} strokeLinecap="round" /><path d="M-72 8 Q-46 32 -20 8 M20 8 Q46 32 72 8" stroke="#4A2817" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={-72} cy={46} rx={26} ry={17} fill="#F27A78" opacity={0.6} /><ellipse cx={72} cy={46} rx={26} ry={17} fill="#F27A78" opacity={0.6} /><circle cy={62} r={24} fill="#77C6C2" stroke="#123F47" strokeWidth={5} /><circle cy={62} r={9} fill="#fff" /></g>
        <path d={`M-20 -60 C60 ${-190 + re} 250 ${-180 + re} 330 -50 Q200 10 -20 -20 Z`} fill="#E88FB0" stroke="#8E355C" strokeWidth={6} />{[[90, -80], [180, -110], [250, -66]].map(([x, y]) => <circle key={x} cx={x} cy={y + re} r={15} fill="#FFF3D6" />)}
        <path d="M-330 -60 Q0 -10 340 -60" stroke="#FFFDF6" strokeWidth={26} fill="none" strokeLinecap="round" />{[-230, -120, 0, 120, 230].map((x) => <path key={x} d={`M${x} 0 V190`} stroke="#C9AE8B" strokeWidth={14} strokeLinecap="round" />)}
      </g>
      <g transform="translate(230 1660)"><Girassol t={t * 0.7} b={b} s={0.98} olha={[0.8, 0.4]} humor={t < w('their') ? 'preocupada' : 'feliz'} /></g>
      <g transform={`translate(780 790) scale(${mo(t, b.t0 + 0.5) * cl((w('their') - t) * 5)})`}><g transform="translate(0 150) scale(.86)"><Oleo /></g><Selo x={90} y={90} k={mo(t, w('newborn'))} tipo="nao" /></g>
      <defs><clipPath id="o9c"><circle r={206} /></clipPath></defs>
      <g transform={`translate(770 800) scale(${m})`}><circle r={230} fill="#FFF7E6" stroke="#1A1748" strokeWidth={6} /><g clipPath="url(#o9c)"><rect x={-240} y={-240} width={480} height={480} fill="#BDEBE4" /><g transform="scale(.44) translate(-540 -1220)"><Muro t={t} monta={lerp(2, 5, pr(t, w('still') - 0.3, 1.1))} /></g></g></g>
    </Cam>
  );
};
/* 10. o azeite no sítio certo: a salada */
const Salada: Cena = ({ b, t, w }) => {
  const s = w('salad') - 0.5, f = pr(t, s, 0.6);
  return (
    <Cam de={[600, 850, 1.2]} a={[540, 1050, 1]} k={pr(t, s - 0.2, 1.3)} t={t}>
      <Azulejo a="#F8DFA0" b="#F4D58C" junta="#D0A650" /><Tampo y={1400} />
      <rect x={620} y={1072} width={560} height={38} rx={8} fill="url(#madeira)" stroke="#4A2417" strokeWidth={4} />
      <g transform="translate(270 1430)"><Girassol t={t} b={b} s={0.98} olha={[0.8, t < s ? -0.4 : 0.6]} humor={t > w("it's") ? 'pisca' : 'feliz'} /></g>
      <g transform="translate(690 1370)"><ellipse cy={250} rx={350} ry={44} fill="url(#sombra)" />
        {Array.from({ length: 21 }, (_, i) => { const q = ((i * 8) % 21) / 20 - 0.5; return <g key={i} transform={`translate(${q * 520} ${30 - (i % 3) * 26}) rotate(${q * 110 + Math.sin(t * 2 + i) * 2}) scale(${1.6 + (i % 4) * 0.2})`}><Folha tom={i % 3} larga={1.5} /></g>; })}
        {[[-190, -60], [-20, -104], [150, -70], [60, -20], [-100, -10]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={50} fill="#DE3F3F" stroke="#7E1420" strokeWidth={5} /><ellipse cx={-17} cy={-20} rx={13} ry={8} fill="#FFB9AE" /></g>)}
        {[[-250, -20], [90, -130], [220, -10], [-70, -130]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`}><ellipse rx={30} ry={23} fill="#5C7A22" stroke="#2C3F10" strokeWidth={4} /><circle cx={16} r={8} fill="#D63A3A" /></g>)}
        <g opacity={f}>{[[-120, -70], [30, -70], [130, -120], [-30, -20], [190, -50]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={24} ry={11} fill="#E3E36A" stroke="#fff" strokeWidth={3} opacity={0.9} />)}</g>
        <path d="M-340 0 Q0 90 340 0 C330 170 190 250 0 250 C-190 250 -330 170 -340 0 Z" fill="url(#branco)" stroke="#8D7358" strokeWidth={6} /><path d="M-332 44 Q0 134 332 44" stroke="#2F8F96" strokeWidth={24} fill="none" /></g>
      {f > 0 && <path d={`M716 ${830} C700 940 ${704 + Math.sin(t * 10) * 4} 1080 ${700 + Math.sin(t * 2) * 60} ${lerp(840, 1290, f)}`} stroke="#B9C43A" strokeWidth={19} fill="none" strokeLinecap="round" />}
      <g transform={`translate(${lerp(760, 870, f)} ${lerp(860, 680, f)}) rotate(${-126 * f}) translate(0 ${lerp(210, 190, f)})`}><Azeite /></g>
      <Selo x={900} y={1000} k={mo(t, w('where') + 0.2 > s ? w("it's") - 0.1 : s + 1)} z={1.35} tipo="sim" /><Po t={t} />
    </Cam>
  );
};
const Resumo: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1010, 1.03]} a={[540, 1010, 1]} k={pr(t, b.t0, 3)} t={t}><Fundo id="o11" c={['#4FA9A8', '#1F6577', '#0E2F48']} />
    <Painel t={t} i={0} em={w('read')} cor="#D98A1E" txt="Read|the label"><g transform="translate(0 118) scale(.78)"><Oleo txt={['HIGH', 'linoleic']} /></g></Painel>
    <Painel t={t} i={1} em={w('use')} cor="#2F8FB0" txt="On damp|skin"><g transform="translate(10 10) scale(.46)"><Braco brilho={1} /></g>{[[-150, -30], [-60, 20], [40, -20]].map(([x, y]) => <Gota key={x} x={x} y={y} k={0.6} cor="agua" />)}<Gota x={0} y={-90 + Math.sin(t * 3) * 10} k={1.1} /></Painel>
    <Painel t={t} i={2} em={w('save')} cor="#6E8F2C" txt="Olive oil|for lunch"><g transform="translate(-100 104) scale(.62)"><Azeite /></g><g transform="translate(70 20)">{[-60, -30, 0, 30, 60].map((r, i) => <g key={r} transform={`translate(${r} 10) rotate(${r}) scale(1.1)`}><Folha tom={i % 3} larga={1.4} /></g>)}<circle cx={-30} cy={-16} r={28} fill="#DE3F3F" stroke="#7E1420" strokeWidth={4} /><circle cx={40} cy={-20} r={28} fill="#DE3F3F" stroke="#7E1420" strokeWidth={4} /><path d="M-120 0 H120 Q100 84 0 86 Q-100 84 -120 0 Z" fill="url(#branco)" stroke="#8D7358" strokeWidth={5} /></g></Painel>
  </Cam>
);
const Fim: Cena = ({ b, t, w }) => (
  <Cam de={[380, 1050, 1.4]} a={[540, 1010, 1.03]} k={pr(t, b.t0 + 0.2, 2.2)} t={t}>
    <Mesa modo="tarde" t={t} cor={AMEIXA} parede="#B8584F" /><Raios t={t} k={0.5} />
    <g transform="translate(330 1500)"><Girassol t={t} b={b} s={1.06} humor={t > w('follow') ? 'pisca' : 'feliz'} /></g>
    <g transform={`translate(${lerp(1300, 820, pr(t, w('friend') - 0.4, 0.9))} 1510)`}><ellipse cy={6} rx={190} ry={28} fill="url(#sombra)" /><Gata t={t} olha={-0.8 + 0.8 * pr(t, w('and') - 0.2, 0.5)} /></g>
    <Guardar x={800} y={800} t={t} em={w('send')} tipo="enviar" /><Seguir t={t} em={w('follow')} /><Po t={t} cor="#FFE0A8" />
  </Cam>
);
const cenas: Cena[] = [Hook, Prazer, Parede, Fraco, Linoleico, Forte, Loja, Duche, Teste, Bebe, Salada, Resumo, Fim];
export default cenas;
