// «Your plants are NOT cleaning your air!»: o narrador, o lírio-da-paz e as nuvens de fumo com cara.
import React from 'react';
import { Etiqueta, Gata, Po, Raios, Selo as SeloBase, Tampo, cl, lerp, mo, pr } from '../arte';
import { Pessoa, PlantaVaso, Vaso } from '../plantas';
import { AMEIXA, Azulejo, Cam, Fundo, Guardar, Mesa, Painel, Seguir, type Cena } from '../palco';

type Cor3 = [string, string, string];
const MAR: Cor3 = ['#1C565F', '#77C6C2', '#2E7F86'], CREME: Cor3 = ['#B49468', '#FFF3DA', '#D3B58A'], ROSA: Cor3 = ['#A8456A', '#F4A3BC', '#C75F86'], BARRO: Cor3 = ['#8E3B2E', '#E58A63', '#A94B38'];
const Selo: React.FC<{ x: number; y: number; k: number; z?: number; tipo: 'sim' | 'nao' }> = ({ x, y, k, z = 1.3, tipo }) => <g transform={`translate(${x} ${y}) scale(${z})`}><SeloBase x={0} y={0} k={k} tipo={tipo} /></g>;
/* o lírio-da-paz sem vaso: raiz em 0,0; folhas em lança e flores brancas; ~500 de alto */
const V = [['#8ACB7C', '#2F8350', '#0F4434', '#B5E2A0'], ['#A6DB86', '#3F9A5C', '#14523C', '#CDEFA9'], ['#6DB273', '#236B47', '#0B382D', '#9DD39B']];
const Lirio: React.FC<{ t: number; cresce?: number; simples?: boolean }> = ({ t, cresce = 1, simples }) => (
  <g strokeLinecap="round" strokeLinejoin="round" transform={`scale(${cresce})`}>
    {(simples ? [[-0.5, 400], [0.55, 380]] : [[-0.72, 420], [0.7, 440], [-0.22, 520], [0.24, 500]]).map(([q, h], i) => <g key={`f${i}`} transform={`rotate(${q * 42 + Math.sin(t * 1.2 + i) * 2})`}><path d={`M0 0 Q${q * 30} ${-h * 0.5} 0 ${-h}`} fill="none" stroke="#14523C" strokeWidth={13} /><path d={`M0 0 Q${q * 30} ${-h * 0.5} 0 ${-h}`} fill="none" stroke="#9CCB7C" strokeWidth={7} />
      <g transform={`translate(0 ${-h}) rotate(${q * 20})`}><path d="M0 20 C-62 -6 -66 -84 0 -152 C66 -84 62 -6 0 20 Z" fill="#FFFDF4" stroke="#8E9A74" strokeWidth={4} /><path d="M0 20 C62 -6 66 -84 0 -152 C22 -90 20 -30 0 20 Z" fill="#CFDDB8" opacity={0.7} /><rect x={-11} y={-78} width={22} height={88} rx={11} fill="#FFD23F" stroke="#A8700A" strokeWidth={4} /></g></g>)}
    {(simples ? [-3, 3, -2, 2, -1, 1, 0] : [-5, 5, -4, 4, -3, 3, -2, 2, -1, 1, 0]).map((q, i) => { const c = V[i % 3], n = simples ? 3 : 5, H = 380 - Math.abs(q / n) * 90 + (i % 3) * 22, k = q / n; return <g key={i} transform={`rotate(${k * 74 + Math.sin(t * 1.3 + i) * 1.8})`}><path d={`M0 0 V${-H * 0.45}`} stroke={c[2]} strokeWidth={12} /><path d={`M0 0 V${-H * 0.45}`} stroke={c[0]} strokeWidth={5} />
      <g transform={`translate(0 ${-H * 0.36}) rotate(${k * 24})`}><path d={`M0 0 C-58 ${-H * 0.2} -50 ${-H * 0.52} 0 ${-H * 0.72} C50 ${-H * 0.52} 58 ${-H * 0.2} 0 0 Z`} fill={c[1]} stroke={c[2]} strokeWidth={4} /><path d={`M0 0 C58 ${-H * 0.2} 50 ${-H * 0.52} 0 ${-H * 0.72} Z`} fill={c[2]} opacity={0.3} /><path d={`M0 -6 V${-H * 0.68} M0 ${-H * 0.14} Q-22 ${-H * 0.22} -34 ${-H * 0.32} M0 ${-H * 0.14} Q22 ${-H * 0.22} 34 ${-H * 0.32} M0 ${-H * 0.32} Q-18 ${-H * 0.4} -28 ${-H * 0.49} M0 ${-H * 0.32} Q18 ${-H * 0.4} 28 ${-H * 0.49}`} fill="none" stroke={c[3]} strokeWidth={3.5} opacity={0.75} /><path d={`M-30 ${-H * 0.22} Q-36 ${-H * 0.4} -16 ${-H * 0.56}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.4} /></g></g>; })}</g>
);
const LirioVaso: React.FC<{ t: number; id: string; s?: number; vaso?: Cor3; simples?: boolean }> = ({ t, id, s = 1, vaso = MAR, simples }) => <g transform={`scale(${s})`}><g transform="translate(0 -236)"><Lirio t={t} simples={simples} /></g><Vaso cor={vaso} id={`l${id}`} /></g>;
/* a nuvem de poluição, com cara de quem não se vai embora; centro em 0,0, ~130 de largo */
const Fumo: React.FC<{ x: number; y: number; k?: number; t: number; i?: number; humor?: 'troca' | 'medo'; o?: number }> = ({ x, y, k = 1, t, i = 0, humor = 'troca', o = 1 }) => k <= 0.02 ? null : (
  <g transform={`translate(${x + Math.sin(t * 1.3 + i * 2) * 10} ${y + Math.cos(t * 1.7 + i) * 9}) scale(${k}) rotate(${Math.sin(t + i) * 6})`} opacity={o} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-60 24 C-90 10 -78 -28 -46 -24 C-44 -62 6 -70 22 -42 C52 -54 78 -24 60 0 C80 22 56 46 32 36 C14 56 -18 54 -28 38 C-44 46 -60 40 -60 24 Z" fill={['#8E7FA8', '#A08A9A', '#7C88A6'][i % 3]} stroke="#3A2A4E" strokeWidth={5} /><path d="M-40 -14 Q-32 -46 0 -46" fill="none" stroke="#fff" strokeWidth={7} opacity={0.45} />
    {[-20, 18].map((q) => <g key={q}><circle cx={q} cy={-6} r={12} fill="#FFFDF6" stroke="#3A2A4E" strokeWidth={3.5} /><circle cx={q + (humor === 'medo' ? -4 : 2)} cy={-4} r={5.5} fill="#1B0A1E" /></g>)}
    {humor === 'medo' ? <ellipse cx={0} cy={22} rx={8} ry={10} fill="#3A1A3E" /> : <path d="M-16 16 Q2 34 20 14" fill="none" stroke="#3A2A4E" strokeWidth={5} />}</g>
);
const Vento: React.FC<{ d: string; t: number; k?: number; cor?: string; w?: number }> = ({ d, t, k = 1, cor = '#fff', w = 13 }) => k <= 0 ? null : <path d={d} fill="none" stroke={cor} strokeWidth={w} strokeLinecap="round" strokeDasharray="120 70" strokeDashoffset={-t * 330} opacity={0.85 * k} />;
/* janela de duas folhas que se abre (k 0..1): lá fora céu de sol ou de neve */
const JanelaAbre: React.FC<{ id: string; x: number; y: number; w: number; h: number; k: number; t: number; neve?: boolean }> = ({ id, x, y, w, h, k, t, neve }) => (
  <g transform={`translate(${x} ${y})`} strokeLinejoin="round"><defs><linearGradient id={`ja${id}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={neve ? '#7FA4DA' : '#6CC3EA'} /><stop offset="1" stopColor={neve ? '#EAF1FB' : '#FFF3C9'} /></linearGradient><clipPath id={`jc${id}`}><rect width={w} height={h} /></clipPath></defs>
    <rect x={-26} y={-26} width={w + 52} height={h + 52} rx={12} fill="url(#caixilho)" stroke="#8F7350" strokeWidth={5} />
    <g clipPath={`url(#jc${id})`}><rect width={w} height={h} fill={`url(#ja${id})`} /><circle cx={w * 0.72} cy={h * 0.3} r={w * 0.4} fill="url(#luz)" />{[0, 1].map((i) => <g key={i} transform={`translate(${((t * 16 + i * w * 0.6) % (w + 200)) - 100} ${h * (0.2 + i * 0.17)}) scale(${w / 620})`}><path d="M-70 20 C-100 20 -96 -20 -62 -16 C-54 -56 10 -56 16 -20 C60 -30 76 20 40 20 Z" fill="#fff" opacity={0.9} /></g>)}
      <path d={`M0 ${h} V${h * 0.72} Q${w * 0.3} ${h * 0.58} ${w * 0.6} ${h * 0.72} T${w} ${h * 0.68} V${h} Z`} fill={neve ? '#F5F9FF' : '#6FB07A'} stroke={neve ? '#B8CBE8' : '#3F8055'} strokeWidth={4} />{neve && Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 97 + t * 20) % w} cy={(i * 61 + t * 90) % h} r={4 + (i % 3) * 2} fill="#fff" />)}</g>
    {[0, 1].map((d) => <g key={d} transform={`translate(${d ? w : 0} 0) scale(${(d ? -1 : 1) * lerp(1, 0.24, k)} ${1 + k * 0.06}) translate(0 ${-k * h * 0.03})`}><path d={`M0 0 H${w / 2} V${h} H0 Z M26 26 V${h - 26} H${w / 2 - 26} V26 Z`} fillRule="evenodd" fill="#FFF8EA" stroke="#8F7350" strokeWidth={5} /><rect x={26} y={26} width={w / 2 - 52} height={h - 52} fill="#DFF4FA" opacity={0.38} /><path d={`M26 ${h / 2} H${w / 2 - 26}`} stroke="#FFF8EA" strokeWidth={18} /><path d={`M${w * 0.1} ${h * 0.4} L${w * 0.32} ${h * 0.12}`} stroke="#fff" strokeWidth={12} opacity={0.6} strokeLinecap="round" /></g>)}</g>
);
const Exaustor: React.FC<{ on: number; t: number }> = ({ on, t }) => <g strokeLinejoin="round"><path d="M-90 -900 H90 V-170 H-90 Z" fill="url(#metal)" stroke="#3E4D57" strokeWidth={6} /><path d="M-90 -180 H90 L270 -20 V40 H-270 V-20 Z" fill="url(#metal)" stroke="#3E4D57" strokeWidth={6} /><rect x={-240} y={4} width={480} height={22} rx={8} fill="#3E4D57" /><circle cx={190} cy={-14} r={13} fill={on > 0.5 ? '#4BE07A' : '#DE3F3F'} stroke="#2B3740" strokeWidth={4} /><path d="M-230 40 L-330 560 H330 L230 40 Z" fill="#FFF3B8" opacity={0.3 * on * (0.9 + 0.1 * Math.sin(t * 5))} /></g>;

/* 0. o vaso-purificador: no «NOT» apaga-se, e o fumo ri-se */
const Hook: Cena = ({ t, w }) => {
  const e = w('not') - 0.08, off = t > e, k = mo(t, e, 0.4);
  return (
    <Cam de={[540, 1420, 1.65]} a={[540, 1040, 1]} k={pr(t, 0.3, 1.2)} t={t}><Fundo id="a0" c={['#FFE08F', '#FF9D5C', '#C9405E']} /><Raios t={t} /><path d="M-400 1500 H1480 V2400 H-400 Z" fill="#7A2450" /><circle cx={540} cy={1060} r={560} fill="url(#halo)" opacity={0.7} />
      <g transform={`translate(${540 + Math.sin(t * 40) * 5 * cl(1 - Math.abs(t - e - 0.2) * 3)} 1610)`}><g transform="translate(0 -350) scale(1.04)"><Lirio t={t} /></g>
        <path d="M-250 -370 H250 L214 -10 Q0 26 -214 -10 Z" fill="url(#branco)" stroke="#5E4A58" strokeWidth={7} strokeLinejoin="round" /><rect x={-268} y={-400} width={536} height={62} rx={24} fill="#FFFDF6" stroke="#5E4A58" strokeWidth={7} />
        <circle cx={-70} cy={-180} r={118} fill="#2E4A5A" stroke="#5E4A58" strokeWidth={7} /><g transform={`translate(-70 -180) rotate(${off ? e * 620 + (1 - Math.exp(-(t - e) * 3)) * 200 : t * 620})`}>{[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0 C-44 -30 -34 -92 14 -100 C34 -70 26 -30 0 0 Z" fill="#8FDCEB" transform={`rotate(${a})`} />)}<circle r={20} fill="#FFFDF6" /></g>{[40, 78].map((r) => <circle key={r} cx={-70} cy={-180} r={r} fill="none" stroke="#FFFDF6" strokeWidth={5} opacity={0.6} />)}
        <circle cx={128} cy={-216} r={36} fill={off ? '#DE3F3F' : '#3FCF72'} stroke="#5E4A58" strokeWidth={6} /><circle cx={118} cy={-228} r={9} fill="#fff" opacity={0.8} /><rect x={76} y={-140} width={104} height={20} rx={10} fill="#C9B6A4" /><rect x={82} y={-104} width={88} height={20} rx={10} fill="#C9B6A4" /></g>
      {[[150, 1130, 1.25], [940, 1060, 1.35], [190, 830, 1], [900, 780, 1.05], [960, 1370, 1.1], [130, 1420, 1]].map(([x, y, s], i) => <Fumo key={i} x={lerp(540 + (x - 540) * 1.9, x, mo(t, 0.15 + i * 0.1, 0.7))} y={y - (off ? Math.abs(Math.sin(t * 7 + i)) * 22 : 0)} k={s} t={t} i={i} />)}
      <Selo x={820} y={1560} k={k} z={1.75} tipo="nao" /></Cam>
  );
};
/* 1. a sala cheia de fumo; a folha só come um, pequenino */
const Pouco: Cena = ({ b, t, w }) => {
  const e = w('little') - 0.4, p = pr(t, e, 0.8), cheia = w('real') - 0.5;
  return (
    <Cam de={[620, 1100, 1.28]} a={[540, 1050, 1]} k={pr(t, w('far') - 0.3, 1.2)} t={t}><Fundo id="a1" c={['#BFE7DF', '#6DB8B4', '#245E6E']} /><path d="M-60 1420 V1130 Q-60 1060 10 1060 H330 Q400 1060 400 1130 V1420 Z" fill="#E2728F" stroke="#7E1F4D" strokeWidth={6} /><rect x={60} y={1120} width={180} height={170} rx={34} fill="#FFD23F" stroke="#9C6212" strokeWidth={5} transform="rotate(-8 150 1200)" /><Tampo y={1400} />
      <g transform="translate(600 1570)"><LirioVaso t={t} id="a1" s={1.16} vaso={CREME} /></g>
      <Fumo x={lerp(880, 700, p)} y={lerp(860, 1050, p)} k={0.62 * (1 - p)} t={t} i={1} humor="medo" />{p >= 1 && t < e + 1.4 && [0, 60, 120, 180, 240, 300].map((a) => <path key={a} d={`M0 ${-26 - (t - e - 0.8) * 90} v-24`} stroke="#fff" strokeWidth={9} strokeLinecap="round" transform={`translate(700 1050) rotate(${a})`} opacity={cl(1 - (t - e - 0.8) * 1.8)} />)}
      {Array.from({ length: 15 }, (_, i) => <Fumo key={i} x={[130, 330, 540, 760, 950, 110, 300, 860, 990, 80, 250, 960, 440, 700, 880][i]} y={[620, 740, 600, 690, 820, 900, 980, 1030, 1160, 1250, 1400, 1420, 1560, 1620, 1580][i]} k={(0.85 + (i % 4) * 0.14) * mo(t, cheia + i * 0.05, 0.4)} t={t} i={i} />)}
      <Etiqueta x={540} y={1710} k={mo(t, cheia + 0.9)} tam={56} cor="#5A3A7E">Still here!</Etiqueta></Cam>
  );
};
/* 2. a caixa de vidro fechada: aqui o fumo some-se, um a um */
const Caixa: Cena = ({ b, t, w }) => {
  const e = w('clear') - 0.9, d = Math.max(1.6, w('story') - e - 0.2), k = cl((t - e) / d);
  return (
    <Cam de={[540, 800, 1.4]} a={[540, 1060, 1]} k={pr(t, b.t0 + 0.1, 1.7)} t={t}><Fundo id="a2" c={['#F7D6F0', '#B57CC8', '#4B2272']} /><circle cx={540} cy={1060} r={640} fill="url(#luz)" opacity={0.6} /><Tampo y={1500} escuro />
      <rect x={200} y={690} width={680} height={900} rx={26} fill="#E9FBFF" opacity={lerp(0.3, 0.62, k)} /><g transform="translate(540 1580)"><LirioVaso t={t} id="a2" s={0.94} vaso={ROSA} /></g>
      {[[310, 800], [760, 790], [300, 1110], [790, 1130], [320, 1430], [770, 1440]].map(([x, y], i) => { const q = cl(k * 6 - i); return <Fumo key={i} x={lerp(x, 540, q * 0.7)} y={lerp(y, 1120, q * 0.7)} k={0.92 * (1 - q)} t={t} i={i} humor="medo" />; })}
      <g strokeLinejoin="round" strokeLinecap="round"><rect x={200} y={690} width={680} height={900} rx={26} fill="#BFEFFA" fillOpacity={0.14} stroke="#E9FBFF" strokeWidth={15} /><path d="M250 1000 L480 740 M250 1130 L600 740" stroke="#fff" strokeWidth={20} opacity={0.45} /><g transform={`translate(0 ${lerp(-420, 0, mo(t, w('sealed') - 0.3, 0.5))})`}><rect x={176} y={650} width={728} height={54} rx={20} fill="#FFC94D" stroke="#8A560A" strokeWidth={6} />{[250, 830].map((x) => <rect key={x} x={x - 26} y={634} width={52} height={104} rx={14} fill="url(#metal)" stroke="#3E4D57" strokeWidth={5} />)}</g></g>
      {k >= 1 && [[300, 820], [780, 860], [320, 1240], [790, 1300]].map(([x, y], i) => <path key={i} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill="#fff" transform={`translate(${x} ${y}) scale(${1.8 * Math.abs(Math.sin(t * 3 + i))})`} />)}
      <Etiqueta x={540} y={1670} k={mo(t, w('sealed'))} tam={58}>Small sealed box</Etiqueta></Cam>
  );
};
/* 3. a casa em corte: o ar entra e sai por todo o lado */
const Casa: Cena = ({ b, t, w }) => {
  const a = pr(t, w('slips') - 0.3, 0.8);
  return (
    <Cam de={[540, 1240, 1.5]} a={[540, 1060, 1]} k={pr(t, w('air') - 0.5, 1.5)} t={t}><Fundo id="a3" c={['#FFF0C2', '#8ED0EA', '#3A7FC0']} cy={0.8} /><path d="M-400 1540 Q540 1460 1480 1540 V2400 H-400 Z" fill="#5FA868" stroke="#2C6547" strokeWidth={6} />{[60, 1010].map((x, i) => <g key={x} transform={`translate(${x} 1530)`}><path d="M0 0 V-170" stroke="#7A4A2C" strokeWidth={26} /><circle cy={-230 + i * 20} r={104} fill="#3F9A5C" stroke="#14523C" strokeWidth={5} /><circle cx={-26} cy={-262} r={44} fill="#8ACB7C" opacity={0.7} /></g>)}
      <g strokeLinejoin="round" strokeLinecap="round"><path d="M200 900 H880 V1570 H200 Z" fill="#FFF3DA" stroke="#6E3A22" strokeWidth={18} /><path d="M209 909 H871 V1220 H209 Z" fill="#F7B7A0" /><path d="M209 1238 H871 V1561 H209 Z" fill="#9AD3C6" /><path d="M200 1229 H880" stroke="#6E3A22" strokeWidth={18} /><rect x={720} y={640} width={80} height={170} fill="#C9553F" stroke="#6E3A22" strokeWidth={8} /><path d="M130 916 L540 610 L950 916 Z" fill="#DE5B45" stroke="#6E3A22" strokeWidth={14} /><path d="M250 880 H830 M350 806 H730 M450 732 H630" stroke="#A83A2E" strokeWidth={9} />
        <rect x={186} y={980} width={28} height={150} fill="#BFE9F7" stroke="#6E3A22" strokeWidth={6} /><rect x={866} y={980} width={28} height={150} fill="#BFE9F7" stroke="#6E3A22" strokeWidth={6} /><rect x={866} y={1330} width={28} height={232} fill="#FFC94D" stroke="#6E3A22" strokeWidth={6} /><rect x={186} y={1320} width={28} height={130} fill="#BFE9F7" stroke="#6E3A22" strokeWidth={6} />
        <path d="M300 1216 V1120 H620 V1216 M300 1160 H620" fill="#8755BF" stroke="#432457" strokeWidth={7} /><rect x={310} y={1096} width={100} height={50} rx={18} fill="#fff" stroke="#432457" strokeWidth={5} /><path d="M290 1560 V1440 Q290 1410 320 1410 H520 Q550 1410 550 1440 V1560 Z" fill="#E2728F" stroke="#7E1F4D" strokeWidth={7} /></g>
      <g transform="translate(730 1216)"><LirioVaso t={t} id="a3a" s={0.34} simples /></g><g transform="translate(690 1558)"><LirioVaso t={t + 2} id="a3b" s={0.4} vaso={BARRO} simples /></g>
      {[['M-60 1040 C120 1010 300 1080 520 1030 S800 1080 1140 1010', 0], ['M1140 1480 C900 1500 760 1400 560 1450 S300 1370 -60 1390', 0.3], ['M420 1540 C560 1380 420 1240 560 1100 S700 900 760 560', 0.7]].map(([d, q], i) => <g key={i}><Vento d={d as string} t={t + i} k={cl(a * 2 - (q as number))} cor="#2F8FC0" w={20} /><Vento d={d as string} t={t + i} k={cl(a * 2 - (q as number))} w={11} /></g>)}
      {[0, 1, 2].map((i) => { const p = ((t - b.t0) * 0.34 + i / 3) % 1; return <Fumo key={i} x={lerp(300, 1180, p)} y={1040 + i * 180 + Math.sin(p * 9) * 30} k={0.55 * cl(p * 6) * a} t={t} i={i} humor="medo" />; })}
      <Etiqueta x={540} y={1670} k={mo(t, w('gaps') - 0.1)} tam={58} cor="#1F6E8C">In and out, all day</Etiqueta></Cam>
  );
};
/* 4. duas pistas: a folha puxa um; o vento leva-os todos */
const Corrida: Cena = ({ b, t, w }) => {
  const e = w('carries') - 0.5, p = cl((t - e) / 1.6), q = cl((t - b.t0) / 6);
  return (
    <Cam de={[540, 1130, 1.1]} a={[540, 1060, 1]} k={pr(t, w('faster') - 0.7, 1.2)} t={t}>
      <rect x={-400} y={-400} width={1880} height={1470} fill="#F2B33D" /><rect x={-400} y={1070} width={1880} height={1400} fill="#2F8F96" /><rect x={-400} y={1056} width={1880} height={22} fill="#FFF7E6" />
      <ellipse cx={230} cy={1010} rx={230} ry={24} fill="#8A560A" opacity={0.4} /><g transform="translate(230 1010)"><LirioVaso t={t} id="a4" s={0.62} vaso={ROSA} /></g>{[0, 1, 2, 3, 4, 5].map((i) => <Fumo key={i} x={[520, 690, 860, 600, 780, 950][i] - q * 46} y={[700, 660, 710, 890, 870, 900][i]} k={0.95} t={t} i={i} />)}
      <JanelaAbre id="a4" x={70} y={1170} w={320} h={400} k={pr(t, e - 0.5, 0.6)} t={t} />{[1220, 1330, 1440, 1550].map((y, i) => <Vento key={y} d={`M330 ${y} C520 ${y - 50} 700 ${y + 50} 1200 ${y - 10}`} t={t * 1.6 + i} k={cl((t - e + 0.2) * 3)} w={15} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => { const k = cl(p * 1.7 - (5 - i) * 0.1); return <Fumo key={i} x={[520, 690, 860, 600, 780, 950][i] + k * k * 900} y={[1260, 1230, 1280, 1460, 1440, 1480][i] - Math.sin(k * 3) * 70} k={0.95} t={t + k * 4} i={i} humor={k > 0 ? 'medo' : 'troca'} />; })}
      <Etiqueta x={760} y={1010} k={mo(t, w('leaves') - 0.1)} tam={54} cor="#7E3A0E">Leaves</Etiqueta><Etiqueta x={760} y={1620} k={mo(t, w('moving'))} tam={54} cor="#123F47">Moving air</Etiqueta><Selo x={900} y={1350} k={mo(t, w('faster'))} tipo="sim" z={1.4} /></Cam>
  );
};
/* 5. dez por metro quadrado: o sofá desaparece; a gata salta de lá de dentro */
const Selva: Cena = ({ b, t, w }) => {
  const e = w('ten') - 0.5, g = w('sofa') - 0.15, pl = Array.from({ length: 30 }, (_, i) => ({ f: Math.floor(i / 6), c: i % 6, o: (i * 11) % 30 }));
  return (
    <Cam de={[540, 1200, 1.3]} a={[540, 1060, 1]} k={pr(t, e, 1.8)} t={t}><Fundo id="a5" c={['#FFD3C2', '#EE8E86', '#8C3A62']} /><rect x={-400} y={1330} width={1880} height={1100} fill="#E8B87C" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${540 + (i - 4) * 150} 1330 L${540 + (i - 4) * 330} 2100`} stroke="#A8703A" strokeWidth={6} />)}{[1400, 1500, 1640].map((y) => <path key={y} d={`M-400 ${y} H1480`} stroke="#A8703A" strokeWidth={6} />)}
      <g strokeLinejoin="round"><path d="M130 1470 V1050 Q130 940 240 940 H840 Q950 940 950 1050 V1470 Z" fill="#3E7F86" stroke="#1C4B52" strokeWidth={8} /><path d="M210 1210 H870 V1400 H210 Z" fill="#5FA9AE" stroke="#1C4B52" strokeWidth={7} /><path d="M540 1210 V1400" stroke="#1C4B52" strokeWidth={7} /><rect x={90} y={1130} width={140} height={350} rx={56} fill="#4B9097" stroke="#1C4B52" strokeWidth={8} /><rect x={850} y={1130} width={140} height={350} rx={56} fill="#4B9097" stroke="#1C4B52" strokeWidth={8} /><rect x={270} y={1050} width={170} height={170} rx={34} fill="#FFD23F" stroke="#9C6212" strokeWidth={6} transform="rotate(-9 350 1130)" /></g>
      {pl.map(({ f, c, o }, i) => { const k = mo(t, e + o * 0.075, 0.4); return <React.Fragment key={i}>{i === 18 && t > g && <g transform={`translate(560 ${1560 - mo(t, g, 0.45) * 300}) scale(1.12)`}><Gata t={t} olha={Math.sin(t * 2)} /></g>}{k > 0 && <g transform={`translate(${50 + c * 196 + (f % 2) * 80} ${1290 + f * 92}) scale(${k} ${k})`}><LirioVaso t={t + i} id={`a5${i}`} s={0.56} vaso={[MAR, ROSA, CREME, BARRO][(i * 3 + f) % 4]} simples /></g>}</React.Fragment>; })}
      <Etiqueta x={540} y={640} k={mo(t, w('ten'))} tam={66} cor="#7E1F4D">10+ per square metre</Etiqueta></Cam>
  );
};
/* 6. a janela abre-se de par em par e a luz entra */
const Abre: Cena = ({ b, t, w }) => {
  const k = mo(t, w('really') - 0.3, 0.8);
  return (
    <Cam de={[540, 1040, 0.98]} a={[540, 980, 1.16]} k={pr(t, b.t0 + 0.2, 2.2)} t={t}><rect x={-400} y={-400} width={1880} height={2720} fill="#E2728F" />{Array.from({ length: 14 }, (_, i) => <rect key={i} x={-380 + i * 140} y={-400} width={54} height={2800} fill="#fff" opacity={0.1} />)}
      <JanelaAbre id="a6" x={200} y={560} w={680} h={860} k={cl(k, 0, 1.06)} t={t} /><circle cx={540} cy={980} r={700 * cl(k)} fill="url(#luz)" opacity={0.5} />
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d > 0 ? 1080 : 0} 0) scale(${-d} 1)`}>{[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 70} 480 C${i * 74} 900 ${30 + i * 74 + k * 90} 1200 ${i * 62 + k * (130 + Math.sin(t * 3 + i) * 50)} 1560 L${76 + i * 62 + k * (130 + Math.sin(t * 3 + i + 0.6) * 50)} 1550 C${120 + i * 74 + k * 60} 1200 ${80 + i * 74} 900 ${14 + i * 70} 480 Z`} fill={i % 2 ? '#FFD98A' : '#FFC94D'} stroke="#A8700A" strokeWidth={5} />)}</g>)}<rect x={-100} y={462} width={1280} height={28} rx={14} fill="#7E4426" stroke="#4A2417" strokeWidth={5} />
      <rect x={130} y={1448} width={820} height={60} rx={12} fill="url(#caixilho)" stroke="#8F7350" strokeWidth={5} /><g transform="translate(540 1452)"><LirioVaso t={t} id="a6" s={0.62} simples /></g>
      {[760, 980, 1200].map((y, i) => <Vento key={y} d={`M540 ${y - 60} C${i % 2 ? 300 : 780} ${y} ${i % 2 ? 260 : 860} ${y + 300} ${i % 2 ? -60 : 1160} ${y + 420}`} t={t + i} k={cl(k)} />)}
      {Array.from({ length: 9 }, (_, i) => { const p = ((t - b.t0) * 0.45 + i / 9) % 1; return <path key={i} d="M0 30 C-26 10 -22 -22 0 -42 C22 -22 26 10 0 30 Z" fill={i % 2 ? '#8ACB7C' : '#3F9A5C'} stroke="#14523C" strokeWidth={3} transform={`translate(${540 + Math.cos(i * 2.4) * p * 620} ${960 + p * 560 * (0.4 + (i % 3) * 0.3)}) rotate(${p * 400 + i * 50})`} opacity={cl(k) * (1 - p * 0.4)} />; })}</Cam>
  );
};
/* 7. a cozinha: o exaustor chupa o fumo da frigideira; ou a janela ao lado */
const Cozinha: Cena = ({ b, t, w }) => {
  const e = w('hood') - 0.3, on = cl((t - e) * 4), j = pr(t, w('open') - 0.1, 0.7);
  return (
    <Cam de={[640, 1340, 1.4]} a={[540, 1040, 1]} k={pr(t, e - 0.3, 1.3)} t={t}><Azulejo a="#F7D9A0" b="#F2CC88" junta="#D9A860" />
      <JanelaAbre id="a7" x={60} y={720} w={290} h={440} k={j} t={t} /><g transform="translate(690 800)"><Exaustor on={on} t={t} /></g>
      <Tampo y={1480} /><g transform="translate(690 1480)" strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-26} width={580} height={40} rx={12} fill="#2B3740" stroke="#111A20" strokeWidth={5} />{[-60, -20, 20, 60].map((x, i) => <path key={x} d={`M${x - 16} -28 Q${x} ${-70 - Math.sin(t * 13 + i) * 12} ${x + 16} -28 Z`} fill="#3DA6F0" stroke="#BFE9F7" strokeWidth={4} />)}<path d="M150 -110 L400 -150" stroke="#2A1B1E" strokeWidth={36} /><path d="M-176 -130 H176 L150 -66 Q0 -50 -150 -66 Z" fill="#4A4F5E" stroke="#1B1E28" strokeWidth={6} /><ellipse cy={-130} rx={176} ry={30} fill="#2A2E3A" stroke="#1B1E28" strokeWidth={6} />{[[-90, '#DE3F3F'], [-30, '#F8C22F'], [34, '#57A357'], [94, '#DE3F3F'], [0, '#F58A2C']].map(([x, c], i) => <g key={i} transform={`translate(${x} ${-138 - Math.abs(Math.sin(t * 5 + i * 1.3)) * 26}) rotate(${i * 40 + t * 60})`}><rect x={-22} y={-14} width={44} height={28} rx={9} fill={c as string} stroke="#4A1D16" strokeWidth={4} /></g>)}</g>
      <g transform="translate(200 1500) scale(.66)"><PlantaVaso forma="folhas" t={t} s={0.9} vaso={ROSA} id="a7p" /></g>
      {Array.from({ length: 8 }, (_, i) => { const p = ((t - b.t0) * 0.5 + i / 8) % 1, x0 = 690 + Math.sin(i * 2.3) * (on ? 150 : 250); return <Fumo key={i} x={lerp(x0, on ? 690 : x0 + Math.sin(i) * 160, p)} y={lerp(1330, on ? 850 : 760, p)} k={0.8 * cl(p * 5) * (on ? 1 - p * 0.75 : cl((1 - p) * 4))} t={t} i={i} humor={on ? 'medo' : 'troca'} />; })}
      {[860, 980].map((y, i) => <Vento key={y} d={`M560 ${y + 200} C440 ${y + 120} 360 ${y + 30} 120 ${y}`} t={t + i} k={j} />)}
      <Etiqueta x={690} y={1630} k={mo(t, e + 0.2)} tam={60} cor="#A8303A">Hood on!</Etiqueta></Cam>
  );
};
/* 8. a pintar a parede: o rolo sobe e desce, o cheiro sai pela janela */
const Pinta: Cena = ({ b, t, w }) => {
  const p = cl((t - b.t0 + 0.2) / 2.2), j = pr(t, w('open') - 0.3, 0.7), ry = 1010 + Math.sin(t * 3.4) * 280, x = 560 + p * 330;
  return (
    <Cam de={[640, 1060, 1.12]} a={[540, 1050, 1]} k={pr(t, w('open') - 0.6, 1.2)} t={t}><rect x={-400} y={-400} width={1880} height={2720} fill="#F3E6D2" /><path d={`M480 ${560} Q500 540 530 560 H${x} V1440 H480 Z`} fill="#3FB0A6" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${530 + i * 76} 1436 v${30 + (i % 3) * 26}`} stroke="#3FB0A6" strokeWidth={20} strokeLinecap="round" opacity={x > 530 + i * 76 ? 1 : 0} />)}<rect x={-400} y={1500} width={1880} height={940} fill="#C9905C" /><rect x={-400} y={1476} width={1880} height={36} fill="#FFFDF6" stroke="#B9A68A" strokeWidth={4} />
      <JanelaAbre id="a8" x={80} y={740} w={330} h={520} k={j} t={t} />
      <g strokeLinecap="round" strokeLinejoin="round"><path d={`M${x + 10} ${ry + 60} L${x + 190} ${ry + 460}`} stroke="#4A2417" strokeWidth={34} /><path d={`M${x + 10} ${ry + 60} L${x + 190} ${ry + 460}`} stroke="#E2A04E" strokeWidth={22} /><path d={`M${x + 84} ${ry} V${ry + 64} H${x + 10}`} fill="none" stroke="#56646E" strokeWidth={14} /><rect x={x - 96} y={ry - 44} width={180} height={88} rx={30} fill="#58CFC4" stroke="#17695F" strokeWidth={6} /><path d={`M${x - 70} ${ry - 20} H${x + 40}`} stroke="#D3F7F2" strokeWidth={10} /></g>
      <g transform="translate(330 1640)" strokeLinejoin="round"><ellipse cy={4} rx={160} ry={22} fill="url(#sombra)" /><path d="M-116 -190 H116 L98 0 Q0 20 -98 0 Z" fill="url(#metal)" stroke="#3E4D57" strokeWidth={6} /><ellipse cy={-190} rx={116} ry={28} fill="#3FB0A6" stroke="#3E4D57" strokeWidth={6} /><path d="M-90 -172 v70 q16 20 30 0 v-40 q14 18 28 0 v-20" fill="#3FB0A6" stroke="#17695F" strokeWidth={4} /></g>
      {Array.from({ length: 7 }, (_, i) => { const q = ((t - b.t0) * 0.42 + i / 7) % 1, sx = 560 + (i % 4) * 110, sy = 700 + ((i * 173) % 620); return <Fumo key={i} x={lerp(sx, j > 0.3 ? 230 : sx + 50, q)} y={lerp(sy, j > 0.3 ? 980 : sy - 190, q)} k={0.85 * cl(q * 5) * cl((1 - q) * 3)} t={t} i={i} humor={j > 0.3 ? 'medo' : 'troca'} />; })}
      {[860, 1000, 1130].map((y, i) => <Vento key={y} d={`M760 ${y + 60} C600 ${y - 50} 430 ${y + 50} 190 ${y}`} t={t + i} k={j} />)}
      <Etiqueta x={540} y={1700} k={mo(t, w('wide') - 0.1)} tam={58} cor="#17695F">Windows wide open</Etiqueta></Cam>
  );
};
/* 9. o quarto de manhã, com neve lá fora: o ar pesado sai, entra o fresco */
const Quarto: Cena = ({ b, t, w }) => {
  const j = pr(t, w('let') - 0.1, 0.7), h = 1 - pr(t, w('fresh') - 0.2, 1.3), re = Math.sin(t * 1.8) * 7;
  return (
    <Cam de={[560, 1380, 1.45]} a={[540, 1050, 1]} k={pr(t, w('morning') - 0.2, 1.6)} t={t}><Fundo id="a9" c={['#D5C6F5', '#9A86D8', '#4E3F96']} /><JanelaAbre id="a9" x={300} y={580} w={480} h={500} k={j} t={t} neve />
      <rect x={-400} y={1560} width={1880} height={900} fill="#6B4A7E" /><g strokeLinejoin="round"><path d="M90 1620 V1130 Q90 1080 150 1080 H190 V1620 Z" fill="#B87A44" stroke="#5E3418" strokeWidth={7} /><rect x={170} y={1420} width={820} height={200} rx={24} fill="#FFF6EE" stroke="#B9A0C8" strokeWidth={6} /><rect x={196} y={1290} width={300} height={150} rx={64} fill="#fff" stroke="#B9A0C8" strokeWidth={6} />
        <g transform="translate(360 1440) scale(.92)"><Gata t={t} olha={j > 0.3 ? 0.9 : 0} /></g>
        <path d={`M230 1450 C330 ${1366 + re} 520 ${1310 + re} 720 ${1330 + re} C880 ${1330 + re} 1000 1380 1000 1470 V1600 Q620 1640 230 1600 Z`} fill="#F2A63D" stroke="#8F4C10" strokeWidth={7} />{[[440, 1470], [620, 1420], [800, 1450], [540, 1560], [740, 1550], [900, 1540]].map(([x, y], i) => <circle key={i} cx={x} cy={y + re * 0.5} r={22} fill={i % 2 ? '#FFF3D6' : '#DE5B45'} />)}<path d="M230 1450 Q420 1400 560 1480 Q400 1510 240 1504 Z" fill="#FFF3D6" stroke="#8F4C10" strokeWidth={6} /><rect x={950} y={1300} width={56} height={330} rx={16} fill="#B87A44" stroke="#5E3418" strokeWidth={7} /></g>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#A8A04A" opacity={0.36 * h} />{[0, 1, 2, 3, 4, 5].map((i) => <Fumo key={i} x={lerp([180, 860, 620, 930, 130, 720][i], 540, 1 - h)} y={lerp([820, 800, 1180, 1110, 1010, 1250][i], 820, 1 - h)} k={0.95 * h} t={t} i={i} humor={j > 0.3 ? 'medo' : 'troca'} />)}
      {[0, 1, 2].map((i) => <Vento key={i} d={`M540 ${760 + i * 90} C${i % 2 ? 300 : 800} ${900 + i * 60} ${i % 2 ? 200 : 900} ${1100 + i * 60} ${i % 2 ? 40 : 1060} ${1240 + i * 70}`} t={t + i} k={j} />)}
      <Etiqueta x={540} y={1710} k={mo(t, w('winter') - 0.2)} tam={58} cor="#35549A">Even in winter</Etiqueta></Cam>
  );
};
/* 10. o canto verde: respira-se fundo */
const Calma: Cena = ({ b, t, w }) => {
  const c = mo(t, w('calmer') - 0.3, 0.6), r = Math.sin(t * 1.6) * 7;
  return (
    <Cam de={[300, 1200, 1.45]} a={[540, 1050, 1]} k={pr(t, w('because') - 0.4, 1.8)} t={t}><Mesa modo="tarde" t={t} cor={['#4FA9A8', '#34878A', '#123F47']} parede="#E58A63" /><Raios t={t} /><circle cx={560} cy={1000} r={620 * (0.9 + 0.1 * c)} fill="url(#halo)" opacity={0.7} />
      <g transform={`translate(560 ${1130 + r * 0.6}) scale(1.06)`}><Pessoa t={t} camisola={['#F7E3C0', '#A8703A']} cabelo={['#7A2E1C', '#8E3A22']} estilo="liso" /></g>
      <Tampo y={1560} /><g transform="translate(130 1640)"><LirioVaso t={t} id="a10" s={0.84} vaso={MAR} /></g><g transform="translate(975 1640)"><PlantaVaso forma="folhas" t={t} s={0.8} vaso={ROSA} id="a10b" /></g>
      <g transform="translate(570 1660)" strokeLinejoin="round"><path d="M70 -100 C150 -110 150 -20 66 -24" fill="none" stroke="#7E1420" strokeWidth={24} /><path d="M-84 -130 H84 L70 0 Q0 14 -70 0 Z" fill="#DE5B45" stroke="#7E1420" strokeWidth={6} /><ellipse cy={-130} rx={84} ry={18} fill="#8C4A1E" stroke="#7E1420" strokeWidth={6} />{[-26, 22].map((x, i) => <path key={x} d={`M${x} -160 q22 -34 0 -66 t0 -66`} fill="none" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.5 + 0.2 * Math.sin(t * 2 + i)} />)}</g>
      <g transform={`translate(810 760) scale(${c * (1 + Math.sin(t * 3.2) * 0.05)})`}><path d="M0 60 C-92 -6 -76 -84 -26 -80 C-8 -78 0 -62 0 -54 C0 -62 8 -78 26 -80 C76 -84 92 -6 0 60 Z" fill="#F0567A" stroke="#fff" strokeWidth={11} strokeLinejoin="round" /></g><Po t={t} n={40} /></Cam>
  );
};
/* 11. o resumo */
const Resumo: Cena = ({ b, t, w }) => (
  <g><Fundo id="a11" c={['#FFE08F', '#F59A4E', '#B5405A']} />
    <Painel i={0} t={t} em={b.t0 + 0.15} cor="#2F7F8A" txt="Use the|hood"><g transform="translate(0 -20) scale(.5)"><Exaustor on={1} t={t} /></g><Fumo x={-50} y={70} k={0.5} t={t} humor="medo" /><Fumo x={50} y={50} k={0.42} t={t} i={2} humor="medo" /></Painel>
    <Painel i={1} t={t} em={w('open')} cor="#8A4488" txt="Open a|window"><g transform="translate(-10 0)"><JanelaAbre id="a11" x={-100} y={-170} w={220} h={250} k={mo(t, w('open') + 0.2, 0.6)} t={t} /></g></Painel>
    <Painel i={2} t={t} em={w('keep')} cor="#2F7A4E" txt="Keep plants|for joy"><g transform="translate(0 110)"><LirioVaso t={t} id="a11" s={0.42} vaso={CREME} simples /></g></Painel></g>
);
/* 12. a coleção do amigo; enviar e seguir */
const Fim: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1120, 1.25]} a={[540, 1030, 1]} k={pr(t, b.t0, 1.8)} t={t}><Mesa modo="tarde" t={t} cor={AMEIXA} parede="#C9607A" /><Raios t={t} k={0.7} />
    {Array.from({ length: 11 }, (_, i) => { const f = i < 6 ? 0 : 1, x = f ? 110 + (i - 6) * 215 : 20 + i * 208; return <g key={i} transform={`translate(${x} ${f ? 1500 : 1370}) scale(${mo(t, b.t0 - 0.2 + i * 0.07, 0.4)})`}>{i % 3 === 1 ? <g transform="scale(.56)"><PlantaVaso forma={i % 2 ? 'folhas' : 'suculenta'} t={t + i} s={0.75} vaso={[ROSA, BARRO][i % 2]} id={`f${i}`} /></g> : <LirioVaso t={t + i} id={`f${i}`} s={0.52} vaso={[MAR, CREME, BARRO, ROSA][i % 4]} simples />}</g>; })}
    <g transform="translate(540 1510) scale(.94)"><Gata t={t} olha={t > w('follow') - 0.5 ? 0 : -0.6} /></g>
    <Guardar x={540} y={800} t={t} em={w('send')} tipo="enviar" /><Seguir t={t} em={w('follow')} /><Po t={t} /></Cam>
);
const cenas: Cena[] = [Hook, Pouco, Caixa, Casa, Corrida, Selva, Abre, Cozinha, Pinta, Quarto, Calma, Resumo, Fim];
export default cenas;
