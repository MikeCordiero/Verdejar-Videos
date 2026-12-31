// «Your dead flower stems are a secret bee hotel!»: um quadro por fala.
import React from 'react';
import { Etiqueta, Gata, Po, Raios, Selo, Tesoura, cl, lerp, mo, pr } from '../arte';
import { Cam, Fundo, Guardar, Medalhao, Mesa, Painel, Seguir, type Cena } from '../palco';

type Est = 'inverno' | 'primavera' | 'verao' | 'outono';
const CEU: Record<Est, [string, string, string, string, string]> = { // céu alto, céu baixo, monte longe, monte perto, chão
  inverno: ['#5F7FBF', '#F7CFC0', '#B9CBE8', '#DCE7F7', '#F6FAFF'], primavera: ['#79C6E6', '#FBF1C6', '#A6D39A', '#7DBE7C', '#5B9E57'],
  verao: ['#4FB3DD', '#FFE9A8', '#8CC67F', '#5EA862', '#3F8A4C'], outono: ['#D9825B', '#FFE0A0', '#D9A25A', '#B97A42', '#8A5A34'],
};
/* o jardim: o chão começa em y≈1430 */
const Jardim: React.FC<{ e: Est; t: number }> = ({ e, t }) => { const c = CEU[e], id = `j-${e}`; return (
  <g><defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient></defs><rect x={-400} y={-400} width={1880} height={1900} fill={`url(#${id})`} /><circle cx={820} cy={720} r={420} fill="url(#luz)" opacity={0.85} /><circle cx={820} cy={720} r={74} fill={e === 'inverno' ? '#FFF3DC' : '#FFD35C'} />
    <path d="M-400 1500 V1160 Q-120 1020 220 1130 T820 1090 T1500 1140 V1500 Z" fill={c[2]} />
    {[-40, 130, 960, 1130].map((x, i) => <g key={x} transform={`translate(${x} ${1180 + (i % 2) * 30}) scale(${0.95 + (i % 3) * 0.14})`}>{e === 'inverno' ? <path d="M0 40 V-150 M0 -60 L-60 -150 M0 -80 L64 -170 M0 -130 L-30 -220 M0 -140 L34 -236" stroke="#6B5A78" strokeWidth={13} strokeLinecap="round" fill="none" /> : <g><rect x={-11} y={-70} width={22} height={120} fill="#7A5230" /><circle cy={-130} r={92} fill={e === 'outono' ? '#E0762F' : '#4E9A5C'} /><circle cx={-34} cy={-160} r={54} fill={e === 'outono' ? '#F2A13C' : '#76BB72'} /></g>}</g>)}
    <path d="M-400 1700 V1290 Q0 1200 420 1270 T1480 1240 V1700 Z" fill={c[3]} />
    {Array.from({ length: 15 }, (_, i) => <g key={i}><path d={`M${-300 + i * 120} 1440 V1236 l34 -32 l34 32 V1440 Z`} fill={e === 'inverno' ? '#E9EEF8' : '#FFF6E2'} stroke="#A9957C" strokeWidth={4} strokeLinejoin="round" /></g>)}<path d="M-400 1290 H1480 M-400 1370 H1480" stroke="#E6D8C0" strokeWidth={18} />
    <path d="M-400 2400 V1430 Q60 1396 540 1430 T1480 1420 V2400 Z" fill={c[4]} />
    {Array.from({ length: 26 }, (_, i) => { const x = -200 + ((i * 263) % 1480), y = 1480 + ((i * 137) % 480); return e === 'inverno' ? <ellipse key={i} cx={x} cy={y} rx={60} ry={9} fill="#C9D8F0" opacity={0.6} /> : e === 'outono' ? <ellipse key={i} cx={x} cy={y} rx={24} ry={11} fill={['#E08A33', '#C9502E', '#F0B94A'][i % 3]} transform={`rotate(${i * 40} ${x} ${y})`} /> : <path key={i} d={`M${x - 16} ${y} q2 -26 -6 -40 M${x} ${y} V${y - 50} M${x + 16} ${y} q-2 -26 8 -38`} stroke="#2F6E3E" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />; })}
    {e === 'inverno' && Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * 211) % 1080 + Math.sin(t + i) * 22} cy={(i * 97 + t * (60 + (i % 4) * 26)) % 1500 + 200} r={4 + (i % 4) * 2} fill="#fff" opacity={0.85} />)}
  </g>); };
/* a abelhinha selvagem, a olhar para a direita; centro em 0,0, ~170 de largo */
const Abelha: React.FC<{ t: number; s?: number; voa?: boolean; dorme?: boolean; polen?: boolean }> = ({ t, s = 1, voa = true, dorme, polen }) => (
  <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    {!dorme && [[-14, 40], [10, 48], [30, 40]].map(([x, y]) => <path key={x} d={`M${x} 26 q-8 14 -14 ${y - 18}`} fill="none" stroke="#2A1A14" strokeWidth={6} />)}
    {polen && <circle cx={-26} cy={46} r={19} fill="#FFC93D" stroke="#B9780A" strokeWidth={4} />}
    <path d="M-10 -26 C-50 -46 -100 -30 -104 6 C-100 40 -46 48 -8 28 Z" fill="#F0A63A" stroke="#2A1A14" strokeWidth={5} /><path d="M-34 -33 Q-22 4 -34 37 M-62 -33 Q-50 4 -62 38 M-86 -20 Q-78 6 -86 28" fill="none" stroke="#3A2218" strokeWidth={13} />
    <ellipse cx={12} rx={38} ry={35} fill="#8A5A2C" stroke="#2A1A14" strokeWidth={5} />{[-1.2, -0.7, -0.2, 0.3].map((a) => <path key={a} d={`M${12 + Math.sin(a) * 22} ${-Math.cos(a) * 20} l${Math.sin(a) * 14} ${-Math.cos(a) * 13}`} stroke="#F3C678" strokeWidth={6} />)}
    <circle cx={60} cy={2} r={30} fill="#3A2218" stroke="#2A1A14" strokeWidth={5} />{dorme ? <path d="M58 2 q10 9 20 0" stroke="#FFE9C0" strokeWidth={5} fill="none" /> : <g><ellipse cx={68} cy={-3} rx={11} ry={15} fill="#fff" /><circle cx={72} cy={-2} r={7} fill="#160A10" /></g>}<path d="M66 20 q8 6 16 0" stroke="#FFE9C0" strokeWidth={4} fill="none" />
    <path d="M66 -26 Q78 -58 100 -58 M54 -28 Q58 -62 78 -70" fill="none" stroke="#2A1A14" strokeWidth={5} />
    {[-24, 6].map((x, i) => <g key={x} transform={`translate(${x + 8} -24) rotate(${dorme ? -78 : voa ? -24 + i * 22 + Math.sin(t * 55 + i) * 24 : -58 + i * 8})`}><path d="M0 0 C-34 -34 -34 -92 0 -108 C32 -92 30 -34 0 0 Z" fill="#EAF7FF" stroke="#7FA5BD" strokeWidth={4} opacity={0.86} /><path d="M0 -6 V-90 M0 -40 L-16 -62" stroke="#A9CBDD" strokeWidth={3} fill="none" /></g>)}
  </g>
);
const Voa: React.FC<{ t: number; de: [number, number]; a: [number, number]; k: number; s?: number; polen?: boolean }> = ({ t, de, a, k, s = 1, polen }) => { const x = lerp(de[0], a[0], k), y = lerp(de[1], a[1], k) - Math.sin(k * Math.PI) * 130 + Math.sin(t * 5) * 9; return <g transform={`translate(${x} ${y}) scale(${a[0] < de[0] ? -1 : 1} 1)`}><Abelha t={t} s={s} polen={polen} /></g>; };
/* uma equinácea: viva (pétalas rosa) ou seca (só o cone); base em 0,0; corte = altura do toco */
const Equinacea: React.FC<{ t: number; h?: number; viva?: boolean; neve?: boolean; corte?: number; fase?: number; s?: number }> = ({ t, h = 560, viva, neve, corte, fase = 0, s = 1 }) => {
  const H = corte ?? h, c = viva ? ['#2F6E3E', '#7DBB6A'] : ['#5E3B20', '#B98A56'];
  return <g transform={`scale(${s}) rotate(${Math.sin(t * 1.1 + fase) * (corte ? 0.4 : 1.8)})`} strokeLinecap="round" strokeLinejoin="round"><path d={`M0 0 V${-H}`} stroke={c[0]} strokeWidth={30} strokeLinecap="butt" /><path d={`M0 0 V${-H}`} stroke={c[1]} strokeWidth={20} strokeLinecap="butt" /><path d={`M-5 -10 V${-H + 8}`} stroke="#fff" strokeWidth={4} opacity={0.35} />
    {[0.3, 0.52].filter((q) => q * h < H - 30).map((q, i) => <path key={q} d={`M0 ${-q * h} q${i ? 50 : -50} -10 ${i ? 92 : -92} ${viva ? -40 : 46} q${i ? -60 : 60} ${viva ? 60 : 12} ${i ? -92 : 92} ${viva ? 40 : -46} Z`} fill={viva ? '#5DA45A' : '#A87642'} stroke={c[0]} strokeWidth={4} />)}
    {corte !== undefined ? <g><ellipse cy={-H} rx={15} ry={6} fill="#F2DDB0" stroke={c[0]} strokeWidth={4} /><ellipse cy={-H} rx={7} ry={3} fill="#3A2212" /></g> : <g transform={`translate(0 ${-H})`}>
      {viva && Array.from({ length: 11 }, (_, i) => { const a = (i / 10 - 0.5) * 2; return <path key={i} d="M-15 0 C-24 50 -20 106 -4 128 L6 116 C22 100 24 46 15 0 Z" transform={`translate(${a * 44} -6) rotate(${-a * 62})`} fill={i % 2 ? '#F29AC0' : '#E26FA4'} stroke="#99305A" strokeWidth={4} />; })}
      <path d="M-58 8 C-62 -44 -34 -84 0 -84 C34 -84 62 -44 58 8 Q0 30 -58 8 Z" fill={viva ? '#D9691F' : '#5A3620'} stroke="#2F180D" strokeWidth={5} />{Array.from({ length: 24 }, (_, i) => { const l = Math.floor(i / 6), q = (i % 6 - 2.5 + (l % 2) * 0.5) / 3; return <path key={i} d={`M${q * (54 - l * 9)} ${2 - l * 20} l${q * 9} -17`} stroke={viva ? '#FFC24D' : '#A8733F'} strokeWidth={7} />; })}
      {neve && <path d="M-52 -46 C-46 -96 -22 -116 0 -116 C24 -116 46 -96 52 -46 q-14 18 -26 2 q-14 20 -28 2 q-14 18 -26 0 q-12 14 -24 -4 Z" fill="#fff" stroke="#C3D2EC" strokeWidth={4} />}</g>}</g>;
};
/* o pintassilgo-americano… e o nosso: cara vermelha, asa com barra amarela; olha para a direita; pés em 0,0 */
const Pintassilgo: React.FC<{ t: number; bica?: number; s?: number }> = ({ t, bica = 0, s = 1 }) => (
  <g transform={`scale(${s}) rotate(${bica * 26})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-8 0 v-22 M14 0 v-22" stroke="#8A5A3A" strokeWidth={7} /><path d="M-74 -66 L-176 -20 L-160 2 L-60 -30 Z" fill="#241C22" stroke="#120C12" strokeWidth={4} /><path d="M-90 -60 C-84 -120 -20 -150 36 -140 C84 -128 84 -62 50 -36 C14 -8 -66 -10 -90 -60 Z" fill="#D9A978" stroke="#5E3A22" strokeWidth={5} /><path d="M-40 -22 C0 -8 44 -26 58 -66 C40 -46 0 -36 -40 -22 Z" fill="#FFF6E6" />
    <path d="M-104 -46 C-70 -110 -20 -124 22 -106 C14 -66 -40 -40 -104 -46 Z" fill="#241C22" stroke="#120C12" strokeWidth={4} /><path d="M-70 -62 C-44 -92 -14 -98 14 -92 C4 -72 -30 -60 -70 -62 Z" fill="#FFCB2E" />
    <circle cx={54} cy={-150} r={47} fill="#FFF6E6" stroke="#5E3A22" strokeWidth={5} /><path d="M20 -182 C36 -204 74 -204 90 -180 L74 -160 C60 -176 44 -176 34 -150 C26 -140 14 -150 20 -182 Z" fill="#241C22" /><path d="M66 -186 C98 -184 108 -152 92 -118 C74 -118 62 -150 66 -186 Z" fill="#D9342B" /><path d="M96 -160 L140 -142 L96 -132 Z" fill="#F3D9B0" stroke="#8A5A3A" strokeWidth={4} /><circle cx={70} cy={-156} r={8} fill="#160A10" /><circle cx={67} cy={-159} r={3} fill="#fff" /></g>
);
/* o caule aberto ao meio, em pé: centro em x=0, de y0 a y1; as câmaras por baixo do topo */
const Caule: React.FC<{ y0: number; y1: number; r?: number; children?: React.ReactNode }> = ({ y0, y1, r = 210, children }) => (
  <g strokeLinejoin="round"><rect x={-r - 64} y={y0} width={2 * r + 128} height={y1 - y0} fill="#8F6236" stroke="#4A2A14" strokeWidth={7} /><rect x={-r - 34} y={y0} width={2 * r + 68} height={y1 - y0} fill="#EBD3A0" /><rect x={-r} y={y0 - 4} width={2 * r} height={y1 - y0 + 4} fill="#5B3A22" /><rect x={-r} y={y0} width={70} height={y1 - y0} fill="#2E1A10" opacity={0.45} /><rect x={r - 50} y={y0} width={50} height={y1 - y0} fill="#A8743E" opacity={0.4} />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${(i % 2 ? 1 : -1) * (r + 17 + (i % 3) * 5)} ${y0 + 40 + i * ((y1 - y0) / 17)} v70`} stroke="#C9A262" strokeWidth={6} strokeLinecap="round" />)}{children}</g>
);
const Bola: React.FC<{ k: number; ovo?: number }> = ({ k, ovo = 0 }) => k <= 0 ? null : <g transform={`scale(${k})`}><path d="M-104 0 C-112 -74 -56 -112 0 -112 C58 -112 112 -72 104 0 Q0 26 -104 0 Z" fill="#F7B92E" stroke="#A8660A" strokeWidth={6} />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(((i * 53) % 170) - 85) * 0.98} cy={-14 - ((i * 31) % 76)} r={8} fill={i % 2 ? '#FFE07A' : '#DB8E14'} />)}<g transform={`translate(0 -116) scale(${ovo})`}><path d="M-52 4 C-46 -34 40 -44 56 -10 C40 -4 -20 -4 -40 14 Q-52 16 -52 4 Z" fill="#FFFDF4" stroke="#B7A78E" strokeWidth={5} /><path d="M-30 -10 Q0 -24 30 -20" stroke="#fff" strokeWidth={6} fill="none" /></g></g>;
const Parede: React.FC<{ y: number; k: number; r?: number }> = ({ y, k, r = 210 }) => k <= 0 ? null : <g><rect x={-r} y={y - 17} width={2 * r * cl(k)} height={34} fill="#D9A866" stroke="#7A4E22" strokeWidth={5} />{Array.from({ length: 9 }, (_, i) => cl(k) > (i + 1) / 9.5 && <ellipse key={i} cx={-r + 26 + i * 46} cy={y - 2 + (i % 2) * 5} rx={13} ry={6} fill="#F2D49A" />)}</g>;
const Zzz: React.FC<{ x: number; y: number; t: number; f?: number; s?: number }> = ({ x, y, t, f = 0, s = 1 }) => <g>{[0, 1, 2].map((i) => { const q = (t * 0.42 + f + i / 3) % 1; return <text key={i} x={x + q * 60 * s} y={y - q * 130 * s} fontFamily="Jakarta" fontWeight={800} fontSize={(30 + q * 34) * s} fill="#fff" stroke="#3B2A6B" strokeWidth={7 * s} paintOrder="stroke" opacity={cl(q * 5) * cl((1 - q) * 3)}>z</text>; })}</g>;

/* 0. o hotel: um caule seco no jardim gelado, com janelas acesas; a porta abre-se */
const Hook: Cena = ({ t, w }) => {
  const e = w('hotel') - 0.35, k = pr(t, 0.4, 1.7);
  return (
    <Cam de={[540, 1180, 1.75]} a={[540, 1040, 1]} k={k} t={t}><Jardim e="inverno" t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#2A2A6E" opacity={0.3} />
      {[[90, 620, 0.9], [960, 650, 0.95], [250, 480, 0.8], [860, 440, 0.75]].map(([x, h, s], i) => <g key={i} transform={`translate(${x} ${1540 + (i % 2) * 30})`}><Equinacea t={t} h={h} s={s} neve fase={i} /></g>)}
      <circle cx={540} cy={1100} r={520} fill="url(#halo)" opacity={0.55 + 0.1 * Math.sin(t * 3)} /><ellipse cx={540} cy={1650} rx={250} ry={34} fill="url(#sombra)" />
      <g strokeLinejoin="round"><path d="M390 1650 V790 H690 V1650 Q540 1676 390 1650 Z" fill="#B98350" stroke="#4A2A14" strokeWidth={8} /><path d="M640 794 H690 V1650 L640 1658 Z" fill="#6E4423" opacity={0.55} />{[430, 480, 590, 625].map((x, i) => <path key={x} d={`M${x} ${820 + i * 20} V1640`} stroke="#8A5A30" strokeWidth={5} opacity={0.6} />)}
        <ellipse cx={540} cy={790} rx={150} ry={40} fill="#F0DAA8" stroke="#4A2A14" strokeWidth={8} /><ellipse cx={540} cy={790} rx={92} ry={23} fill="#2E1A10" />
        <path d="M384 792 C380 730 440 708 540 706 C640 708 700 730 696 792 q-20 30 -44 4 q-20 -34 -112 -34 q-90 0 -112 34 q-26 28 -44 -4 Z" fill="#fff" stroke="#C3D2EC" strokeWidth={5} />
        {[[465, 1060], [612, 1060], [465, 1240], [612, 1240]].map(([x, y], i) => { const on = mo(t, w('bee') - 0.4 + i * 0.13, 0.35); return <g key={i} transform={`translate(${x} ${y})`}><circle r={120} fill="url(#halo)" opacity={cl(on)} /><circle r={56} fill="#4A2A14" /><circle r={45} fill={on > 0.3 ? '#FFD35C' : '#6A4A3A'} />{on > 0.3 && <g transform="translate(-8 10) scale(.46)"><Abelha t={t + i} voa={false} dorme={i === 2} /></g>}<path d="M-56 0 H56 M0 -56 V56" stroke="#4A2A14" strokeWidth={6} opacity={on > 0.3 ? 0.35 : 1} /></g>; })}
        <path d="M480 1654 V1430 Q540 1360 600 1430 V1654 Z" fill="#FFE08A" stroke="#4A2A14" strokeWidth={8} /><g transform={`translate(480 0) scale(${lerp(1, 0.22, mo(t, e, 0.5))} 1)`}><path d="M0 1654 V1430 Q60 1360 120 1430 V1654 Z" fill="#C9502E" stroke="#4A2A14" strokeWidth={8} /><circle cx={98} cy={1550} r={9} fill="#FFD35C" /></g></g>
      <g transform={`translate(540 915) scale(${mo(t, e - 0.1)}) rotate(${Math.sin(t * 4) * 2})`}><rect x={-190} y={-52} width={380} height={104} rx={22} fill="#C9502E" stroke="#FFF1C2" strokeWidth={8} /><text textAnchor="middle" y={27} fontFamily="Jakarta" fontWeight={800} fontSize={76} fill="#FFF1C2">HOTEL</text></g>
      <Voa t={t} de={[1200, 800]} a={[790, 1230]} k={pr(t, 0.3, 1.8)} s={1.25} />
    </Cam>
  );
};
/* 1. nem todas vivem numa colmeia: a abelha passa ao largo e vai para o caule */
const NaoColmeia: Cena = ({ b, t, w }) => {
  const q = pr(t, w('raise') - 0.3, 1.1);
  return (
    <Cam de={[300, 1160, 1.4]} a={[540, 1040, 1]} k={pr(t, w('hive') - 0.2, 1.5)} t={t}><Jardim e="verao" t={t} /><Raios t={t} k={0.6} />
      <g transform="translate(270 1560)" strokeLinejoin="round"><ellipse cy={6} rx={240} ry={30} fill="url(#sombra)" /><path d="M-190 0 C-214 -190 -140 -400 0 -410 C140 -400 214 -190 190 0 Z" fill="#E9B44C" stroke="#7A4E12" strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-196 + i * i * 5} ${-40 - i * 62} Q0 ${-4 - i * 62} ${196 - i * i * 5} ${-40 - i * 62}`} stroke="#A86F1C" strokeWidth={9} fill="none" />)}<path d="M-46 0 V-60 Q0 -112 46 -60 V0 Z" fill="#3A1E0C" /></g>
      <Selo x={400} y={1130} k={mo(t, w('hive')) * 1.25} tipo="nao" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${720 + i * 105} 1580)`}><Equinacea t={t} corte={[430, 560, 380][i]} s={1.5} fase={i} /></g>)}
      <Voa t={t} de={[330, 900]} a={[800, 640]} k={q} s={1.3} polen /><Selo x={960} y={860} k={mo(t, w('inside')) * 1.25} tipo="sim" />
    </Cam>
  );
};
/* 2. dois caules cortados: oco e de miolo mole */
const Tuneis: Cena = ({ b, t, w }) => (
  <Cam de={[330, 900, 1.45]} a={[540, 1030, 1]} k={pr(t, w('soft') - 0.7, 1.3)} t={t}><Fundo id="tu" c={['#FFE3A6', '#E9A25A', '#8E4A3A']} /><Raios t={t} />
    {[0, 1].map((i) => <g key={i} transform={`translate(${285 + i * 510} ${860 + Math.sin(t * 1.4 + i) * 6})`} strokeLinejoin="round"><path d="M-170 0 L-150 1300 H150 L170 0 Z" fill={i ? '#8F9A4E' : '#B98350'} stroke="#4A2A14" strokeWidth={8} /><path d="M90 10 L170 0 L150 1300 H80 Z" fill="#3A2212" opacity={0.3} />{[-110, -50, 20].map((x) => <path key={x} d={`M${x} 90 V1290`} stroke="#4A2A14" strokeWidth={5} opacity={0.3} />)}
      <ellipse rx={170} ry={112} fill="#F0DAA8" stroke="#4A2A14" strokeWidth={8} /><ellipse rx={140} ry={90} fill="none" stroke="#C9A262" strokeWidth={6} />
      {i ? <g><ellipse rx={104} ry={66} fill="#FFF9E6" stroke="#D9C08A" strokeWidth={5} />{Array.from({ length: 26 }, (_, k) => { const a = k * 2.4, r = Math.sqrt(k / 26); return <circle key={k} cx={Math.cos(a) * r * 88} cy={Math.sin(a) * r * 52} r={9} fill="#F1E2B8" stroke="#D9C08A" strokeWidth={3} />; })}<ellipse rx={62 * pr(t, w('tunnel') - 0.4, 0.7)} ry={38 * pr(t, w('tunnel') - 0.4, 0.7)} fill="#2E1A10" /></g> : <g><ellipse rx={104} ry={66} fill="#2E1A10" /><path d="M-98 -14 Q0 -72 98 -14" fill="none" stroke="#6E4423" strokeWidth={9} /></g>}</g>)}
    <Etiqueta x={285} y={1180} k={mo(t, w('hollow') - 0.1)} tam={60}>Hollow</Etiqueta><Etiqueta x={795} y={1180} k={mo(t, w('soft') - 0.1)} tam={60} cor="#5C6B1F">Soft middle</Etiqueta>
    {t > w('snug') - 0.6 && <Voa t={t} de={[1250, 600]} a={[430, 700]} k={pr(t, w('snug') - 0.6, 1.3)} s={1.15} />}<Po t={t} />
  </Cam>
);
/* 3. a mãe entra por cima com pólen; a bola cresce; o ovo pousa */
const Quarto: Cena = ({ b, t, w }) => {
  const d = pr(t, w('goes') - 0.1, 1.1), p = mo(t, w('packs') - 0.1, 0.9), o = mo(t, w('egg') - 0.25, 0.5), y = lerp(430, 1130, d) - p * 50 - 40 * cl(o);
  return (
    <Cam de={[540, 800, 1.2]} a={[540, 1080, 1.08]} k={pr(t, w('goes'), 1.6)} t={t}><Jardim e="verao" t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#FFE9A8" opacity={0.25} />
      <g transform="translate(540 0)"><Caule y0={700} y1={2300}><Parede y={1560} k={1} /><g transform="translate(0 1542)"><circle cy={-70} r={260 * cl(p)} fill="url(#halo)" opacity={0.6} /><Bola k={p * 1.3} ovo={o} /></g></Caule>
        <g transform={`translate(${Math.sin(t * 3) * 8} ${y}) rotate(${lerp(30, 12, d)})`}><Abelha t={t} s={1.7} voa={d < 0.9} polen={p < 0.4} /></g></g>
      <Etiqueta x={860} y={1400} k={mo(t, w('pollen'))} tam={52} cor="#A8660A">Pollen</Etiqueta><Etiqueta x={210} y={1290} k={o} tam={52}>One egg</Etiqueta>
    </Cam>
  );
};
/* 4. parede, quarto, parede, quarto: a câmara sobe com ela */
const Quartos: Cena = ({ b, t, w }) => {
  const a = b.t0 + 0.5, n = cl((t - a) / Math.max(1.6, b.t1 - a - 0.3)) * 4, i0 = Math.min(3, Math.floor(n));
  return (
    <Cam de={[540, 1420, 1.35]} a={[540, 1030, 1]} k={pr(t, a, 2.6)} t={t}><Fundo id="qs" c={['#BFE3B4', '#5FA878', '#1F5548']} /><Raios t={t} />
      <g transform="translate(540 0)"><Caule y0={500} y1={2300} r={190}><Parede y={1720} k={1} r={190} />
        {[0, 1, 2, 3].map((i) => { const y = 1702 - i * 262, q = n - i; return <g key={i}><g transform={`translate(0 ${y})`}><Bola k={i === 0 ? 1 : mo(q, 0, 0.45)} ovo={i === 0 ? 1 : mo(q, 0.35, 0.3)} /></g><Parede y={y - 244} k={pr(q, 0.55, 0.4)} r={190} /></g>; })}</Caule>
        <g transform={`translate(${Math.sin(t * 4) * 34} ${1702 - i0 * 262 - 330 - 40 * Math.abs(Math.sin(t * 5))})`}><Abelha t={t} s={1.25} voa={false} polen /></g></g>
      {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(905 ${1640 - i * 262}) scale(${mo(n, i + 0.5, 0.3)})`}><circle r={62} fill="#fff" /><circle r={52} fill="#FFC94D" /><text textAnchor="middle" y={24} fontFamily="Jakarta" fontWeight={800} fontSize={68} fill="#3A1430">{i + 1}</text></g>)}
    </Cam>
  );
};
/* 5. neve lá fora, abelhas a dormir cá dentro */
const Dormem: Cena = ({ b, t, w }) => {
  const abre = pr(t, w('winter') - 0.4, 0.9);
  return (
    <Cam de={[540, 1240, 1.4]} a={[540, 1040, 1]} k={pr(t, b.t0, 2.4)} t={t}><Jardim e="inverno" t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#1E2358" opacity={0.42} /><circle cx={540} cy={1140} r={620} fill="url(#halo)" opacity={0.4 * abre} />
      <g transform="translate(540 0)"><Caule y0={620} y1={2300} r={190}><rect x={-190} y={620} width={380} height={1700} fill="#FFB347" opacity={0.28} />{[0, 1, 2, 3].map((i) => { const y = 1680 - i * 262; return <g key={i}><Parede y={y} k={1} r={190} /><g transform={`translate(8 ${y - 74}) scale(${1 + Math.sin(t * 1.8 + i) * 0.03})`}><Abelha t={t} s={1.5} dorme /></g><Zzz x={90} y={y - 120} t={t} f={i * 0.27} /></g>; })}</Caule>
        <g transform={`translate(${-abre * 760} 0)`}><rect x={-254} y={620} width={508} height={1700} fill="#B98350" stroke="#4A2A14" strokeWidth={7} />{[-170, -60, 70, 180].map((x) => <path key={x} d={`M${x} 660 V2200`} stroke="#8A5A30" strokeWidth={7} opacity={0.6} />)}</g>
        <path d="M-270 632 C-280 560 -160 540 0 540 C160 540 280 560 270 632 q-40 34 -80 0 q-50 36 -100 0 q-50 30 -90 0 q-60 36 -110 0 q-60 32 -100 -4 q-40 28 -60 4 Z" fill="#fff" stroke="#C3D2EC" strokeWidth={5} /></g>
      <path d="M-400 2400 V1740 Q200 1690 540 1740 T1480 1730 V2400 Z" fill="#F6FAFF" />
    </Cam>
  );
};
/* 6. o pintassilgo bica as sementes do cone */
const Passaro: Cena = ({ b, t, w }) => {
  const f = w('food') - 0.5, bica = t > f - 0.6 ? Math.max(0, Math.sin((t - f) * 11)) : 0, vem = pr(t, b.t0 - 0.1, 0.9);
  return (
    <Cam de={[620, 860, 1.4]} a={[540, 1000, 1]} k={pr(t, b.t0 + 0.2, 2)} t={t}><Jardim e="inverno" t={t} />
      {[[110, 520], [950, 600]].map(([x, h], i) => <g key={i} transform={`translate(${x} 1580)`}><Equinacea t={t} h={h} s={1.05} neve fase={i} /></g>)}
      <g transform="translate(640 1960)"><Equinacea t={t * 0.7} h={440} s={2.3} /></g>
      <g transform={`translate(${lerp(-200, 430, vem)} ${lerp(500, 1010, vem) - Math.sin(vem * 3.1) * 90})`}><Pintassilgo t={t} bica={bica} s={1.75} /></g>{vem > 0.9 && <path d="M310 1004 Q470 1008 590 1100" stroke="#5E3B20" strokeWidth={26} fill="none" strokeLinecap="round" />}
      {t > f && Array.from({ length: 14 }, (_, i) => { const q = ((t - f) * 0.8 + i / 14) % 1; return <ellipse key={i} cx={650 + ((i * 47) % 190) - 60 + q * 40} cy={lerp(860, 1620, q * q)} rx={8} ry={17} fill="#2E1A10" stroke="#D9A866" strokeWidth={3} transform={`rotate(${i * 50 + q * 200} ${650 + ((i * 47) % 190) - 60 + q * 40} ${lerp(860, 1620, q * q)})`} />; })}
    </Cam>
  );
};
/* 7. as estações em três medalhões */
const Estacoes: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1080, 1.12]} a={[540, 1040, 1]} k={pr(t, b.t0, 2.4)} t={t}><Fundo id="es" c={['#7FC1B4', '#2F7F86', '#143F52']} /><Po t={t} />
    <path d="M300 800 Q820 760 800 1090 Q780 1400 330 1450" fill="none" stroke="#FFF3D6" strokeWidth={11} strokeDasharray="6 30" strokeLinecap="round" opacity={0.8} />
    <Medalhao x={300} y={800} t={t} em={b.t0 + 0.4} cor="#9DB9E4" s={1.45} rotulo="Winter"><g transform="translate(0 92)"><Equinacea t={t} h={300} s={0.5} neve /></g></Medalhao>
    <Medalhao x={780} y={1110} t={t} em={w('do') - 0.1} cor="#8CCB84" s={1.45} rotulo="Spring"><g transform="translate(24 6) scale(.3)"><Tesoura a={8 + 10 * Math.abs(Math.sin(t * 4))} /></g></Medalhao>
    <Medalhao x={300} y={1420} t={t} em={w('season') - 0.1} cor="#E9A25A" s={1.45} rotulo="Autumn"><g transform="translate(-4 14)"><Abelha t={t} s={0.86} dorme /></g></Medalhao>
  </Cam>
);
/* 8. o inverno: as hastes ficam de pé, os pássaros chegam */
const Inverno: Cena = ({ b, t, w }) => (
  <Cam de={[300, 1180, 1.4]} a={[540, 1040, 1]} k={pr(t, b.t0, 2.4)} t={t}><Jardim e="inverno" t={t} />
    {[[80, 560, 1], [250, 700, 1.1], [420, 600, 1.05], [600, 690, 1]].map(([x, h, s], i) => <g key={i} transform={`translate(${x} ${1590 + (i % 2) * 34})`}><Equinacea t={t} h={h} s={s} neve fase={i} /></g>)}
    <g transform={`translate(860 1630) rotate(${Math.sin(t) * 1.2})`} strokeLinejoin="round"><path d="M0 0 C-10 -300 10 -560 -30 -760" fill="none" stroke="#5E3B20" strokeWidth={42} /><path d="M0 0 C-10 -300 10 -560 -30 -760" fill="none" stroke="#B98A56" strokeWidth={28} /><g transform="translate(-60 -780) rotate(-24)">{Array.from({ length: 16 }, (_, i) => <path key={i} d="M-20 -118 L0 -178 L20 -118 Z" transform={`rotate(${i * 22.5})`} fill="#B98A56" stroke="#5E3B20" strokeWidth={4} />)}<circle r={128} fill="#4A2C1A" stroke="#2F180D" strokeWidth={6} />{Array.from({ length: 60 }, (_, i) => { const a = i * 2.4, r = Math.sqrt(i / 60) * 112; return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={8} fill={i % 3 ? '#8A5A30' : '#1D0E0B'} />; })}<path d="M-104 -78 C-60 -150 60 -150 104 -78 q-26 24 -50 0 q-30 28 -56 2 q-26 24 -50 0 q-26 20 -48 -2 Z" fill="#fff" stroke="#C3D2EC" strokeWidth={4} transform="rotate(24)" /></g></g>
    {[[262, 800, 0], [440, 930, 0.5]].map(([x, y, d], i) => { const k = pr(t, w('birds') - 0.5 + d * 0.6, 0.8); return k > 0 && <g key={i} transform={`translate(${lerp(-200, x, k)} ${lerp(500, y - 6, k)})`}><Pintassilgo t={t} bica={k > 0.95 ? Math.max(0, Math.sin(t * 9 + i)) * 0.8 : 0} s={0.95} /></g>; })}
    <Etiqueta x={540} y={1710} k={mo(t, w('standing') - 0.1)} tam={58} cor="#2F5F9A">Leave them up</Etiqueta>
  </Cam>
);
/* 9. a primavera: a tesoura corta à altura do joelho; a bota serve de régua */
const Primavera: Cena = ({ b, t, w }) => {
  const c = w('cut') + 0.1, X = [420, 560, 700, 840], C = [520, 400, 500, 360];
  const n = (t - c) / 0.42, sx = lerp(1300, X[Math.max(0, Math.min(3, Math.floor(n)))] ?? 420, pr(t, c - 0.6, 0.5)), i1 = Math.max(0, Math.min(3, Math.floor(n))), some = pr(t, c + 1.9, 0.5);
  return (
    <Cam de={[620, 1120, 1.3]} a={[540, 1060, 1]} k={pr(t, w('knee') - 0.6, 1.2)} t={t}><Jardim e="primavera" t={t} /><Raios t={t} k={0.6} />
      {X.map((x, i) => { const q = cl((t - c - i * 0.42) / 0.7), f = q > 0; return <g key={x} transform={`translate(${x} ${1610 + (i % 2) * 14})`}><Equinacea t={t} s={1} fase={i} {...(f ? { corte: C[i] } : { h: 760 - (i % 2) * 60 })} />{f && q < 1 && <g transform={`translate(${q * 120} ${-C[i] + q * q * 620}) rotate(${q * 84})`} opacity={cl((1 - q) * 5)}><Equinacea t={0} h={260} /></g>}<path d="M-46 4 q12 -44 20 0 M24 4 q10 -52 24 0" fill="none" stroke="#3F8A4C" strokeWidth={9} strokeLinecap="round" /></g>; })}
      <g transform={`translate(${sx + 40 + some * 700} ${1610 - C[i1]}) scale(.78)`}><Tesoura a={4 + 14 * Math.abs(Math.cos(Math.max(0, n) * Math.PI))} /></g>
      <g transform="translate(190 1650)" strokeLinejoin="round"><ellipse cy={4} rx={150} ry={20} fill="url(#sombra)" /><path d="M-64 -470 L-106 -2200 H132 L66 -470 Z" fill="#4A6FA8" stroke="#243C66" strokeWidth={6} /><path d="M-60 -540 q62 30 128 0" stroke="#243C66" strokeWidth={6} fill="none" /><path d="M-78 -440 H78 L70 -110 C110 -96 156 -84 160 -30 V0 H-74 Z" fill="#D9523A" stroke="#7E1F14" strokeWidth={6} /><path d="M-84 -462 H84 V-416 H-84 Z" fill="#F07A5C" stroke="#7E1F14" strokeWidth={6} /><path d="M-78 -26 H162 V4 H-78 Z" fill="#7E1F14" /><path d="M-48 -390 V-130" stroke="#fff" strokeWidth={12} opacity={0.4} strokeLinecap="round" /></g>
      <g opacity={mo(t, w('knee') - 0.2) > 0 ? 1 : 0}><path d={`M110 1090 H${lerp(110, 960, pr(t, w('knee') - 0.2, 0.6))}`} stroke="#fff" strokeWidth={11} strokeDasharray="26 18" strokeLinecap="round" /></g><Etiqueta x={600} y={1000} k={mo(t, w('knee'))} tam={62} cor="#1F6B45">Knee high</Etiqueta>
    </Cam>
  );
};
/* 10. o verão: as plantas novas sobem à volta dos tocos e as abelhas mudam-se */
const Verao: Cena = ({ b, t, w }) => {
  const g = pr(t, w('new') - 0.4, 1.5);
  return (
    <Cam de={[540, 1340, 1.45]} a={[540, 1050, 1]} k={pr(t, w('new') - 0.5, 1.6)} t={t}><Jardim e="verao" t={t} /><Raios t={t} />
      {[130, 330, 760, 960].map((x, i) => <g key={x} transform={`translate(${x} 1570) scale(1 ${Math.max(0.02, g)})`}><Equinacea t={t} h={560 + (i % 2) * 130} viva s={1.05 * Math.max(0.3, g)} fase={i} /></g>)}
      {[250, 450, 620, 840].map((x, i) => <g key={x} transform={`translate(${x} 1610)`}><Equinacea t={t} corte={[420, 520, 440, 330][i]} s={1.35} fase={i} /></g>)}
      {Array.from({ length: 24 }, (_, i) => { const x = 60 + i * 42, h = (170 + ((i * 53) % 150)) * g; return <path key={i} d={`M${x} 1660 C${x - 44} ${1660 - h * 0.4} ${x - 30} ${1660 - h * 0.8} ${x + Math.sin(t * 1.4 + i) * 9} ${1660 - h} C${x + 34} ${1660 - h * 0.7} ${x + 36} ${1660 - h * 0.3} ${x} 1660 Z`} fill={i % 2 ? '#5DA45A' : '#3F8A4C'} stroke="#1F5B3F" strokeWidth={4} />; })}
      {[[450, 860, -200, 700], [625, 960, 1300, 640]].map(([x, y, x0, y0], i) => <Voa key={i} t={t + i} de={[x0, y0]} a={[x + (i ? 70 : -70), y]} k={pr(t, w('bees') - 0.9 + i * 0.3, 1.1)} s={1.05} polen={!i} />)}<Po t={t} />
    </Cam>
  );
};
/* 11. o outono: a tesoura quer cortar; lá dentro dorme-se */
const Outono: Cena = ({ b, t, w }) => {
  const nao = w("don't") + 0.2, r = pr(t, nao + 0.5, 0.7), v = mo(t, w('asleep') - 0.7, 0.6);
  return (
    <Cam de={[640, 1160, 1.35]} a={[540, 1060, 1]} k={pr(t, nao, 1.5)} t={t}><Jardim e="outono" t={t} />
      {Array.from({ length: 12 }, (_, i) => { const q = (t * 0.22 + i / 12) % 1; return <path key={i} d="M0 26 C-22 10 -20 -18 0 -34 C20 -18 22 10 0 26 Z" fill={['#E08A33', '#C9502E', '#F0B94A'][i % 3]} stroke="#7A3A14" strokeWidth={3} transform={`translate(${((i * 173) % 1080) + Math.sin(q * 9 + i) * 50} ${500 + q * 1150}) rotate(${q * 400 + i * 50})`} />; })}
      {[130, 290, 780, 940].map((x, i) => <g key={x} transform={`translate(${x} ${1620 + (i % 2) * 18})`}><Equinacea t={t} corte={[430, 520, 480, 380][i]} s={1.35} fase={i} /></g>)}
      <g transform="translate(540 0)"><g transform="translate(0 1640)"><Equinacea t={0} corte={560} s={1.7} /></g></g>
      <g transform={`translate(540 1190) scale(${v})`}><circle r={300} fill="url(#halo)" /><circle r={214} fill="#FFF3D6" /><circle r={196} fill="#5B3A22" /><g transform="translate(6 20)"><Abelha t={t} s={1.75} dorme /></g><Zzz x={70} y={-50} t={t} s={1.2} /></g>
      <g transform={`translate(${lerp(1300, 800, pr(t, b.t0, 0.8)) + r * 640} 1000) rotate(-8) scale(.9)`}><Tesoura a={6 + 12 * Math.abs(Math.sin(t * 6))} /></g><Selo x={870} y={740} k={mo(t, nao) * 1.4} tipo="nao" />
    </Cam>
  );
};
/* 12. o resumo */
const Resumo: Cena = ({ t, w }) => (
  <Cam de={[540, 1010, 1]} a={[540, 1010, 1.03]} k={pr(t, w('leave'), 3.5)} t={t}><Fundo id="rs" c={['#4C8FA0', '#24566E', '#10283E']} /><Po t={t} />
    <Painel t={t} i={0} em={w('leave')} cor="#5C82C4" txt="Leave the|seeds"><g transform="translate(-60 110)">{[-90, 20, 120].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><Equinacea t={t} h={250 + (i % 2) * 40} s={0.72} neve fase={i} /></g>)}</g></Painel>
    <Painel t={t} i={1} em={w('cut')} cor="#4E9A5C" txt="Cut knee|high"><g transform="translate(-70 110)">{[-110, -30].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><Equinacea t={t} corte={230 - i * 60} s={0.9} /></g>)}<g transform="translate(110 -190) scale(.5)"><Tesoura a={7 + 9 * Math.abs(Math.sin(t * 5))} /></g></g></Painel>
    <Painel t={t} i={2} em={w('let')} cor="#D97F3C" txt="Let the|stubs stand"><g transform="translate(-60 110)">{[-110, 0, 110].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><Equinacea t={t} corte={[170, 220, 150][i]} s={0.95} /></g>)}<g transform={`translate(70 ${-225 + Math.sin(t * 5) * 8})`}><Abelha t={t} s={0.72} /></g></g></Painel>
  </Cam>
);
/* 13. o fim */
const Fim: Cena = ({ t, w }) => (
  <Cam de={[540, 1120, 1.35]} a={[540, 1010, 1.03]} k={pr(t, w('send') - 0.2, 2.6)} t={t}><Mesa modo="tarde" t={t} cor={['#4C8C8A', '#3F7A7B', '#1F4A52']} parede="#5B3A6B" /><Raios t={t} k={0.6} />
    <g transform="translate(300 1520)" strokeLinejoin="round"><ellipse cy={4} rx={150} ry={20} fill="url(#sombra)" />{[-46, 0, 48].map((x, i) => <g key={x} transform={`translate(${x} -150) rotate(${x * 0.2})`}><Equinacea t={t} h={[330, 430, 300][i]} s={0.85} fase={i} /></g>)}<path d="M-100 -240 Q0 -210 100 -240 L84 -10 Q0 14 -84 -10 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={5} /></g>
    <Voa t={t} de={[-150, 700]} a={[520, 960]} k={pr(t, w('someone') - 0.3, 1.4)} s={0.95} />
    <g transform={`translate(${lerp(1250, 820, pr(t, w('garden') - 0.7, 1))} 1500)`}><ellipse cy={6} rx={190} ry={28} fill="url(#sombra)" /><Gata t={t} olha={-0.9} /></g>
    <Guardar x={800} y={760} t={t} em={w('send')} tipo="enviar" /><Seguir t={t} em={w('follow')} /><Po t={t} cor="#FFE0A8" />
  </Cam>
);
const cenas: Cena[] = [Hook, NaoColmeia, Tuneis, Quarto, Quartos, Dormem, Passaro, Estacoes, Inverno, Primavera, Verao, Outono, Resumo, Fim];
export default cenas;
