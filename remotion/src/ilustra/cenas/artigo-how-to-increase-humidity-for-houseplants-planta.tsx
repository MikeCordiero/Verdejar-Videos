// Artigo «how to increase humidity for houseplants», o vídeo em que a planta (uma calateia) fala.
import { Etiqueta, Po, Raios, cl, lerp, mo, pr } from '../arte';
import { Lugar } from '../artigo';
import { Cam, Fundo, Mesa, type Cena } from '../palco';
import { Cara, boca } from '../plantas';
import { Borrifador, FolhaCal, Humidificador, Jato, Nevoa, NoVaso, Vizinhas } from './artigo-how-to-increase-humidity-for-houseplants';

const W = 400, H = 300;
/* 0. borrifada na cara, três vezes, e as folhas a secar na mesma */
const Hook: Cena = ({ b, t, w }) => {
  const c = (t % 0.85) / 0.85, s = pr(t, w('still') - 0.3, 0.8);
  return (
    <Cam de={[600, 1300, 1.45]} a={[540, 1040, 1]} k={pr(t, 0.2, 1.4)} t={t}><Mesa modo="sol" t={t} cor={['#7FC4C0', '#4F9FA6', '#1C5B66']} parede="#E9A24E" /><Raios t={t} />
      <g transform={`translate(640 1600) rotate(${Math.sin(t * 14) * 1.6})`}><NoVaso t={t * 1.6} id="ph" w={W} h={H} cor="rosa" murcha={0.2 + 0.15 * s} seca={0.45 + s * 0.5} cara={<Cara t={t} abre={boca(b, t)} humor="preocupada" olha={[-1, -0.3]} />} /></g>
      <g transform={`translate(${290 + 12 * Math.sin(c * Math.PI)} 1090) rotate(-4)`}><Jato k={cl(c * 2.6)} some={cl(c * 1.8 - 0.8)} /><Borrifador aperta={cl(1.4 - c * 2)} cor="#7B5CB2" /></g>
      <Etiqueta x={560} y={1690} k={mo(t, w('still') - 0.1)} tam={58} cor="#A8541B">Still crispy!</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 1. a floresta: troncos, folhas gigantes e névoa a passar */
const Floresta: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1380, 1.4]} a={[540, 1030, 1]} k={pr(t, w('forests') - 0.8, 1.6)} t={t}><Fundo id="fl" c={['#D9F2B8', '#5FAE7E', '#123F3B']} cy={0.35} />
    {[60, 300, 800, 1030].map((x, i) => <g key={x}><path d={`M${x - 46} -300 Q${x + 26} 700 ${x - 64} 1700 H${x + 84} Q${x + 34} 700 ${x + 50} -300 Z`} fill={i % 2 ? '#3E6B52' : '#2C5344'} stroke="#173A31" strokeWidth={5} /><path d={`M${x + 20} -200 Q${x + 60} 200 ${x + 16} 620`} fill="none" stroke="#6FA062" strokeWidth={9} /></g>)}
    <path d="M-300 1480 Q240 1400 540 1470 T1400 1450 V2300 H-300 Z" fill="#2A4A2E" /><path d="M-300 1560 Q240 1500 540 1560 T1400 1540 V2300 H-300 Z" fill="#4A2F22" />
    {[[-1, 40, 980], [1, 1040, 940], [-1, 30, 1330], [1, 1060, 1350]].map(([d, x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${-d * (62 - i * 6) + Math.sin(t + i) * 3}) scale(1.7)`}><FolhaCal tom={i} /></g>)}
    <path d="M380 -300 L700 -300 L900 1600 H180 Z" fill="url(#raio)" opacity={0.8} />
    <g transform="translate(540 1590)"><NoVaso t={t} id="pf" w={W} h={H} cor="rosa" seca={0.04} cara={<Cara t={t} abre={boca(b, t)} olha={[Math.sin(t), -0.5]} />} /></g>
    <Nevoa x={120} y={1300} t={t * 0.7} k={1.2} dir={1.4} n={14} r={100} /><Nevoa x={960} y={1100} t={t * 0.7 + 2} k={1.2} dir={-1.4} n={14} r={100} />
    <Etiqueta x={540} y={1690} k={mo(t, w('humid') - 0.2)} tam={56} cor="#1F6B45">Loves humid air</Etiqueta><Po t={t} />
  </Cam>
);
/* 2. as gotas nas folhas somem-se, puf, uma a uma */
const Puf: Cena = ({ b, t, w }) => {
  const e = w('gone') - 0.3, G: [number, number][] = [[300, 960], [430, 830], [560, 760], [690, 850], [800, 970], [380, 1080], [530, 930], [680, 1030], [760, 1120]];
  return (
    <Cam de={[540, 960, 1.45]} a={[540, 1040, 1]} k={pr(t, e - 0.2, 1.6)} t={t}><Mesa modo="sol" t={t} cor={['#FFE08A', '#F5C657', '#A8700A']} parede="#B56A86" /><Raios t={t} k={1.3} />
      <g transform="translate(540 1590)"><NoVaso t={t} id="pp" w={W} h={H} cor="rosa" murcha={lerp(0.05, 0.3, pr(t, w('dry') - 0.4, 0.8))} seca={lerp(0.3, 0.7, pr(t, w('then'), 1))} cara={<Cara t={t} abre={boca(b, t)} humor={t > w('then') ? 'preocupada' : 'feliz'} olha={[0, -1]} />} /></g>
      {G.map(([x, y], i) => { const p = cl((t - e - i * 0.13) / 0.55); return p >= 1 ? null : p <= 0 ? <path key={i} transform={`translate(${x} ${y}) scale(1.35)`} d="M0 -26 C12 -8 18 2 18 11 A18 18 0 0 1 -18 11 C-18 2 -12 -8 0 -26 Z" fill="url(#agua)" stroke="#2C86A8" strokeWidth={3} /> : <g key={i} transform={`translate(${x} ${y - p * 130})`} opacity={1 - p}>{[[-22, 0, 22], [22, 0, 24], [0, -20, 28]].map(([a, c, r], j) => <circle key={j} cx={a * (1 + p)} cy={c * (1 + p)} r={r * (0.6 + p)} fill="#fff" opacity={0.85} />)}</g>; })}
      <g transform="rotate(-8 830 660)"><Etiqueta x={830} y={660} k={mo(t, w('minutes') + 0.1, 0.35)} tam={84} cor="#D63A3A">Poof!</Etiqueta></g><Etiqueta x={540} y={1690} k={mo(t, w('minutes') - 0.1)} tam={56} cor="#A8541B">Gone in minutes</Etiqueta>
    </Cam>
  );
};
/* 4. entre amigas: elas também têm cara */
const Amigas: Cena = ({ b, t, w }) => {
  const s = pr(t, w('share') - 0.3, 0.7);
  return (
    <Cam de={[540, 1300, 1.35]} a={[540, 1050, 1]} k={pr(t, b.t0 + 0.2, 1.5)} t={t}><Lugar lugar="sala" t={t} /><Raios t={t} k={0.7} />
      <Vizinhas t={t} id="pa" liso k={(i) => mo(t, w('friends') - 0.6 + i * 0.2, 0.7)} />
      {[[225, 0.82, 0], [862, 0.84, 1]].map(([x, z, i]) => <g key={i} transform={`translate(${lerp(i ? 1400 : -300, x, mo(t, w('friends') - 0.6 + i * 0.2, 0.7))} ${1500 - 96 * z}) scale(${0.62 * z})`}><Cara t={t + 1 + i * 2} humor={i ? 'pisca' : 'feliz'} olha={[i ? -1 : 1, 0]} /></g>)}
      <g transform="translate(540 1610)"><NoVaso t={t} id="pac" w={350} h={270} s={0.96} cor="rosa" seca={lerp(0.4, 0.15, s)} cara={<Cara t={t} abre={boca(b, t)} olha={[Math.sin(t * 1.6), 0]} />} /></g>
      <Nevoa x={280} y={1160} t={t} k={s} dir={0.7} /><Nevoa x={800} y={1160} t={t + 1} k={s} dir={-0.7} />
      <Etiqueta x={540} y={1700} k={mo(t, w('share') - 0.1)} tam={56} cor="#1F6B45">Better together</Etiqueta>
    </Cam>
  );
};
/* 5. o dia de spa: a névoa do humidificador à volta dela */
const Spa: Cena = ({ b, t, w }) => {
  const e = w('humidifier') - 0.3, n = pr(t, e + 0.2, 0.9);
  return (
    <Cam de={[760, 1260, 1.4]} a={[540, 1050, 1]} k={pr(t, e - 0.2, 1.4)} t={t}><Lugar lugar="quarto" t={t} /><circle cx={420} cy={1150} r={560} fill="url(#luz)" opacity={0.5} />
      <g transform={`translate(${lerp(1400, 850, mo(t, e, 0.7))} 1540)`}><Humidificador t={t} /></g>
      <g transform="translate(385 1600)"><NoVaso t={t} id="ps" w={W} h={H} cor="rosa" seca={lerp(0.4, 0.05, n)} cresce={lerp(0.9, 1, n)} cara={<Cara t={t} abre={boca(b, t)} humor={n > 0.6 ? 'pisca' : 'feliz'} olha={[n < 0.6 ? 1 : 0, 0]} />} /></g>
      <Nevoa x={850} y={1180} t={t} k={n * 1.5} dir={-0.95} n={20} alto={440} r={76} />
      <g transform="rotate(7 800 670)"><Etiqueta x={800} y={670} k={mo(t, w('close') - 0.1, 0.35)} tam={76} cor="#D63A3A">Spa day!</Etiqueta></g><Etiqueta x={540} y={1700} k={mo(t, w('humidifier'))} tam={56} cor="#1F6B45">Humidifier wins</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 6. a folha nova desenrola-se, inteira, ao lado das velhas de borda seca */
const FolhaNova: Cena = ({ b, t, w }) => {
  const a = pr(t, w('new') - 0.5, 1.5);
  return (
    <Cam de={[540, 1120, 1.1]} a={[540, 1040, 1]} k={pr(t, w('watch') - 0.5, 1.4)} t={t}><Mesa modo="sol" t={t} cor={['#8FD0A8', '#5CAE82', '#256048']} parede="#F2C877" /><Raios t={t} /><circle cx={540} cy={860} r={430 * a} fill="url(#halo)" />
      <g transform="translate(540 1600)"><NoVaso t={t} id="pn" w={W} h={H} cor="rosa" seca={0.55} cresce={0.86} cara={<Cara t={t} abre={boca(b, t)} olha={[0, a > 0.1 ? -1 : 0]} />} />
        <g transform={`translate(0 -300) rotate(${Math.sin(t * 1.4) * 2})`}><path d={`M0 0 Q14 -200 0 ${-lerp(330, 440, a)}`} fill="none" stroke="#4D1F44" strokeWidth={18} strokeLinecap="round" /><path d={`M0 0 Q14 -200 0 ${-lerp(330, 440, a)}`} fill="none" stroke="#A8628E" strokeWidth={9} strokeLinecap="round" /><g transform={`translate(0 ${-lerp(326, 434, a)}) scale(${lerp(0.16, 1.5, a)} ${lerp(1.15, 1.5, a)})`}><FolhaCal tom={2} /></g></g></g>
      {a > 0.5 && Array.from({ length: 10 }, (_, i) => { const g = i * 0.628, d = 210 + a * 70; return <path key={i} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill="#FFF3B0" transform={`translate(${540 + Math.cos(g) * d} ${710 + Math.sin(g) * d}) scale(${1.1 + 0.4 * Math.sin(t * 5 + i)})`} />; })}
      <Etiqueta x={540} y={1700} k={mo(t, w('new') - 0.1)} tam={56} cor="#1F6B45">Watch my new leaves</Etiqueta><Po t={t} />
    </Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, Floresta, Puf, null, Amigas, Spa, FolhaNova, null, null];
export default cenas;
