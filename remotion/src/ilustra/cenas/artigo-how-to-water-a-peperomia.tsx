// Artigo «how to water a peperomia», o vídeo do narrador. As peças (a folha redonda e carnuda, a
// peperómia, o regador, o vaso cortado) servem também o vídeo da planta.
import React from 'react';
import { Etiqueta, Po, Raios, Selo as SeloBase, cl, lerp, mo, pr, rng } from '../arte';
import { Dedo, Lugar, VASOS, type PlantaPropria } from '../artigo';
import { mistura } from '../flora';
import { Cam, Fundo, type Cena } from '../palco';
import { Vaso } from '../plantas';

const Selo: React.FC<{ x: number; y: number; k: number; z?: number; tipo: 'sim' | 'nao' }> = ({ x, y, k, z = 1.2, tipo }) => <g transform={`translate(${x} ${y}) scale(${z})`}><SeloBase x={0} y={0} k={k} tipo={tipo} /></g>;
export const TOM = [['#B5E08A', '#4FA35B', '#1A5A3E', '#DDF5BE'], ['#8FD07C', '#3A8A52', '#154A38', '#C6EBA6'], ['#74B874', '#2C6F48', '#103E31', '#AEDCA0']];
const SECO = ['#F7E79A', '#DDB63F', '#8A661A', '#FFF3C0'];
/* a folha da peperómia: redonda, grossa e brilhante; pé em 0,0, ponta em 0,-190 */
const COLHER = 'M0 0 C-34 -6 -92 -44 -90 -112 C-88 -166 -42 -192 0 -190 C42 -192 88 -166 90 -112 C92 -44 34 -6 0 0 Z';
export const Gorda: React.FC<{ c?: string[]; agua?: number; t?: number; id?: string }> = ({ c = TOM[0], agua, t = 0, id = 'g' }) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <path d={COLHER} fill={c[2]} stroke={c[2]} strokeWidth={9} transform="translate(4 7)" />
    <path d={COLHER} fill={c[1]} stroke={c[2]} strokeWidth={5} />
    <path d="M0 0 C34 -6 92 -44 90 -112 C88 -166 42 -192 0 -190 C50 -150 52 -50 0 0 Z" fill={c[2]} opacity={0.3} />
    {agua !== undefined && <g><defs><clipPath id={`ag${id}`}><path d={COLHER} transform="translate(0 -12) scale(.87)" /></clipPath></defs><g clipPath={`url(#ag${id})`}><rect x={-100} y={-200} width={200} height={210} fill="#E9FAF4" opacity={0.85} /><path d={`M-110 ${lerp(0, -160, agua) + Math.sin(t * 2.4) * 4} Q-50 ${lerp(0, -160, agua) - 10} 0 ${lerp(0, -160, agua)} T110 ${lerp(0, -160, agua) + Math.sin(t * 2.4) * 4} V20 H-110 Z`} fill="#45B4D6" /><path d={`M-110 ${lerp(0, -160, agua) + Math.sin(t * 2.4) * 4} Q-50 ${lerp(0, -160, agua) - 10} 0 ${lerp(0, -160, agua)} T110 ${lerp(0, -160, agua) + Math.sin(t * 2.4) * 4}`} fill="none" stroke="#fff" strokeWidth={6} />{[0, 1, 2, 3].map((i) => { const p = (t * 0.4 + i * 0.25) % 1; return <circle key={i} cx={-36 + i * 24} cy={lerp(-16, -150 * agua, p)} r={5 + (i % 2) * 4} fill="none" stroke="#fff" strokeWidth={3.5} opacity={1 - p} />; })}</g></g>}
    <path d="M0 -4 Q4 -90 0 -168" fill="none" stroke={c[3]} strokeWidth={6} opacity={0.75} />{agua === undefined && <path d="M0 -40 Q-34 -62 -56 -100 M0 -40 Q34 -62 56 -100 M0 -90 Q-22 -112 -36 -146 M0 -90 Q22 -112 36 -146" fill="none" stroke={c[3]} strokeWidth={3} opacity={0.45} />}
    <path d="M-66 -96 C-68 -138 -44 -162 -18 -168" fill="none" stroke="#fff" strokeWidth={13} opacity={0.7} /><circle cx={-62} cy={-72} r={6.5} fill="#fff" opacity={0.7} /></g>
);
/* a peperómia sem vaso: raiz em 0,0, hastes grossas e folhas redondas, ~430 de alto */
export const Peperomia: React.FC<{ t: number; murcha?: number; cresce?: number; amarela?: number; agua?: number; id?: string }> = ({ t, murcha: m = 0, cresce = 1, amarela = 0, agua, id = 'p' }) => {
  const r = rng(17), hs = [-1, 1, -0.55, 0.55, 0].map((q, i) => ({ q, i, H: 340 - Math.abs(q) * 110 + r() * 24, a: r() * 6 }));
  return <g strokeLinecap="round" strokeLinejoin="round">{hs.map(({ q, i, H: h, a }) => {
    const H = h * cresce, ang = q * (36 + m * 42) + (q === 0 ? m * 16 : 0) + Math.sin(t * 1.2 + a) * 1.2, cor = (k: number) => TOM[(i + k) % 3].map((x, n) => mistura(x, SECO[n], cl(amarela * (0.6 + ((i * 3 + k * 2) % 5) * 0.16))));
    return <g key={i} transform={`rotate(${ang})`}><path d={`M0 8 Q${q * 30} ${-H * 0.5} 0 ${-H}`} fill="none" stroke="#5B2A2E" strokeWidth={30} /><path d={`M0 8 Q${q * 30} ${-H * 0.5} 0 ${-H}`} fill="none" stroke="#B9705C" strokeWidth={20} /><path d={`M-5 0 Q${q * 30 - 5} ${-H * 0.5} -5 ${-H}`} fill="none" stroke="#EDB196" strokeWidth={5} opacity={0.8} />
      {[0.42, 0.7].map((y, k) => [-1, 1].map((d) => <g key={`${k}${d}`} transform={`translate(${q * 60 * y * (1 - y)} ${-H * y}) rotate(${d * (72 - k * 12 + m * 62) + Math.sin(t * 1.6 + a + k + d) * 2}) scale(${(0.72 - k * 0.04) * cl(cresce * 1.5 - y * 0.5)})`}><path d="M0 6 V-22" stroke="#5B2A2E" strokeWidth={17} /><g transform="translate(0 -16)"><Gorda c={cor(k)} agua={agua} t={t + k} id={`${id}${i}${k}${d}`} /></g></g>))}
      <g transform={`translate(0 ${-H})`}>{[-44, 44, 0].map((g, k) => <g key={g} transform={`rotate(${g + Math.sign(q || 1) * m * 50}) scale(${k === 2 ? 0.66 : 0.6})`}><Gorda c={cor(k + 1)} agua={agua} t={t + k} id={`${id}${i}t${k}`} /></g>)}</g></g>; })}</g>;
};
export const planta: PlantaPropria = ({ t, murcha = 0, cresce }) => <Peperomia t={t} murcha={murcha} amarela={murcha * 0.8} cresce={cresce} />;
export const NoVaso: React.FC<{ id: string; s?: number; cor?: string } & React.ComponentProps<typeof Peperomia>> = ({ s = 1, cor = 'rosa', ...p }) => <g transform={`scale(${s})`}><g transform="translate(0 -236)"><Peperomia {...p} /></g><Vaso w={290} h={240} cor={VASOS[cor]} id={`v${p.id}`} /></g>;
export const Gota: React.FC<{ x: number; y: number; s?: number; g?: number; o?: number }> = ({ x, y, s = 1, g = 0, o = 1 }) => <path transform={`translate(${x} ${y}) rotate(${g}) scale(${s})`} d="M0 -26 C12 -8 18 2 18 11 A18 18 0 0 1 -18 11 C-18 2 -12 -8 0 -26 Z" fill="url(#agua)" stroke="#2C86A8" strokeWidth={3} opacity={o} />;
/* regador: o crivo em 0,0, a apontar para a esquerda e para baixo */
export const Regador: React.FC<{ cor?: string[] }> = ({ cor = ['#FFD66B', '#F0A62B', '#8A4D08'] }) => <g strokeLinejoin="round" strokeLinecap="round"><path d="M330 20 C470 -120 640 -40 590 190" fill="none" stroke={cor[2]} strokeWidth={42} /><path d="M330 20 C470 -120 640 -40 590 190" fill="none" stroke={cor[0]} strokeWidth={28} />
  <path d="M10 -6 L280 196 V120 L44 -44 Z" fill={cor[1]} stroke={cor[2]} strokeWidth={7} /><path d="M268 20 H596 L620 290 Q620 320 590 320 H276 Q246 320 248 290 Z" fill={cor[1]} stroke={cor[2]} strokeWidth={7} /><path d="M268 20 H440 C380 110 380 230 420 320 H276 Q246 320 248 290 Z" fill={cor[0]} opacity={0.75} /><ellipse cx={432} cy={20} rx={164} ry={30} fill={cor[2]} /><path d="M300 90 L290 260" stroke="#fff" strokeWidth={15} opacity={0.65} /><path d="M-36 30 L66 -74 L40 -96 L-62 8 Z" fill={cor[0]} stroke={cor[2]} strokeWidth={7} /></g>;
/* a água do crivo, a cair de (x,y) até y1 */
export const Chuveiro: React.FC<{ x: number; y: number; y1: number; t: number; o?: number; n?: number; larga?: number }> = ({ x, y, y1, t, o = 1, n = 20, larga = 150 }) => o <= 0 ? null : <g opacity={o}>{Array.from({ length: n }, (_, i) => { const p = (t * 1.5 + i * 0.618) % 1, q = ((i * 29) % 83) / 83 - 0.5; return <Gota key={i} x={x - p * 70 + q * lerp(70, larga, p)} y={lerp(y, y1, p * p * 0.6 + p * 0.4)} s={0.95} g={10} />; })}</g>;
/* o vaso cortado ao meio, base em 0,0, 430 de alto; humida 0..1 (cor da terra), agua 0..1, podre 0..1 */
export const Corte: React.FC<{ t: number; id: string; agua?: number; humida?: number; podre?: number; cor?: string; vivas?: boolean }> = ({ t, id, agua = 0, humida = 0.6, podre = 0, cor = 'rosa', vivas }) => {
  const v = VASOS[cor], n = -24 - agua * 330, rz = mistura('#FFF0CB', '#4A2C1E', podre), P = 'M-226 -392 L-172 -16 Q0 8 172 -16 L226 -392 Z';
  return <g strokeLinejoin="round" strokeLinecap="round"><defs><clipPath id={`co${id}`}><path d={P} /></clipPath></defs><ellipse cy={8} rx={300} ry={30} fill="url(#sombra)" />
    <g clipPath={`url(#co${id})`}><rect x={-260} y={-430} width={520} height={460} fill={mistura('#C08F5E', '#4A2A1E', humida)} />{Array.from({ length: 54 }, (_, i) => <ellipse key={i} cx={((i * 97) % 440) - 220} cy={-16 - ((i * 61) % 370)} rx={10} ry={6.5} fill={mistura(i % 2 ? '#DDB583' : '#8E5F3A', i % 2 ? '#6E4432' : '#2B1712', humida)} />)}
      {agua > 0 && <g><path d={`M-260 ${n + Math.sin(t * 2.4) * 6} Q-130 ${n - 16} 0 ${n} T260 ${n + Math.sin(t * 2.4) * 6} V30 H-260 Z`} fill="#3DA6C9" opacity={0.66} /><path d={`M-260 ${n + Math.sin(t * 2.4) * 6} Q-130 ${n - 16} 0 ${n} T260 ${n + Math.sin(t * 2.4) * 6}`} fill="none" stroke="#D5F6FC" strokeWidth={9} /></g>}
      {[[-150, 250], [160, 230], [-80, 330], [80, 336], [6, 356], [-196, 140], [190, 130]].map(([x, h], i) => { const q = vivas ? Math.sin(t * 2 + i) * 6 : 0, d = `M${Math.sign(x) * 14} -396 C${x * 0.3} ${-396 + h * 0.3} ${x * 1.1 + q} ${-396 + h * 0.5} ${x * 0.85 + q} ${-396 + h} M${x * 0.76} ${-396 + h * 0.5} q${Math.sign(x) * 30} 20 ${Math.sign(x) * 44} 60 M${x * 0.5} ${-396 + h * 0.32} q${-Math.sign(x) * 20} 30 ${-Math.sign(x) * 14} 74`; return <g key={i}><path d={d} fill="none" stroke="#3A2116" strokeWidth={19} /><path d={d} fill="none" stroke={rz} strokeWidth={11} />{podre > 0.4 && [0.5, 0.8].map((u) => <circle key={u} cx={x * (u + 0.1)} cy={-396 + h * u} r={15 * cl((podre - 0.4) * 2)} fill="#6E7F2E" stroke="#2B1712" strokeWidth={4} />)}</g>; })}</g>
    <path d="M-226 -392 L-172 -16 Q0 8 172 -16 L226 -392" fill="none" stroke={v[0]} strokeWidth={28} /><path d="M-226 -392 L-172 -16 Q0 8 172 -16 L226 -392" fill="none" stroke={v[1]} strokeWidth={15} /><path d="M-250 -430 H250 L240 -374 H-240 Z" fill={v[1]} stroke={v[0]} strokeWidth={6} /><path d="M-226 -412 H120" stroke="#fff" strokeWidth={9} opacity={0.5} /></g>;
};
/* folha de calendário com «SUN»; centro em 0,0 */
export const Domingo: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><rect x={-142} y={-120} width={300} height={280} rx={28} fill="#1B0A1E" opacity={0.25} /><rect x={-150} y={-130} width={300} height={280} rx={28} fill="#FFFDF4" stroke="#7E1420" strokeWidth={7} /><path d="M-150 -44 V-102 Q-150 -130 -122 -130 H122 Q150 -130 150 -102 V-44 Z" fill="#DE3F3F" stroke="#7E1420" strokeWidth={7} />{[-80, 80].map((x) => <path key={x} d={`M${x} -156 v50`} stroke="#5B4A55" strokeWidth={17} />)}<text textAnchor="middle" y={88} fontFamily="Jakarta" fontWeight={800} fontSize={118} fill="#DE3F3F">SUN</text></g>;

/* 0. o regador de domingo enche o vaso; a água sobe até às folhas */
const Hook: Cena = ({ b, t, w }) => {
  const a = pr(t, 0.1, 2.3), e = w('drowning') - 0.1;
  return (
    <Cam de={[560, 1000, 1.45]} a={[540, 1050, 1]} k={pr(t, 0.5, 1.5)} t={t}><Fundo id="h0" c={['#FFD9A0', '#F08A6B', '#8C2F5A']} /><Raios t={t} /><circle cx={480} cy={1060} r={620} fill="url(#halo)" opacity={0.7} /><rect x={-400} y={1560} width={1880} height={800} fill="#5E1F4A" />
      <g transform={`translate(${450 + Math.sin(t * 34) * 4 * cl(1 - Math.abs(t - e - 0.4) * 1.6)} 1610) scale(1.12)`}><g transform="translate(0 -404)"><Peperomia id="h" t={t} murcha={lerp(0.05, 0.6, pr(t, e - 0.2, 1.1))} amarela={lerp(0, 0.75, pr(t, e - 0.2, 1.2))} /></g><Corte id="h" t={t} agua={lerp(0.25, 1.06, a)} podre={pr(t, e, 1)} />
        {[-1, 1].map((d) => [0, 1, 2].map((i) => { const p = (t * 1.1 + i / 3) % 1; return a > 0.85 ? <Gota key={`${d}${i}`} x={d * lerp(246, 290, p)} y={lerp(-420, 0, p * p)} s={1.3} /> : null; }))}</g>
      <Chuveiro x={650} y={800} y1={1180} t={t} larga={230} n={26} /><g transform={`translate(665 760) rotate(${-6 + Math.sin(t * 3) * 2}) scale(.72)`}><Regador /></g>
      <g transform={`translate(215 760) rotate(${-9 + Math.sin(t * 2) * 2}) scale(${mo(t, Math.max(0, w('sunday') - 0.1), 0.4)})`}><Domingo s={0.95} /></g></Cam>
  );
};
/* 1. dia seguinte: a planta de pé, com um cantil e gotas dentro das folhas */
const Propria: Cena = ({ b, t, w }) => {
  const e = w('carries') - 0.2, g = w('own') - 0.1;
  return (
    <Cam de={[540, 1200, 1.4]} a={[540, 1050, 1]} k={pr(t, b.t0 + 0.2, 2)} t={t}><Lugar lugar="escritorio" t={t} /><Raios t={t} k={0.8} /><circle cx={540} cy={1040} r={600} fill="url(#luz)" opacity={0.6} />
      <g transform={`translate(540 ${1590 - Math.abs(Math.sin((t - e) * 5)) * 20 * cl((t - e) * 3) * cl(1 - (t - e - 1.2))})`}><NoVaso id="p1" t={t} s={1.35} murcha={lerp(0.45, 0, pr(t, b.t0 + 0.2, 1.5))} amarela={lerp(0.5, 0, pr(t, b.t0 + 0.2, 1.5))} /></g>
      {[[250, 860], [830, 900], [540, 620], [190, 1160], [890, 1180]].map(([x, y], i) => { const k = mo(t, g + i * 0.1, 0.45); return k > 0 ? <g key={i} transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 9}) scale(${k})`}><circle r={74} fill="#fff" opacity={0.92} /><circle r={62} fill="#BFEAF5" /><Gota x={0} y={6} s={1.9} /></g> : null; })}
      <Selo x={850} y={1480} k={mo(t, w('fix') - 0.1)} tipo="sim" /></Cam>
  );
};
/* 2. uma folha cortada à vista: cheia de água; o domingo falhado passa */
const Deposito: Cena = ({ b, t, w }) => {
  const n = pr(t, w('store') - 0.5, 1.2), m = w('missed') - 0.3;
  return (
    <Cam de={[400, 900, 1.35]} a={[540, 1050, 1]} k={pr(t, m - 0.4, 1.4)} t={t}><Lugar lugar="janela" t={t} /><Raios t={t} />
      <path d="M430 1900 C470 1700 440 1560 440 1440" fill="none" stroke="#5B2A2E" strokeWidth={112} strokeLinecap="round" /><path d="M430 1900 C470 1700 440 1560 440 1440" fill="none" stroke="#B9705C" strokeWidth={88} strokeLinecap="round" /><path d="M440 1880 C476 1700 446 1560 446 1450" fill="none" stroke="#6CC8E2" strokeWidth={38} strokeLinecap="round" strokeDasharray="60 34" strokeDashoffset={t * 70} opacity={n} />
      <g transform={`translate(440 1480) rotate(${-4 + Math.sin(t * 1.2) * 1.5}) scale(4.1)`}><Gorda c={TOM[0]} agua={n * 0.9} t={t} id="dep" /></g>
      <g transform={`translate(850 1230) rotate(${6 + Math.sin(t * 2) * 2}) scale(${mo(t, m, 0.45)})`}><Domingo s={0.92} /><path d="M-130 130 L130 -110" stroke="#3B1547" strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray={`${pr(t, m + 0.3, 0.35)} 1`} /></g>
      <Etiqueta x={440} y={1650} k={mo(t, w('store') - 0.1)} tam={60} cor="#1F6E8C">Water inside</Etiqueta><Selo x={910} y={1480} k={mo(t, w('big') - 0.1)} z={1.05} tipo="sim" /><Po t={t} /></Cam>
  );
};
/* 3. debaixo da terra: raízes brancas que escurecem dentro de água */
const Raizes: Cena = ({ b, t, w }) => {
  const a = pr(t, w('stays') - 0.3, 1), p = pr(t, w('roots') - 0.1, 1.2);
  return (
    <Cam de={[540, 1080, 0.98]} a={[540, 1130, 1.1]} k={pr(t, w('because') - 0.3, 1.6)} t={t}><Fundo id="rz" c={['#8FD0DC', '#3E7FA3', '#16324F']} /><Raios t={t} k={0.5} />
      <g transform="translate(540 1660) scale(1.5)"><g transform="translate(0 -404) scale(.72)"><Peperomia id="r" t={t} murcha={0.15 + p * 0.5} amarela={p * 0.8} /></g><Corte id="r" t={t} humida={1} agua={lerp(0.3, 0.95, a)} podre={p} vivas={p < 0.3} />
        {Array.from({ length: 9 }, (_, i) => { const q = (t * 0.4 + i * 0.137) % 1; return <circle key={i} cx={-150 + i * 37 + Math.sin(t * 3 + i) * 7} cy={lerp(-20, -330, q)} r={5 + (i % 3) * 4} fill="none" stroke="#E6FBFF" strokeWidth={4} opacity={1 - q} />; })}</g>
      <Selo x={850} y={1560} k={mo(t, w('rot') - 0.1)} z={1} tipo="nao" /></Cam>
  );
};
/* a superfície da terra com um dedo: f 0..1 entra. humida: cor e terra colada. centro da boca do vaso em 0,0 */
export const Boca: React.FC<{ t: number; f: number; humida?: boolean; id: string; cor?: string; manga?: string; sai?: number }> = ({ t, f, humida, id, cor = 'rosa', manga = '#2F8F8A', sai = 0 }) => {
  const v = VASOS[cor]; return <g strokeLinejoin="round" strokeLinecap="round"><ellipse rx={430} ry={110} fill={v[2]} stroke={v[0]} strokeWidth={7} /><ellipse cy={12} rx={394} ry={90} fill={humida ? '#3B2018' : '#C08F5E'} />{Array.from({ length: 64 }, (_, k) => { const a = k * 2.4, r = Math.sqrt((k + 0.5) / 64); return <ellipse key={k} cx={Math.cos(a) * r * 370} cy={12 + Math.sin(a) * r * 76} rx={12} ry={7} fill={humida ? (k % 2 ? '#63392A' : '#241109') : k % 2 ? '#E0B98A' : '#936238'} />; })}
    <g transform="translate(-225 0) scale(.86)"><Peperomia id={`b${id}`} t={t} murcha={humida ? 0.05 : 0.22} /></g><ellipse cx={110} cy={26} rx={62 * f} ry={21 * f} fill="#160906" /><defs><clipPath id={`bo${id}`}><rect x={-600} y={-1500} width={1700} height={1526} /></clipPath></defs><g clipPath={`url(#bo${id})`}><g transform={`translate(110 ${lerp(-620, 120, f) - sai * 230}) scale(.95)`}><Dedo manga={manga} />{humida && sai > 0 && [[-16, -20], [10, -34], [-4, -64], [18, -84], [-20, -92]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={13} ry={9} fill="#3B2018" stroke="#160906" strokeWidth={3} />)}</g></g>
    <path d="M-430 0 C-430 148 430 148 430 0 L366 420 Q0 500 -366 420 Z" fill={v[1]} stroke={v[0]} strokeWidth={7} /><path d="M-430 0 C-430 148 430 148 430 0 L420 70 C390 210 -390 210 -420 70 Z" fill={v[2]} opacity={0.55} /><path d="M-362 176 L-324 380" stroke="#fff" strokeWidth={18} opacity={0.45} /></g>;
};
/* 4. o calendário voa; o dedo entra na terra, com a régua de uma polegada */
const Polegada: Cena = ({ b, t, w }) => {
  const v = cl((t - w('forget') - 0.3) / 1.0), f = pr(t, w('push') - 0.1, 0.8), k = mo(t, w('inch') - 0.2);
  return (
    <Cam de={[540, 900, 1.3]} a={[540, 1070, 1]} k={pr(t, w('push') - 0.3, 1.2)} t={t}><Fundo id="po" c={['#D9F0B8', '#8CC283', '#2E6B5A']} /><circle cx={540} cy={1000} r={640} fill="url(#luz)" opacity={0.6} />
      <g transform="translate(520 1240)"><Boca id="po" t={t} f={f} /></g>
      <g transform={`translate(${lerp(560, 1700, v * v)} ${800 - Math.sin(v * 3) * 260}) rotate(${v * 320}) scale(1.25)`}><Domingo /></g>
      <g transform={`translate(840 1280) scale(${k})`} strokeLinecap="round"><path d="M-116 -56 V46 M-146 -56 H-86 M-146 46 H-86" stroke="#3B1547" strokeWidth={22} /><path d="M-116 -56 V46 M-146 -56 H-86 M-146 46 H-86" stroke="#FFC94D" strokeWidth={11} /></g><Etiqueta x={880} y={1278} k={k} tam={54} cor="#3B1547">1 inch</Etiqueta></Cam>
  );
};
/* 5. dois quadros: húmida, espera; seca, rega */
const Dois: Cena = ({ b, t, w }) => {
  const a = w('damp') - 0.35, c = w('dry') - 0.35;
  return (
    <Cam de={[540, 820, 1.25]} a={[540, 1060, 1]} k={pr(t, c - 0.3, 1)} t={t}><Fundo id="do" c={['#F3D9F5', '#B98AD0', '#57327E']} />
      {[0, 1].map((i) => { const e = i ? c : a, k = mo(t, e, 0.5), y = 510 + i * 590, h = !i; return <g key={i} transform={`translate(${(1 - cl(k, 0, 1.1)) * (i ? 1200 : -1200)} 0)`}><defs><clipPath id={`do${i}`}><rect x={70} y={y} width={940} height={560} rx={54} /></clipPath></defs><g clipPath={`url(#do${i})`}><rect x={70} y={y} width={940} height={560} fill={h ? '#5FB3CF' : '#F2A65A'} /><circle cx={380} cy={y + 260} r={420} fill="url(#luz)" opacity={0.6} />
        <g transform={`translate(390 ${y + 420}) scale(.74)`}><Boca id={`do${i}`} t={t} f={pr(t, e + 0.1, 0.4)} sai={pr(t, e + 0.55, 0.4)} humida={h} manga={h ? '#E2578F' : '#7C3F7D'} /></g>
        {!h && <g opacity={cl((t - w('water') + 0.25) * 4)}><Chuveiro x={700} y={y + 190} y1={y + 410} t={t} n={12} larga={90} /><g transform={`translate(705 ${y + 160}) scale(.46)`}><Regador /></g></g>}</g><rect x={70} y={y} width={940} height={560} rx={54} fill="none" stroke="#FFF3D6" strokeWidth={10} />
        {h ? <g transform={`translate(840 ${y + 210}) scale(${mo(t, w('wait') - 0.15)})`}><circle r={112} fill="#fff" /><path d="M-22 -50 V50 M22 -50 V50" transform="scale(1.1)" stroke="#1F6E8C" strokeWidth={28} strokeLinecap="round" /></g> : null}
        <Etiqueta x={800} y={y + 460} k={mo(t, h ? w('wait') - 0.1 : w('water') - 0.1)} tam={62} cor={h ? '#1F4E78' : '#8E3B14'}>{h ? 'Damp: wait' : 'Dry: water'}</Etiqueta></g>; })}</Cam>
  );
};
/* 6. escorre para o prato, e o prato despeja-se no lava-loiça */
const Prato: React.FC<{ agua: number; t: number }> = ({ agua, t }) => <g strokeLinejoin="round"><path d="M-250 -34 H250 L206 22 Q0 38 -206 22 Z" fill="url(#loica)" stroke="#123F47" strokeWidth={6} /><ellipse cy={-34} rx={250} ry={34} fill="#1B525B" stroke="#8AD3CD" strokeWidth={6} />{agua > 0 && <ellipse cy={-32} rx={228 * (0.5 + 0.5 * agua)} ry={26 * (0.5 + 0.5 * agua) + Math.sin(t * 4)} fill="url(#agua)" />}</g>;
const Escorre: Cena = ({ b, t, w }) => {
  const d = w('drains') - 0.2, e = w('empty') - 0.3, k = pr(t, e, 0.8), v = pr(t, e + 0.7, 0.5), rega = cl((e + 0.1 - t) * 3);
  return (
    <Cam de={[440, 980, 1.35]} a={[540, 1060, 1]} k={pr(t, d - 0.5, 1.2)} t={t}><Lugar lugar="cozinha" t={t} />
      <g transform={`translate(420 ${1600 - k * 130})`}><NoVaso id="es" t={t} s={1.35} murcha={lerp(0.25, 0, pr(t, b.t0, 1.5))} /></g>
      {t > d && k < 0.6 && [-60, 0, 60].map((x, i) => { const p = (t * 1.6 + i / 3) % 1; return <Gota key={i} x={420 + x * 1.5} y={lerp(1590, 1650, p)} s={1.1} />; })}
      <g transform={`translate(${lerp(420, 800, k)} ${lerp(1672, 1330, k)}) rotate(${v * 52}) scale(${lerp(1, 0.84, k)})`}><Prato t={t} agua={pr(t, d, 1) * (1 - pr(t, e + 0.9, 0.8))} /></g>
      {v > 0.4 && <path d={`M955 1480 Q985 1560 982 ${lerp(1500, 1800, cl((t - e - 0.9) * 3))}`} fill="none" stroke="#7FD3E6" strokeWidth={34 * (1 - pr(t, e + 1.5, 0.7))} strokeLinecap="round" />}
      <Chuveiro x={640} y={860} y1={1240} t={t} o={rega} larga={190} /><g transform={`translate(${650 + (1 - rega) * 700} 810) rotate(-4) scale(.66)`}><Regador /></g>
      <g transform={`translate(830 800) scale(${mo(t, w('few') - 0.1)})`}><circle r={130} fill="#FFFDF4" stroke="#3B1547" strokeWidth={12} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -108 v18" stroke="#3B1547" strokeWidth={8} transform={`rotate(${i * 30})`} />)}<path d={`M0 0 L0 -108 A108 108 0 0 1 ${Math.sin(1.0) * 108} ${-Math.cos(1.0) * 108} Z`} fill="#F4A3BC" /><path d="M0 0 V-84" stroke="#DE3F3F" strokeWidth={12} strokeLinecap="round" transform={`rotate(${lerp(0, 57, pr(t, w('few'), 0.9))})`} /><circle r={12} fill="#3B1547" /></g>
      <Selo x={850} y={1090} k={mo(t, w('saucer') - 0.1)} z={1.05} tipo="sim" /></Cam>
  );
};
/* 7. metade ao sol, metade às escuras: a mesma rega, duas terras */
const Luzes: Cena = ({ b, t, w }) => {
  const s = pr(t, w('dries') - 0.2, 1.1), d = pr(t, w('dark') - 0.5, 0.7);
  return (
    <Cam de={[300, 1100, 1.3]} a={[540, 1060, 1]} k={pr(t, w('dark') - 0.7, 1)} t={t}><defs><clipPath id="lu1"><path d="M-400 -400 H590 L490 2400 H-400 Z" /></clipPath><clipPath id="lu2"><path d="M590 -400 H1480 V2400 H490 Z" /></clipPath></defs>
      <g clipPath="url(#lu1)"><Fundo id="lu1f" c={['#FFF0B8', '#F8BE57', '#D9762B']} /><g transform="translate(190 660)"><circle r={330} fill="url(#halo)" />{Array.from({ length: 12 }, (_, k) => <path key={k} d="M-15 -128 L0 -186 L15 -128 Z" transform={`rotate(${k * 30 + t * 16})`} fill="#FFC23D" stroke="#E07A12" strokeWidth={4} />)}<circle r={108} fill="url(#orbe)" stroke="#E07A12" strokeWidth={6} /></g></g>
      <g clipPath="url(#lu2)"><Fundo id="lu2f" c={['#5A62A6', '#333A78', '#12133A']} /><path d="M700 560 H1480 M700 600 V2000" stroke="#6F78C0" strokeWidth={6} opacity={0.5} /><path d="M930 560 a86 86 0 1 0 60 130 a70 70 0 0 1 -60 -130 Z" fill="#E9ECFF" opacity={0.9} /></g>
      <path d="M-400 1600 H520 L490 2400 H-400 Z" fill="#B8612A" /><path d="M520 1600 H1480 V2400 H490 Z" fill="#1A1B48" /><path d="M590 -400 L490 2400" stroke="#FFF3D6" strokeWidth={14} />
      <g transform="translate(262 1640) scale(.9)"><g transform="translate(0 -404)"><Peperomia id="l1" t={t} /></g><Corte id="l1" t={t} humida={1 - s} vivas />{[0, 1, 2, 3].map((i) => { const p = (t * 0.6 + i / 4) % 1; return <Gota key={i} x={-150 + i * 100} y={lerp(-440, -700, p)} s={1.1} o={s * (1 - p)} />; })}</g>
      <g transform="translate(806 1640) scale(.9)"><g transform="translate(0 -404)"><Peperomia id="l2" t={t} murcha={0.12} /></g><Corte id="l2" t={t} humida={1} agua={0.3} cor="azul" /></g><rect x={560} y={500} width={900} height={1500} fill="#0E0F33" opacity={0.28} clipPath="url(#lu2)" />
      <Etiqueta x={262} y={1690} k={mo(t, w('faster') - 0.15)} tam={54} cor="#8E3B14">Dries faster</Etiqueta><Etiqueta x={800} y={1690} k={d * mo(t, w('wet') - 0.1)} tam={54} cor="#3A4BA0">Stays wet</Etiqueta></Cam>
  );
};
/* 8. a mesma planta caída, duas causas */
const Duvida: Cena = ({ b, t, w }) => {
  const a = mo(t, w('thirsty') - 0.25), c = mo(t, w('drowning') - 0.25);
  return (
    <Cam de={[540, 1120, 1.35]} a={[540, 1060, 1]} k={pr(t, w('thirsty') - 0.6, 1)} t={t}><Lugar lugar="quarto" t={t} /><rect x={-400} y={-400} width={1880} height={2720} fill="#3B1547" opacity={0.28} /><circle cx={540} cy={1180} r={560} fill="url(#luz)" opacity={0.6} />
      <g transform="translate(540 1620)"><NoVaso id="du" t={t} s={1.4} murcha={lerp(0.2, 0.95, pr(t, w('limp') - 0.3, 0.9))} amarela={0.35} /></g>
      <g transform={`translate(262 760) scale(${a})`}><circle r={168} fill="#fff" /><circle r={150} fill="#F2A65A" /><path d="M-118 60 Q0 26 118 60 Q80 142 0 148 Q-80 142 -118 60 Z" fill="#C08F5E" /><path d="M-70 62 l24 30 l-16 34 M20 50 l-10 40 l30 30 M78 62 l-16 34" stroke="#6E4426" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cy={-50} r={50} fill="url(#orbe)" stroke="#E07A12" strokeWidth={5} /></g>
      <g transform={`translate(818 760) scale(${c})`}><circle r={168} fill="#fff" /><circle r={150} fill="#2F7FA8" /><path d={`M-148 ${10 + Math.sin(t * 3) * 6} Q-70 -20 0 8 T148 ${10 + Math.sin(t * 3) * 6} A150 150 0 0 1 -148 10 Z`} fill="#7FD3E6" /><Gota x={-50} y={-50} s={1.8} /><Gota x={40} y={-70} s={2.2} /></g>
      <Etiqueta x={262} y={970} k={a} tam={56} cor="#8E3B14">Thirsty?</Etiqueta><Etiqueta x={818} y={970} k={c} tam={56} cor="#1F4E78">Drowning?</Etiqueta></Cam>
  );
};
/* 9. sai do vaso: o torrão molhado com raízes castanhas à lupa */
const Fora: Cena = ({ b, t, w }) => {
  const s = pr(t, w('slide') - 0.1, 0.9), l = mo(t, w('check') - 0.3, 0.5);
  return (
    <Cam de={[540, 1300, 1.3]} a={[540, 1060, 1]} k={pr(t, w('slide') - 0.3, 1.3)} t={t}><Lugar lugar="varanda" t={t} />
      <g transform={`translate(${lerp(430, 400, s)} ${lerp(1620, 1330, s)}) rotate(${s * -5})`} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -250) scale(1.08)"><Peperomia id="fo" t={t} murcha={0.62} amarela={0.55} /></g>
        <path d="M-150 -262 H150 L112 20 Q0 48 -112 20 Z" fill="#3B2018" stroke="#1B0C07" strokeWidth={6} />{Array.from({ length: 22 }, (_, i) => <ellipse key={i} cx={((i * 61) % 230) - 115} cy={-240 + ((i * 43) % 240)} rx={10} ry={6} fill="#6E4432" />)}{[-110, -66, -20, 30, 74, 114].map((x, i) => { const d = `M${x} -230 q${i % 2 ? 26 : -26} 90 ${-x * 0.2} 170 t${i % 2 ? -16 : 16} 110`; return <g key={x}><path d={d} fill="none" stroke="#1B0C07" strokeWidth={17} /><path d={d} fill="none" stroke={i % 3 ? '#8A5C3A' : '#F3DDB4'} strokeWidth={9} /></g>; })}</g>
      <g transform={`translate(430 ${1640 + s * 20})`}><Vaso w={330} h={250} cor={VASOS.rosa} id="fov" /></g>
      <g transform={`translate(780 1180) scale(${l})`}><path d="M150 170 L250 290" stroke="#5E3418" strokeWidth={56} strokeLinecap="round" /><path d="M150 170 L250 290" stroke="#F2C14E" strokeWidth={36} strokeLinecap="round" /><defs><clipPath id="lp"><circle r={216} /></clipPath></defs><g clipPath="url(#lp)"><rect x={-230} y={-230} width={460} height={460} fill="#4A2A1E" />{[[-120, 0], [10, 1], [120, 0]].map(([x, v], i) => <g key={i} strokeLinecap="round"><path d={`M${x} -240 q40 120 0 230 t10 250`} fill="none" stroke="#1B0C07" strokeWidth={64} /><path d={`M${x} -240 q40 120 0 230 t10 250`} fill="none" stroke={v ? '#FFF0CB' : '#6B4226'} strokeWidth={48} /><path d={`M${x - 10} -240 q40 120 0 230 t10 250`} fill="none" stroke={v ? '#fff' : '#94643E'} strokeWidth={9} />{!v && [-90, 30, 130].map((y) => <circle key={y} cx={x + 12} cy={y} r={17} fill="#6E7F2E" stroke="#1B0C07" strokeWidth={4} />)}</g>)}</g><circle r={216} fill="none" stroke="#5E3418" strokeWidth={34} /><circle r={216} fill="none" stroke="#F2C14E" strokeWidth={21} /><path d="M-160 -60 A172 172 0 0 1 -46 -166" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.8} /></g>
      <Etiqueta x={780} y={920} k={mo(t, w('roots') - 0.15)} tam={54} cor="#8E3B14">Brown, soft?</Etiqueta></Cam>
  );
};
const cenas: (Cena | null)[] = [Hook, Propria, Deposito, Raizes, Polegada, Dois, Escorre, Luzes, Duvida, Fora, null, null];
export default cenas;
