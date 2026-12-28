// «Your mouthwash could be wasting my best trick!»: a beterraba conta, na 1.ª pessoa.
import React from 'react';
import { Etiqueta, Gata, Po, Raios, Selo, Tampo, cl, lerp, mo, pr, rng } from '../arte';
import { Cara, Pessoa, boca } from '../plantas';
import { AMEIXA, Azulejo, Cam, DAMASCO, Ficha, Fundo, Guardar, Medalhao, Mesa, Painel, Seguir, type Cena } from '../palco';

const Tinta: React.FC = () => <defs><radialGradient id="bt" cx=".36" cy=".28" r=".85"><stop offset="0" stopColor="#F0609A" /><stop offset=".4" stopColor="#B81F62" /><stop offset=".8" stopColor="#7A0F45" /><stop offset="1" stopColor="#4C072E" /></radialGradient><linearGradient id="btf" x1="0" x2="1" y1="0" y2=".4"><stop offset="0" stopColor="#1F5B3F" /><stop offset=".55" stopColor="#4C9A50" /><stop offset="1" stopColor="#A4D56E" /></linearGradient></defs>;
/* a beterraba: base (ponta da raiz) em 0,0; ~560 de alto com folhas */
const Beterraba: React.FC<{ t: number; s?: number; cara?: React.ReactNode; raiz?: number }> = ({ t, s = 1, cara, raiz = 1 }) => (
  <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
    <Tinta />
    {[[-34, 0.95], [34, 0.95], [-17, 1.1], [18, 1.08], [0, 1.2]].map(([a, k], i) => (
      <g key={i} transform={`translate(${a * 0.8} -352) rotate(${a + Math.sin(t * 1.6 + i) * 3}) scale(${k})`}>
        <path d="M0 10 Q6 -70 0 -130" stroke="#4C072E" strokeWidth={25} fill="none" /><path d="M0 10 Q6 -70 0 -130" stroke="#D42E75" strokeWidth={17} fill="none" />
        <path d="M0 -110 C-34 -118 -44 -150 -70 -160 C-60 -190 -88 -214 -70 -246 C-66 -290 -30 -296 0 -340 C30 -296 66 -290 70 -246 C88 -214 60 -190 70 -160 C44 -150 34 -118 0 -110 Z" fill="url(#btf)" stroke="#123F2C" strokeWidth={5} />
        <path d="M0 -112 V-318 M0 -160 L-46 -188 M0 -160 L46 -188 M0 -206 L-50 -240 M0 -206 L50 -240 M0 -254 L-34 -284 M0 -254 L34 -284" stroke="#E8407F" strokeWidth={7} fill="none" />
      </g>))}
    <path d={`M0 ${lerp(-40, 0, raiz)} C-16 -34 -30 -52 -70 -66 C-190 -100 -206 -250 -150 -310 C-110 -356 -50 -370 0 -366 C50 -370 110 -356 150 -310 C206 -250 190 -100 70 -66 C30 -52 16 -34 0 ${lerp(-40, 0, raiz)} Z`} fill="url(#bt)" stroke="#36041F" strokeWidth={6} />
    <path d="M-56 -346 Q0 -326 56 -346 M-120 -312 Q-96 -330 -70 -336" stroke="#4C072E" strokeWidth={5} fill="none" opacity={0.6} /><path d="M-148 -262 Q-140 -300 -106 -318" stroke="#FFD0E2" strokeWidth={17} fill="none" opacity={0.65} />
    <path d="M150 -120 Q184 -176 174 -240" stroke="#FF7DB0" strokeWidth={7} fill="none" opacity={0.6} />
    <g transform="translate(0 -210)">{cara}</g>
  </g>
);
/* braços: da beterraba até à mão */
const Braco: React.FC<{ d: string; mao: [number, number] }> = ({ d, mao }) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#36041F" strokeWidth={33} /><path d={d} stroke="#C32A6B" strokeWidth={22} /><circle cx={mao[0]} cy={mao[1]} r={27} fill="#D8407D" stroke="#36041F" strokeWidth={5} /></g>;
const Bacteria: React.FC<{ x: number; y: number; s?: number; t: number; cor?: string; triste?: number }> = ({ x, y, s = 1, t, cor = '#7CCB6B', triste = 0 }) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(t * 4 + x)) * -10 * (1 - triste)}) rotate(${Math.sin(t * 2 + x) * 7 + triste * 40}) scale(${s})`} strokeLinecap="round" opacity={1 - triste * 0.55}>
    {[-32, -11, 11, 32].map((a) => <path key={a} d={`M${a} 24 q${Math.sin(t * 6 + a) * 7} 11 0 22 M${a} -24 q${Math.cos(t * 6 + a) * 7} -10 0 -18`} stroke="#2C6B3C" strokeWidth={5} fill="none" />)}
    <rect x={-58} y={-32} width={116} height={64} rx={32} fill={triste > 0.5 ? '#A9B5AA' : cor} stroke="#24533A" strokeWidth={5} /><path d="M-36 -16 Q-10 -24 14 -20" stroke="#fff" strokeWidth={7} fill="none" opacity={0.65} />
    <circle cx={-15} cy={-2} r={7} fill="#1B2A20" /><circle cx={19} cy={-2} r={7} fill="#1B2A20" /><path d={triste > 0.4 ? 'M-7 18 Q2 8 11 18' : 'M-8 10 Q2 22 12 10'} stroke="#1B2A20" strokeWidth={5} fill="none" />
  </g>
);
const NO3 = (p: { x: number; y: number; k?: number; r?: number }) => <Ficha {...p} cor="#D9742B" borda="#FFE1B8">NO₃</Ficha>;
const NO = (p: { x: number; y: number; k?: number; r?: number }) => <Ficha {...p} cor="#1F9AA8" borda="#D6FBFF">NO</Ficha>;
const Elixir: React.FC<{ t: number; s?: number; nivel?: number }> = ({ t, s = 1, nivel = 1 }) => ( // o frasco de elixir, base em 0,0
  <g transform={`scale(${s})`} strokeLinejoin="round"><ellipse cy={4} rx={150} ry={24} fill="url(#sombra)" />
    <path d="M-52 -430 H52 V-360 C110 -330 120 -290 120 -240 V-24 Q120 0 96 0 H-96 Q-120 0 -120 -24 V-240 C-120 -290 -110 -330 -52 -360 Z" fill="#DDF7F5" stroke="#1C565F" strokeWidth={6} opacity={0.95} />
    <path d={`M-112 ${-20 - 270 * nivel + Math.sin(t * 3) * 6} Q0 ${-20 - 270 * nivel - Math.sin(t * 3) * 14} 112 ${-20 - 270 * nivel - Math.sin(t * 3) * 6} V-24 Q112 -8 94 -8 H-94 Q-112 -8 -112 -24 Z`} fill="#22B3A8" opacity={0.85} />
    <rect x={-66} y={-500} width={132} height={84} rx={14} fill="#153F5C" stroke="#0B2436" strokeWidth={6} />{[-40, -14, 12, 38].map((x) => <path key={x} d={`M${x} -488 v60`} stroke="#4E83A6" strokeWidth={7} strokeLinecap="round" />)}
    <rect x={-104} y={-214} width={208} height={140} rx={14} fill="#FFFDF4" stroke="#1C565F" strokeWidth={5} /><text textAnchor="middle" y={-150} fontFamily="Jakarta" fontWeight={800} fontSize={40} fill="#153F5C">Mouth</text><text textAnchor="middle" y={-104} fontFamily="Jakarta" fontWeight={800} fontSize={40} fill="#153F5C">wash</text>
    <path d="M-92 -240 V-290 Q-84 -322 -58 -336" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.85} /></g>
);
const Coracao: React.FC<{ t: number; s?: number }> = ({ t, s = 1 }) => { const b = 1 + 0.09 * Math.pow(Math.max(0, Math.sin(t * 6.5)), 3); return <g transform={`scale(${s * b})`}><path d="M0 70 C-90 10 -84 -66 -36 -66 C-14 -66 0 -48 0 -36 C0 -48 14 -66 36 -66 C84 -66 90 10 0 70 Z" fill="#E03A54" stroke="#7E1730" strokeWidth={6} strokeLinejoin="round" /><path d="M-54 -10 Q-56 -40 -34 -46" stroke="#FFC4CC" strokeWidth={10} strokeLinecap="round" fill="none" /></g>; };

const Hook: Cena = ({ b, t, w }) => (
  <Cam de={[400, 1210, 1.7]} a={[540, 1010, 1.0]} k={pr(t, 0.6, 1.8)} t={t}>
    <Azulejo a="#8FD0C8" b="#7CC3BC" junta="#4C9A97" />
    <rect x={150} y={560} width={780} height={620} rx={60} fill="#F7E3B8" stroke="#A8660F" strokeWidth={6} /><rect x={184} y={594} width={712} height={552} rx={40} fill="#D8F1F2" /><path d="M230 1060 L560 620 H700 L300 1130 Z M620 1100 L860 760 V900 L710 1110 Z" fill="#fff" opacity={0.5} />
    <Tampo y={1400} />
    <g transform="translate(790 1480)"><g transform={`rotate(${Math.sin(t * 5) * 3 * cl(2 - t)})`}><Elixir t={t} s={1.15} /></g></g>
    <ellipse cx={400} cy={1470} rx={230} ry={32} fill="url(#sombra)" />
    <g transform={`translate(400 1466) rotate(${Math.sin(t * 2.4) * 2})`}><Braco d={`M160 -230 Q230 -240 ${262 + Math.sin(t * 6) * 8} -300`} mao={[262 + Math.sin(t * 6) * 8, -302]} /><Braco d="M-160 -220 Q-240 -190 -200 -120" mao={[-198, -118]} /><Beterraba t={t} s={1.18} cara={<Cara t={t} abre={boca(b, t)} olha={[cl((t - 0.6) * 3), -0.1]} humor="preocupada" />} /></g>
    {t > w('wasting') && <g transform={`translate(790 800) scale(${mo(t, w('wasting'), 0.4)})`}><path d="M0 -70 L74 60 H-74 Z" fill="#FFC23D" stroke="#fff" strokeWidth={12} strokeLinejoin="round" /><path d="M0 -26 V18 M0 40 V41" stroke="#3A1430" strokeWidth={15} strokeLinecap="round" /></g>}
  </Cam>
);

const Preciso: Cena = ({ b, t, w }) => {
  const ba = w('bacteria'), co = w('heart'), q = (t * 0.55) % 1;
  return (
    <Cam de={[540, 1200, 1.35]} a={[540, 1010, 1.0]} k={pr(t, w('and') - 0.4, 1.4)} t={t}>
      <Fundo id="b1" c={['#FFC58F', '#E9806A', '#8C2F5C']} /><circle cx={540} cy={1250} r={500} fill="#FFE7B0" opacity={0.25} /><Tampo y={1500} />
      <path d="M330 760 Q540 600 750 760" fill="none" stroke="#FFF3D6" strokeWidth={10} strokeDasharray="4 30" strokeLinecap="round" opacity={cl((t - co + 0.2) * 3)} />
      {t > co && <NO x={lerp(330, 750, q)} y={760 - Math.sin(q * Math.PI) * 80} r={36} />}
      <ellipse cx={540} cy={1560} rx={260} ry={34} fill="url(#sombra)" />
      <g transform="translate(540 1556)"><Braco d="M-150 -210 Q-250 -230 -272 -330" mao={[-272, -336]} /><Braco d="M150 -210 Q250 -230 272 -330" mao={[272, -336]} /><Beterraba t={t} s={0.98} cara={<Cara t={t} abre={boca(b, t)} olha={[t > co - 0.2 ? 0.8 : t > ba - 0.5 ? -0.8 : 0, -0.6]} />} /></g>
      <Medalhao x={235} y={820} t={t} em={ba} s={1.2} cor="#F7A8B5" rotulo="Good bacteria"><Bacteria x={-28} y={-34} s={0.72} t={t} /><Bacteria x={34} y={8} s={0.66} t={t} cor="#F6C24A" /><Bacteria x={-24} y={50} s={0.62} t={t} cor="#6FC7D9" /></Medalhao>
      <Medalhao x={845} y={820} t={t} em={co} s={1.2} cor="#FBD9C9" rotulo="Your heart"><Coracao t={t} /></Medalhao>
    </Cam>
  );
};

const Nitrato: Cena = ({ b, t, w }) => {
  const r = rng(9), p = Array.from({ length: 40 }, () => [r() * 1300 - 110, 1180 + r() * 900, 8 + r() * 24, r()]), so = w('pull') - 0.4;
  return (
    <Cam de={[540, 1130, 1.3]} a={[540, 1060, 0.98]} k={pr(t, w('natural') - 0.3, 2.4)} t={t}>
      <Fundo id="b2" c={['#C9ECE4', '#8CCBC4', '#3F8D96']} cy={0.4} />
      {[120, 420, 760, 1010].map((x, i) => <circle key={x} cx={x} cy={1010 + (i % 2) * 20} r={150 - (i % 2) * 30} fill={i % 2 ? '#5DA274' : '#7DBB83'} opacity={0.7} />)}
      <path d="M-300 1110 Q0 1070 300 1104 T900 1090 T1500 1110 V2400 H-300 Z" fill="url(#terra)" stroke="#8A553B" strokeWidth={10} />
      {p.map(([x, y, s, c], i) => <ellipse key={i} cx={x} cy={y} rx={s * 1.3} ry={s * 0.8} fill={c > 0.6 ? '#9C7257' : c > 0.3 ? '#1C0D0A' : '#6A4233'} opacity={0.7} />)}
      <g fill="none" stroke="#E7A9C4" strokeLinecap="round">{[[-1, 230], [1, 250], [-0.4, 330], [0.5, 310]].map(([q, L], i) => <path key={i} d={`M540 1530 Q${540 + q * 90} 1560 ${540 + q * 230} ${1530 + L * 0.6}`} strokeWidth={8} />)}</g>
      {Array.from({ length: 12 }, (_, i) => { const a = i * 0.9 + 0.5, q = ((t - so) * 0.42 + i / 12) % 1, on = t > so; const R = lerp(620, 130, on ? q : 0); return on && <g key={i} opacity={Math.sin(q * Math.PI)}><NO3 x={540 + Math.cos(a) * R} y={1370 + Math.abs(Math.sin(a)) * R * 0.75} r={42} /></g>; })}
      <g transform="translate(540 1590)"><Beterraba t={t} s={1.25} cara={<Cara t={t} abre={boca(b, t)} olha={[0, t > so ? 0.7 : 0]} />} /></g>
      {[[-330, 1300], [330, 1300], [-370, 1500], [370, 1500]].map(([x, y], i) => <NO3 key={i} x={540 + x} y={y - 60 + Math.sin(t * 2 + i) * 8} k={mo(t, w('nitrate') - 0.1 + i * 0.1, 0.45)} r={62} />)}
    </Cam>
  );
};

const Lingua: Cena = ({ t, w }) => {
  const mu = w('changing') - 0.3, sobe = w('nitric') - 0.3;
  const B: [number, number, number, string][] = [[300, 1330, 1.25, '#7CCB6B'], [470, 1420, 1.35, '#F6C24A'], [650, 1360, 1.3, '#6FC7D9'], [790, 1450, 1.15, '#7CCB6B'], [390, 1530, 1.1, '#E88BC0'], [600, 1545, 1.2, '#7CCB6B']];
  return (
    <Cam de={[540, 1080, 0.95]} a={[540, 1330, 1.3]} k={pr(t, w('tongue') - 0.9, 1.2) * (1 - 0.75 * pr(t, sobe - 0.3, 1))} t={t}>
      <Fundo id="b3" c={['#E9A27C', '#C9794F', '#8A4D2E']} />
      <path d="M-60 1130 C120 760 380 720 540 800 C700 720 960 760 1140 1130 C1060 1640 800 1800 540 1800 C280 1800 20 1640 -60 1130 Z" fill="#D9566B" stroke="#8C2F3D" strokeWidth={8} />
      <path d="M60 1140 C220 900 400 860 540 900 C680 860 860 900 1020 1140 C940 1560 760 1690 540 1690 C320 1690 140 1560 60 1140 Z" fill="#4A0D20" />
      <path d="M118 1070 C260 910 420 880 540 912 C660 880 820 910 962 1070 Q900 1110 850 1070 Q800 1120 740 1066 Q690 1118 630 1064 Q585 1112 540 1062 Q495 1112 450 1064 Q390 1118 340 1066 Q280 1120 230 1070 Q180 1110 118 1070 Z" fill="#FFFDF4" stroke="#CDBFAE" strokeWidth={4} />
      <path d="M170 1410 C200 1240 420 1200 540 1260 C660 1200 880 1240 910 1410 C880 1600 740 1690 540 1690 C340 1690 200 1600 170 1410 Z" fill="#F0788E" stroke="#A83652" strokeWidth={6} /><path d="M540 1290 Q530 1480 540 1660" stroke="#C94C68" strokeWidth={11} fill="none" strokeLinecap="round" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={250 + ((i * 137) % 590)} cy={1330 + ((i * 71) % 280)} r={8} fill="#FFA9B8" opacity={0.7} />)}
      <path d="M110 1000 Q260 800 460 800" stroke="#FFB5BF" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.7} />
      {B.map(([x, y, s, c], i) => <g key={i} transform={`translate(${x} ${y}) scale(${mo(t, w('friendly') - 0.2 + i * 0.1, 0.5)}) translate(${-x} ${-y})`}><Bacteria x={x} y={y} s={s} t={t} cor={c} /></g>)}
      {B.map(([x, y], i) => { const v = mo(t, mu + i * 0.12, 0.4), f = pr(t, sobe + i * 0.13, 1.1); return <g key={i}>{v < 1 && <NO3 x={x + 40} y={y - 86} k={mo(t, w('bacteria') + i * 0.08, 0.4) * (1 - cl(v))} r={42} />}<NO x={lerp(x + 40, 190 + i * 140, f)} y={lerp(y - 86, 690 + Math.sin(t * 2 + i) * 18, f)} k={v * (1 + f * 0.35)} r={42} /></g>; })}
    </Cam>
  );
};

const Vaso2: Cena = ({ t, w }) => {
  const r = pr(t, w('relax') - 0.15, 1.1), H = lerp(118, 250, r) + Math.sin(t * 6) * 5, cy = 1130, v = lerp(90, 560, r), dist = r < 1 ? t * v : t * v;
  const parede = (d: number) => `M-300 ${cy + d * (H + 74)} C100 ${cy + d * (H + 74 + 20)} 400 ${cy + d * (H + 60)} 700 ${cy + d * (H + 74)} S1200 ${cy + d * (H + 80)} 1500 ${cy + d * (H + 70)} V${cy + d * H} C1200 ${cy + d * (H + 12)} 900 ${cy + d * (H - 12)} 700 ${cy + d * H} S100 ${cy + d * (H + 14)} -300 ${cy + d * H} Z`;
  return (
    <Cam de={[540, 1110, 1.25]} a={[540, 1050, 1.0]} k={r} t={t}>
      <Fundo id="b4" c={['#F6A0A0', '#CC4A64', '#5E1238']} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-100 + i * 160} 400 q60 300 -20 620 t30 900`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.09} />)}
      <rect x={-300} y={cy - H - 10} width={1700} height={2 * H + 20} fill="#7E1034" /><rect x={-300} y={cy - H * 0.55} width={1700} height={H * 1.1} fill="#A81E42" opacity={0.6} />
      {Array.from({ length: 22 }, (_, i) => { const x = ((i * 167 + dist * (0.85 + (i % 4) * 0.1)) % 1500) - 210, y = cy + (((i * 53) % 100) / 100 - 0.5) * (2 * H - 110); return <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 40 + t * 60 * r) % 360}) scale(${lerp(0.86, 1.05, r)})`}><ellipse rx={62} ry={50} fill="#E8364F" stroke="#7E1020" strokeWidth={5} /><ellipse rx={30} ry={22} fill="#B51C38" /><path d="M-42 -16 Q-30 -36 -6 -39" stroke="#FFB9BE" strokeWidth={9} fill="none" strokeLinecap="round" /></g>; })}
      {[-1, 1].map((d) => <g key={d}><path d={parede(d)} fill="#F58FA0" stroke="#8C2440" strokeWidth={6} />{Array.from({ length: 11 }, (_, i) => <ellipse key={i} cx={-40 + i * 118} cy={cy + d * (H + 36)} rx={42} ry={14} fill="#D9566F" opacity={0.7} />)}</g>)}
      {Array.from({ length: 7 }, (_, i) => { const d = i % 2 ? 1 : -1, k = pr(t, w('tells') - 0.3 + i * 0.12, 0.9); return <NO key={i} x={130 + i * 136} y={lerp(cy, cy + d * (H + 30), k)} k={cl(k * 3) * (1 + 0.08 * Math.sin(t * 5 + i))} r={44} />; })}
      {r > 0.2 && [-1, 1].map((d) => [230, 540, 850].map((x) => <path key={`${d}${x}`} d={`M${x} ${cy + d * (H + 110)} v${d * 74} m-30 ${-d * 30} l30 ${d * 32} l30 ${-d * 32}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85 * r} />))}
      <Etiqueta x={540} y={1610} k={mo(t, w('blood') - 0.1) * (1 - cl(r * 3))} tam={46}>Tight vessel</Etiqueta><Etiqueta x={540} y={1610} k={mo(t, w('relax') + 0.3)} tam={46} cor="#1F6B45">Relaxed vessel</Etiqueta>
    </Cam>
  );
};

const Pressao: Cena = ({ b, t, w }) => {
  const d = pr(t, w('lower') - 0.1, 1.5), a = lerp(48, 12, d) + Math.sin(t * 7) * 2.5, re = w('replace') - 0.5;
  return (
    <Cam de={[540, 950, 1.2]} a={[540, 1010, 1.0]} k={pr(t, w('lower') + 0.6, 1.8)} t={t}>
      <Fundo id="b5" c={['#FBE3A6', '#EDB45E', '#A85B34']} /><Tampo y={1440} />
      <path d="M660 1000 C660 1100 720 1080 740 1210 S880 1400 1130 1390" stroke="#2A3A44" strokeWidth={24} fill="none" />
      <g transform="translate(660 830)"><circle r={270} fill="url(#metal)" stroke="#2A3A44" strokeWidth={7} /><circle r={228} fill="#FFFDF4" stroke="#8897A0" strokeWidth={5} />
        <path d="M-160 92 A184 184 0 0 1 -80 -166" fill="none" stroke="#6FC7D9" strokeWidth={32} /><path d="M-80 -166 A184 184 0 0 1 80 -166" fill="none" stroke="#58B26B" strokeWidth={32} /><path d="M80 -166 A184 184 0 0 1 160 92" fill="none" stroke="#E4483A" strokeWidth={32} />
        {Array.from({ length: 13 }, (_, i) => <path key={i} d="M0 -150 V-126" stroke="#2A3A44" strokeWidth={6} transform={`rotate(${-120 + i * 20})`} />)}
        <g transform="translate(0 120)"><Coracao t={t} s={0.62} /></g><g transform={`rotate(${a})`}><path d="M-9 26 L0 -156 L9 26 Z" fill="#7E1430" /></g><circle r={20} fill="#2A3A44" /></g>
      <ellipse cx={290} cy={1540} rx={210} ry={28} fill="url(#sombra)" /><g transform="translate(290 1536)"><Braco d={`M156 -230 Q230 -280 ${220} ${-380 + Math.sin(t * 5) * 8}`} mao={[220, -384 + Math.sin(t * 5) * 8]} /><Beterraba t={t} s={0.98} cara={<Cara t={t} abre={boca(b, t)} olha={t < re ? [0.6, -0.9] : [0.9, 0]} />} /></g>
      <g transform={`translate(${lerp(1300, 800, mo(t, re, 0.6))} 1540)`}><ellipse cy={4} rx={140} ry={22} fill="url(#sombra)" /><path d="M-104 -250 H104 V-22 Q104 0 80 0 H-80 Q-104 0 -104 -22 Z" fill="#F28A2E" stroke="#8F3F0A" strokeWidth={6} /><rect x={-120} y={-320} width={240} height={78} rx={14} fill="#FFFDF4" stroke="#8D7358" strokeWidth={6} /><rect x={-104} y={-190} width={208} height={120} fill="#FFFDF4" /><path d="M0 -164 V-96 M-34 -130 H34" stroke="#E4483A" strokeWidth={22} strokeLinecap="round" /><path d="M-82 -214 V-40" stroke="#FFD9A0" strokeWidth={12} strokeLinecap="round" opacity={0.7} /></g>
      <Selo x={920} y={1210} k={mo(t, w('medicine') - 0.1)} tipo="sim" />
    </Cam>
  );
};

const Truque: Cena = ({ b, t, w }) => (
  <Cam de={[540, 900, 0.98]} a={[540, 1170, 1.3]} k={pr(t, w('now'), 2.6)} t={t}>
    <Mesa modo="sol" t={t} cor={AMEIXA} parede="#8A4A86" /><Raios t={t} />
    <ellipse cx={540} cy={1520} rx={270} ry={34} fill="url(#sombra)" />
    <g transform={`translate(540 ${1516 - Math.abs(Math.sin(t * 5)) * 16 * cl(2.2 - (t - b.t0))}) rotate(${Math.sin(t * 5) * 3})`}><Braco d={`M-160 -240 Q-260 -290 ${-262} ${-410 + Math.sin(t * 9) * 16}`} mao={[-262 + Math.sin(t * 9) * 16, -416 + Math.sin(t * 9) * 8]} /><Braco d="M160 -240 Q256 -210 196 -130" mao={[194, -128]} /><Beterraba t={t} s={1.2} cara={<Cara t={t} abre={boca(b, t)} />} /></g>
    {Array.from({ length: 7 }, (_, i) => { const a = -2.8 + i * 0.42, k = mo(t, w('most') - 0.1 + i * 0.05, 0.4); return <path key={i} d="M0 -34 Q6 -6 34 0 Q6 6 0 34 Q-6 6 -34 0 Q-6 -6 0 -34 Z" fill="#FFE08A" stroke="#fff" strokeWidth={5} transform={`translate(${540 + Math.cos(a) * 370} ${1230 + Math.sin(a) * 370}) scale(${k}) rotate(${t * 40})`} />; })}
    <Po t={t} />
  </Cam>
);

const Ralar: Cena = ({ t, w }) => {
  const g0 = w('grate') - 0.4, li = w('squeeze') - 0.3, m = Math.sin((t - g0) * 11) * 46 * cl((t - g0) * 3) * cl((li + 0.4 - t) * 3);
  return (
    <Cam de={[540, 1100, 1.05]} a={[540, 1110, 1.2]} k={pr(t, g0, 2)} t={t}>
      <Azulejo a="#F6D08A" b="#F0C478" junta="#C98F3F" /><Tinta /><Tampo y={1430} />
      <ellipse cx={540} cy={1590} rx={460} ry={54} fill="url(#sombra)" />
      {Array.from({ length: 14 }, (_, i) => { const a = i * 0.7; return <g key={i} transform={`translate(${540 + Math.cos(a) * 270} ${1210 + Math.sin(a) * 24}) rotate(${Math.cos(a) * 50}) scale(${1.2 + (i % 3) * 0.2})`}><path d="M0 20 C-46 6 -54 -40 -30 -60 C-44 -86 -8 -104 0 -112 C8 -104 44 -86 30 -60 C54 -40 46 6 0 20 Z" fill={i % 3 ? '#76B85B' : '#A9D66F'} stroke="#2C6B3C" strokeWidth={4} /><path d="M0 10 V-90" stroke="#DDF3B0" strokeWidth={5} /></g>; })}
      <g transform="translate(620 1180) rotate(18)"><path d="M-110 -470 H110 L130 0 H-130 Z" fill="url(#metal)" stroke="#2A3A44" strokeWidth={6} strokeLinejoin="round" /><path d="M-50 -470 V-540 Q0 -580 50 -540 V-470" fill="none" stroke="#7E1F4D" strokeWidth={30} strokeLinecap="round" /><path d="M-50 -470 V-540 Q0 -580 50 -540 V-470" fill="none" stroke="#E2578F" strokeWidth={19} strokeLinecap="round" />{Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={-84 + (i % 5) * 42 + (Math.floor(i / 5) % 2) * 16} cy={-420 + Math.floor(i / 5) * 52} rx={12} ry={8} fill="#4C5A63" stroke="#fff" strokeWidth={2.5} />)}
        <g transform={`translate(-150 ${-250 + m}) rotate(-90) scale(.62)`}><path d="M-160 0 C-170 -200 170 -200 160 0 Z" fill="url(#bt)" stroke="#36041F" strokeWidth={8} /><path d="M-160 0 H160" stroke="#FF8DBB" strokeWidth={26} strokeLinecap="round" /><path d="M0 -150 Q10 -210 -10 -250" stroke="#8C1748" strokeWidth={26} strokeLinecap="round" fill="none" /></g></g>
      {Array.from({ length: 64 }, (_, i) => { const a = g0 + 0.2 + (i / 64) * 2.1, k = cl((t - a) / 0.45), x = 540 + ((i * 97) % 440) - 220, y = 1220 - ((i * 31) % 90) * (1 - Math.abs(x - 540) / 260); return k > 0 && <path key={i} d="M-34 0 Q-10 -22 10 -4 T38 -6" fill="none" stroke={i % 3 ? '#C2185B' : '#E8407F'} strokeWidth={13} strokeLinecap="round" transform={`translate(${lerp(500 + (i % 7) * 14, x, k)} ${lerp(950, y, k * k)}) rotate(${(i * 67) % 180})`} />; })}
      <path d="M100 1230 Q540 1340 980 1230 C970 1450 800 1590 540 1590 C280 1590 110 1450 100 1230 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} /><path d="M100 1230 Q540 1340 980 1230 L976 1266 Q540 1378 104 1266 Z" fill="#A9E0DA" stroke="#123F47" strokeWidth={4} /><path d="M160 1320 Q200 1450 330 1520" stroke="#D3F4EE" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.6} />{[-260, -130, 0, 130, 260].map((x) => <circle key={x} cx={540 + x} cy={1440 - Math.abs(x) * 0.12} r={18} fill="#FFF3D6" />)}
      <g transform={`translate(${lerp(-300, 290, pr(t, li - 0.3, 0.5))} 800) rotate(-14)`}><g transform={`scale(${1 - 0.09 * Math.abs(Math.sin((t - li) * 6))} 1)`}><path d="M-120 0 C-130 -110 130 -110 120 0 Z" fill="#FFD633" stroke="#9A6A08" strokeWidth={6} /><path d="M0 -84 q8 -26 -4 -40" stroke="#9A6A08" strokeWidth={16} strokeLinecap="round" /><ellipse rx={120} ry={30} fill="#FFF3A8" stroke="#9A6A08" strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 0 L${Math.cos(i * 1.05) * 100} ${Math.sin(i * 1.05) * 23}`} stroke="#E8B923" strokeWidth={5} />)}</g></g>
      {t > li + 0.1 && Array.from({ length: 5 }, (_, i) => { const q = ((t - li) * 1.5 + i / 5) % 1; return <path key={i} d="M0 -20 C11 -6 16 2 16 9 C16 18 9 23 0 23 C-9 23 -16 18 -16 9 C-16 2 -11 -6 0 -20 Z" fill="#FFE45C" stroke="#fff" strokeWidth={4} transform={`translate(${300 + (i % 3) * 26} ${840 + q * 340})`} opacity={1 - q * 0.4} />; })}
      <Etiqueta x={540} y={1690} k={mo(t, w('raw') - 0.1)} tam={52} cor="#1F6B45">Raw</Etiqueta>
    </Cam>
  );
};

const rodela = (x: number, y: number, k = 1, claro = 0) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) scale(${k})`}><ellipse rx={66} ry={32} cy={10} fill="#5E0C36" /><ellipse rx={66} ry={32} fill={claro > 0.5 ? '#D98AA8' : '#C2185B'} stroke="#5E0C36" strokeWidth={5} /><ellipse rx={42} ry={19} fill="none" stroke="#F27AAA" strokeWidth={5} /><ellipse rx={20} ry={9} fill="none" stroke="#F27AAA" strokeWidth={4} /></g>;
const Tacho: React.FC<{ t: number; agua: string; children?: React.ReactNode }> = ({ t, agua, children }) => ( // topo em 0,0
  <g><ellipse cy={330} rx={300} ry={40} fill="url(#sombra)" /><path d="M-300 70 H-356 M300 70 H356" stroke="#2A3A44" strokeWidth={34} strokeLinecap="round" /><path d="M-300 0 H300 V240 Q300 320 210 320 H-210 Q-300 320 -300 240 Z" fill="url(#metal)" stroke="#2A3A44" strokeWidth={6} /><path d="M-260 50 V240" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.75} /><ellipse rx={300} ry={66} fill="#53646F" stroke="#2A3A44" strokeWidth={6} /><ellipse cy={8} rx={270} ry={50} fill={agua} />{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={-210 + ((i * 131) % 420)} cy={-6 + ((i * 29) % 34)} r={(6 + (i % 3) * 5) * Math.abs(Math.sin(t * 4 + i))} fill="#fff" opacity={0.6} />)}{children}</g>
);
const Vapor: React.FC<{ t: number; x: number; y: number; n?: number }> = ({ t, x, y, n = 5 }) => <g>{Array.from({ length: n }, (_, i) => { const q = (t * 0.4 + i / n) % 1; return <path key={i} d={`M${x + (i - (n - 1) / 2) * 90} ${y - q * 240} q${40 * Math.sin(t + i)} -55 0 -110 t0 -110`} stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.45 * Math.sin(q * Math.PI)} />; })}</g>;
const Vaporizar: Cena = ({ t, w }) => {
  const bo = w('boiling') - 0.3, z = pr(t, bo, 0.4), v = cl((t - w('washes')) / 2);
  return (
    <g>
      <Cam de={[540, 1060, 1.2]} a={[540, 1020, 1.02]} k={pr(t, w('want'), 2.4)} t={t}>
        <Azulejo a="#9CC7D9" b="#8DBCD0" junta="#4F88A3" /><Tampo y={1440} />
        <g transform="translate(540 1180)"><Tacho t={t} agua="url(#agua)" /></g>
        <g transform="translate(540 1100)"><path d="M-280 -60 H280 L262 70 Q0 130 -262 70 Z" fill="#D9A05B" stroke="#6E3A16" strokeWidth={6} strokeLinejoin="round" />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-262 + i * 37} -58 L${-246 + i * 35} ${88 + (1 - Math.pow((i - 7) / 7, 2)) * 18}`} stroke="#8F5A26" strokeWidth={5} opacity={0.6} />)}<ellipse cy={-60} rx={280} ry={60} fill="#8F5A26" stroke="#6E3A16" strokeWidth={6} />{[[-150, -62], [0, -84], [150, -62], [-76, -46], [78, -44]].map(([x, y], i) => rodela(x, y, mo(t, w('steam') - 0.5 + i * 0.1, 0.4)))}</g>
        <Vapor t={t} x={540} y={960} /><Selo x={540} y={680} k={mo(t, w('steam') + 0.1) * 1.2} tipo="sim" /><Etiqueta x={540} y={1610} k={mo(t, w('steam') + 0.2)} tam={50} cor="#1F6B45">Steam</Etiqueta>
      </Cam>
      {z > 0 && <g opacity={z}><Cam de={[540, 1040, 1.2]} a={[540, 1020, 1.02]} k={pr(t, bo, 2.4)} t={t}>
        <Fundo id="b8" c={['#E58A9C', '#A8345F', '#430B33']} /><Tampo y={1500} escuro />
        <g transform="translate(540 1130) scale(1.12)"><Tacho t={t * 1.6} agua="#7CCBE0"><ellipse cy={8} rx={270} ry={50} fill="#D42E75" opacity={v * 0.85} />{[[-150, 0], [0, -14], [150, 2], [-70, 22], [80, 24]].map(([x, y], i) => rodela(x, y + Math.sin(t * 6 + i) * 5, 0.9, v))}</Tacho></g>
        {Array.from({ length: 7 }, (_, i) => { const q = cl((t - w('washes') + 0.1 - i * 0.14) / 1.7); return <g key={i} opacity={cl(q * 6) * (1 - q * 0.3)}><NO3 x={300 + i * 80 + Math.sin(t * 2 + i) * 14} y={1090 - Math.sin(q * Math.PI * 0.6) * (180 + (i % 3) * 90)} r={44} /></g>; })}
        <Vapor t={t} x={540} y={960} /><Selo x={540} y={1330} k={mo(t, w('water') - 0.1) * 1.3} tipo="nao" /><Etiqueta x={540} y={1640} k={mo(t, bo + 0.3)} tam={50}>Boiled</Etiqueta>
      </Cam></g>}
    </g>
  );
};

const Mata: Cena = ({ t, w }) => {
  const m = w('mouthwash') - 0.2, k = pr(t, m + 0.2, 1.5), d = w('dentist') - 1.2, z = pr(t, d, 0.4);
  return (
    <g>
      <Cam de={[540, 1010, 1.0]} a={[540, 1180, 1.18]} k={pr(t, m, 1.6)} t={t}>
        <Fundo id="b9" c={['#F9B3BC', '#DE6C84', '#8A2348']} />
        <path d="M-200 1480 C100 1300 300 1330 540 1380 C780 1330 980 1300 1280 1480 V2300 H-200 Z" fill="#F0788E" stroke="#A83652" strokeWidth={7} />{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 137) % 1080} cy={1480 + ((i * 71) % 420)} r={10} fill="#FFA9B8" opacity={0.65} />)}
        <g transform={`translate(820 700) rotate(${-112 * pr(t, m - 0.2, 0.7)})`}><g transform="translate(0 200)"><Elixir t={t} s={0.95} nivel={1 - k * 0.6} /></g></g>
        {k > 0 && <path d={`M590 790 C480 800 450 960 ${440} ${lerp(800, 1460, cl(k * 2.5))} L${370} ${lerp(800, 1460, cl(k * 2.5))} C360 940 440 760 585 740 Z`} fill="#22B3A8" stroke="#D3F4EE" strokeWidth={6} opacity={0.92} />}
        {([[170, 1420, 1.25, '#7CCB6B'], [350, 1490, 1.45, '#F6C24A'], [560, 1450, 1.35, '#6FC7D9'], [760, 1500, 1.4, '#E88BC0'], [930, 1430, 1.2, '#7CCB6B'], [460, 1610, 1.3, '#7CCB6B'], [680, 1640, 1.25, '#F6C24A']] as [number, number, number, string][]).map(([x, y, s, c], i) => <Bacteria key={i} x={x} y={y} s={s} t={t} cor={c} triste={pr(t, m + 0.6 + Math.abs(x - 400) / 900, 0.6)} />)}
        <path d={`M-200 2300 V${lerp(1900, 1400, k)} ${Array.from({ length: 8 }, (_, i) => `q90 ${-44 + Math.sin(t * 5 + i) * 16} 185 0`).join(' ')} V2300 Z`} fill="#22B3A8" opacity={0.62 * cl(k * 2)} />
      </Cam>
      {z > 0 && <g opacity={z}><Cam de={[540, 1040, 1.12]} a={[540, 1010, 1.0]} k={pr(t, d, 2)} t={t}>
        <Fundo id="b9b" c={['#D5F1EE', '#86C5C6', '#2C6C7C']} />
        <g transform="translate(400 1080)"><Pessoa t={t} olhos="abertos" camisola={['#FFFDF4', '#8AB4B8']} cabelo={['#3B2A26', '#4B3630']} estilo="liso" /><path d="M-86 296 L-30 470 L0 370 L30 470 L86 296" fill="#6FC7C2" stroke="#2C6C7C" strokeWidth={6} strokeLinejoin="round" /></g>
        <g transform={`translate(${lerp(1300, 790, mo(t, d + 0.2, 0.6))} 1270) rotate(5)`}><rect x={-190} y={-250} width={380} height={500} rx={24} fill="#FFFDF4" stroke="#2C6C7C" strokeWidth={7} /><rect x={-80} y={-280} width={160} height={58} rx={16} fill="#C97F47" stroke="#6E3A16" strokeWidth={6} /><g transform="translate(0 -110)"><path d="M-54 -40 C-64 -84 -18 -84 0 -68 C18 -84 64 -84 54 -40 C48 0 40 58 22 58 C8 58 12 14 0 14 C-12 14 -8 58 -22 58 C-40 58 -48 0 -54 -40 Z" fill="#fff" stroke="#6FA9B0" strokeWidth={7} /></g>{[20, 66, 112].map((y, i) => <path key={y} d={`M-130 ${y} H${130 - i * 50}`} stroke="#A9C9CC" strokeWidth={13} strokeLinecap="round" />)}</g>
        <Selo x={880} y={1450} k={mo(t, w('prescribed') - 0.1) * 1.1} tipo="sim" />
      </Cam></g>}
    </g>
  );
};

const Rosa: Cena = ({ b, t, w }) => (
  <Cam de={[560, 1200, 1.4]} a={[540, 1030, 1.0]} k={pr(t, w('pee') + 0.1, 1.5)} t={t}>
    <Azulejo a="#CFE6F0" b="#C0DBE8" junta="#87AFC4" /><rect x={-300} y={1560} width={1680} height={800} fill="#6C88A8" /><rect x={-300} y={1560} width={1680} height={14} fill="#A9C4DA" />
    <g transform="translate(670 1620)" strokeLinejoin="round"><ellipse cy={6} rx={300} ry={40} fill="url(#sombra)" /><rect x={-210} y={-890} width={420} height={360} rx={34} fill="url(#branco)" stroke="#8D7358" strokeWidth={6} /><rect x={-230} y={-920} width={460} height={62} rx={24} fill="#FFFDF6" stroke="#8D7358" strokeWidth={6} /><rect x={-190} y={-820} width={70} height={24} rx={12} fill="url(#metal)" stroke="#53646F" strokeWidth={4} />
      <path d="M-120 -260 H120 L150 -10 Q0 20 -150 -10 Z" fill="url(#branco)" stroke="#8D7358" strokeWidth={6} /><path d="M-290 -460 C-280 -250 -160 -190 0 -190 C160 -190 280 -250 290 -460 Z" fill="url(#branco)" stroke="#8D7358" strokeWidth={6} />
      <ellipse cy={-460} rx={294} ry={112} fill="#FFFDF6" stroke="#8D7358" strokeWidth={6} /><ellipse cy={-458} rx={224} ry={78} fill="#D9CDBD" stroke="#8D7358" strokeWidth={5} /><ellipse cy={-442} rx={196} ry={56} fill="#F27AAA" /><ellipse cy={-442} rx={120 + Math.sin(t * 4) * 20} ry={30 + Math.sin(t * 4) * 5} fill="none" stroke="#FFC4DB" strokeWidth={7} /><path d="M-130 -458 q40 -20 90 -20" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" /></g>
    <g transform={`translate(${lerp(-300, 225, mo(t, w('next') - 0.3, 0.7))} 1680)`}><ellipse cy={4} rx={200} ry={28} fill="url(#sombra)" /><Braco d="M150 -210 Q220 -230 226 -310" mao={[226, -316]} /><Beterraba t={t} s={0.98} cara={<Cara t={t} abre={boca(b, t)} olha={[0.8, -0.2]} humor={t > w('just') ? 'pisca' : 'feliz'} />} /></g>
    <g transform={`translate(230 660) scale(${mo(t, w('morning') - 0.1)})`}><circle r={120} fill="#FFE08A" opacity={0.5} />{Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -100 V-128" stroke="#FFB02E" strokeWidth={15} strokeLinecap="round" transform={`rotate(${i * 36 + t * 14})`} />)}<circle r={76} fill="#FFC23D" stroke="#fff" strokeWidth={9} /></g>
  </Cam>
);

const Resumo: Cena = ({ t, w }) => (
  <Cam de={[540, 1010, 1.0]} a={[540, 1010, 1.03]} k={pr(t, w('so'), 3.5)} t={t}>
    <Fundo id="b11" c={['#C8447A', '#7A1650', '#2B0726']} /><Po t={t} />
    <Painel t={t} i={0} em={w('grate')} cor="#E39A3B" txt="Grate it|raw"><g transform="translate(-10 70)">{Array.from({ length: 46 }, (_, i) => <path key={i} d="M-34 0 Q-10 -22 10 -4 T38 -6" fill="none" stroke={i % 3 ? '#C2185B' : '#F0609A'} strokeWidth={12} strokeLinecap="round" transform={`translate(${((i * 97) % 320) - 160} ${-10 - ((i * 31) % 100) * (1 - Math.abs(((i * 97) % 320) - 160) / 190)}) rotate(${(i * 67) % 180})`} />)}<path d="M-210 0 H210 Q180 110 0 116 Q-180 110 -210 0 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} /></g></Painel>
    <Painel t={t} i={1} em={w('steam')} cor="#2A8C93" txt="Steam it|gently"><g transform="translate(-10 40)"><Vapor t={t} x={0} y={-60} n={3} /><path d="M-200 -20 H200 L186 60 Q0 100 -186 60 Z" fill="#D9A05B" stroke="#6E3A16" strokeWidth={6} /><ellipse cy={-20} rx={200} ry={40} fill="#8F5A26" stroke="#6E3A16" strokeWidth={5} />{[[-110, -24], [0, -40], [110, -24], [-54, -10], [56, -10]].map(([x, y]) => rodela(x, y, 0.72))}</g></Painel>
    <Painel t={t} i={2} em={w('friendly') - 0.3} cor="#D9566B" txt="Protect your|bacteria"><Bacteria x={-80} y={-70} s={1.15} t={t} /><Bacteria x={90} y={-30} s={1.1} t={t} cor="#F6C24A" /><Bacteria x={-50} y={50} s={1.05} t={t} cor="#6FC7D9" /></Painel>
  </Cam>
);

const Fim: Cena = ({ b, t, w }) => (
  <Cam de={[420, 1150, 1.4]} a={[540, 1010, 1.03]} k={pr(t, w('send') - 0.2, 2.6)} t={t}>
    <Mesa modo="tarde" t={t} cor={DAMASCO} parede="#7A3F6B" /><Raios t={t} k={0.6} />
    <ellipse cx={360} cy={1500} rx={240} ry={32} fill="url(#sombra)" /><g transform={`translate(360 1496) rotate(${Math.sin(t * 2.2) * 2})`}><Braco d={`M-150 -230 Q-240 -280 ${-236 + Math.sin(t * 9) * 14} -400`} mao={[-236 + Math.sin(t * 9) * 14, -406]} /><Beterraba t={t} s={1.12} cara={<Cara t={t} abre={boca(b, t)} olha={[t > w('someone') && t < w('and') ? 0.8 : 0, 0]} />} /></g>
    <g transform={`translate(${lerp(1300, 830, pr(t, w('someone') - 0.4, 0.9))} 1510)`}><ellipse cy={6} rx={190} ry={28} fill="url(#sombra)" /><Gata t={t} olha={-0.9 + 0.9 * pr(t, w('and') - 0.2, 0.5)} /></g>
    <Guardar x={800} y={800} t={t} em={w('send')} tipo="enviar" /><Seguir t={t} em={w('follow')} /><Po t={t} cor="#FFE0A8" />
  </Cam>
);

const cenas: Cena[] = [Hook, Preciso, Nitrato, Lingua, Vaso2, Pressao, Truque, Ralar, Vaporizar, Mata, Rosa, Resumo, Fim];
export default cenas;
