// Artigo «how to repot and divide a peace lily», o vídeo em que a planta fala.
import { Etiqueta, Po, Raios, Tampo, cl, lerp, mo, pr } from '../arte';
import { Lugar, VASOS } from '../artigo';
import { Cam, Fundo, Mesa, type Cena } from '../palco';
import { Cara, Vaso, boca } from '../plantas';
import { Corte, Lirio, NoVaso, RaizesFora, Selo } from './artigo-how-to-repot-and-divide-a-peace-lily';

/* 0. pendurada por cima do vaso gigante, em pânico */
const Hook: Cena = ({ b, t, w }) => {
  const p = w('huge'), k = mo(t, p - 0.1, 0.4);
  return (
    <Cam de={[540, 940, 1.5]} a={[540, 1020, 1]} k={pr(t, 0.3, 1.2)} t={t}>
      <Mesa modo="sol" t={t} cor={['#F08E9E', '#E2707F', '#8E2F4C']} parede="#3D8A8E" /><Raios t={t} />
      <g transform={`translate(540 1690) scale(${1 + 0.04 * k})`}><Vaso w={860} h={470} cor={VASOS.terracota} id="cg" /></g>
      <g transform={`translate(540 ${1180 + Math.sin(t * 3) * 14}) rotate(${Math.sin(t * 13) * 3})`}><NoVaso t={t * 1.8} id="cp" w={330} h={264} s={0.9} murcha={0.12} cara={<Cara t={t} abre={boca(b, t)} humor="preocupada" olha={[0, 0.9]} />} /></g>
      {[-1, 1].map((d) => <path key={d} d={`M${540 + d * 210} ${1120 + Math.sin(t * 13) * 5} q${d * 30} -14 ${d * 36} -44 M${540 + d * 225} 1170 q${d * 34} -4 ${d * 52} -30`} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" />)}
      <Etiqueta x={540} y={1480} k={k} tam={66} cor="#8E1F2E">Way too big!</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 2. dentro do vaso grande: a cara dela na terra encharcada */
const Encharca: Cena = ({ b, t, w }) => {
  const g = pr(t, b.t0 + 0.4, 1.4), a = pr(t, w('rot') - 0.7, 0.9);
  return (
    <Cam de={[540, 1060, 1.3]} a={[540, 1040, 1]} k={pr(t, b.t0 + 0.2, 1.6)} t={t}><Fundo id="pp2" c={['#CFE6DA', '#6DAFA3', '#1E5560']} /><Tampo y={1560} escuro />
      <Corte t={t} molha={g} apodrece={a}><g transform="translate(540 1006) scale(.86)"><Lirio t={t} murcha={0.2 + 0.6 * a} /></g></Corte>
      <g transform="translate(540 1370)"><Cara t={t} s={0.9} tinta="#120608" abre={boca(b, t)} humor="preocupada" olha={[0, -0.5]} /></g>
      <Etiqueta x={540} y={1665} k={mo(t, w('wet'))} tam={56} cor="#1F6E8E">Too much wet soil</Etiqueta>
    </Cam>
  );
};
/* 3. as raízes a espreitar por baixo; ela olha para elas */
const Espreita: Cena = ({ b, t, w }) => {
  const r = pr(t, w('poking') - 0.5, 1), ok = t > w('okay') - 0.1;
  return (
    <Cam de={[540, 1420, 1.5]} a={[540, 1060, 1]} k={pr(t, w('hole') - 0.3, 1)} t={t}><Lugar lugar="varanda" t={t} />
      <ellipse cx={540} cy={1650} rx={220} ry={26} fill="url(#sombra)" />
      <g transform={`translate(540 ${1400 + Math.sin(t * 2) * 8}) rotate(${Math.sin(t * 2.6) * 2})`}><RaizesFora t={t * 2} k={r} /><NoVaso t={t} id="pe" w={350} h={286} cara={<Cara t={t} abre={boca(b, t)} humor={ok ? 'pisca' : 'preocupada'} olha={[0, ok ? 0 : 0.9]} />} /></g>
      <Etiqueta x={540} y={1680} k={mo(t, w('poking'))} tam={54} cor="#A8541B">Roots poking out</Etiqueta>
    </Cam>
  );
};
/* 4. os três vasos: o velho, o certo, o exagero; ela salta para o do meio */
const Tamanho: Cena = ({ b, t, w }) => {
  const e = w('one') - 0.5, p = pr(t, e, 0.6), x = lerp(230, 540, p), cara = <Cara t={t} abre={boca(b, t)} olha={[p < 1 ? 0.9 : 0, 0]} />;
  return (
    <Cam de={[300, 1200, 1.3]} a={[540, 1050, 1]} k={pr(t, b.t0 + 0.2, 1.6)} t={t}><Mesa modo="sol" t={t} cor={['#FFE08A', '#F5C657', '#A8700A']} parede="#7FB58A" /><Raios t={t} />
      <g transform="translate(920 1550)"><Vaso w={400} h={400} cor={VASOS.terracota} id="qg" /></g><Selo x={920} y={1350} k={mo(t, w('one') + 0.5)} z={1.2} tipo="nao" />
      {p < 0.5 ? <g transform={`translate(${x} ${1550 - Math.sin(p * Math.PI) * 280}) rotate(${p * 24})`}><NoVaso t={t} id="qp" w={280} h={220} cara={cara} /></g>
        : <g transform={`translate(${x} ${1550 - Math.sin(p * Math.PI) * 280}) rotate(${(1 - p) * 24}) scale(1 ${1 + 0.06 * Math.sin((t - e) * 14) * cl(1.6 - (t - e))})`}><NoVaso t={t} id="qm" w={334} h={270} cor="azul" cara={cara} /></g>}
      <Etiqueta x={540} y={1670} k={mo(t, w('one') + 0.2)} tam={58} cor="#1F6B45">One size up</Etiqueta><Po t={t} />
    </Cam>
  );
};
/* 5. pop: a gémea; olham uma para a outra */
const Gemea: Cena = ({ b, t, w }) => {
  const e = w('twin') - 0.1, p = mo(t, e, 0.6), x = 235 * p, j = t > w('split') ? 0 : 1;
  return (
    <Cam de={[540, 1200, 1.3]} a={[540, 1040, 1]} k={pr(t, b.t0, 1.4)} t={t}><Lugar lugar="sala" t={t} /><circle cx={540} cy={1180} r={600 * cl(p)} fill="url(#halo)" opacity={0.7} />
      {p > 0 && <g transform={`translate(${540 + x} ${1580 - Math.abs(Math.sin((t - e) * 5)) * 40 * cl(2 - (t - e))})`}><NoVaso t={t + 2} id="g2" w={320} h={256} s={0.96} cor="rosa" cara={<Cara t={t + 1.3} humor={t > w('leaves') ? 'pisca' : 'feliz'} olha={[-0.9 * j, 0]} />} /></g>}
      <g transform={`translate(${540 - x} 1580)`}><NoVaso t={t} id="g1" w={320} h={256} s={0.96} cara={<Cara t={t} abre={boca(b, t)} olha={[0.9 * j * cl(p), 0]} />} /></g>
      <Etiqueta x={540} y={1690} k={mo(t, w('roots'))} tam={54} cor="#1F6B45">Roots and leaves on both</Etiqueta>
      {p > 0 && Array.from({ length: 12 }, (_, i) => { const a = i * 0.524, d = 180 + cl((t - e) * 1.5) * 320; return <path key={i} d="M0 -20 L6 -6 L20 0 L6 6 L0 20 L-6 6 L-20 0 L-6 -6 Z" fill="#FFF3B0" transform={`translate(${540 + Math.cos(a) * d} ${1130 + Math.sin(a) * d}) scale(${1.7 * cl(1.6 - (t - e))})`} />; })}
    </Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, null, Encharca, Espreita, Tamanho, Gemea, null, null, null];
export default cenas;
