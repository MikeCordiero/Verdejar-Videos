// «Stare at my leaves, and your brain unwinds!»: o feto conta, na 1.ª pessoa.
import React from 'react';
import { Etiqueta, Gata, Jarro, Po, Raios, Selo, Tampo, cl, lerp, mo, pr, rng } from '../arte';
import { Cara, Pessoa, Vaso, boca } from '../plantas';
import { Cam, DAMASCO, Fundo, Guardar, Medalhao, Mesa, Painel, Seguir, type Cena } from '../palco';

const V = [['#B7DE82', '#57A357', '#1F5B3F'], ['#8CC777', '#3B8250', '#174A3A'], ['#CFEA96', '#74B85C', '#2A6B41']];
const F = (n: number) => n.toFixed(1);

/* ---------- o feto de casa: frondes arqueadas com folíolos dos dois lados (raiz em 0,0; ~470 de alto) ---------- */
// um ponto da fronde: u 0..1, da base à ponta
const pontoFronde = (bx: number, H: number, cai: number) => (u: number): [number, number] => { const a = 1 - u; return [2 * a * u * bx * 0.3 + u * u * bx, -(2 * a * u * H * 1.15 + u * u * (H - cai))]; };
const Fronde: React.FC<{ bx: number; H: number; cai: number; L?: number; n?: number; c: string[]; cresce?: number }> = ({ bx, H, cai, L = 62, n = 24, c, cresce = 1 }) => {
  const pt = pontoFronde(bx, H, cai); let esq = '', dir = '', rq = '';
  for (let k = 0; k <= 20; k++) { const [x, y] = pt((k / 20) * cresce); rq += `${k ? 'L' : 'M'}${F(x)} ${F(y)} `; }
  for (let k = 0; k < n; k++) {
    const q = (k + 0.5) / n, u = 0.1 + 0.9 * q; if (u > cresce) break;
    const [x, y] = pt(u), [x2, y2] = pt(u + 0.01), m = Math.hypot(x2 - x, y2 - y) || 1, tx = (x2 - x) / m, ty = (y2 - y) / m;
    const l = L * Math.min(1, 0.45 + q * 3) * Math.pow(1 - q * 0.93, 0.6) * cl((cresce - u) * 6 + 0.25), e = l * 0.2;
    for (const s of [-1, 1]) {
      const nx = -ty * s, ny = tx * s, px = x + (nx * 0.93 + tx * 0.36) * l, py = y + (ny * 0.93 + ty * 0.36) * l, mx = (x + px) / 2, my = (y + py) / 2;
      const d = `M${F(x)} ${F(y)} Q${F(mx + tx * e * 1.5)} ${F(my + ty * e * 1.5)} ${F(px)} ${F(py)} Q${F(mx - tx * e * 1.5)} ${F(my - ty * e * 1.5)} ${F(x)} ${F(y)} Z `;
      if (s < 0) esq += d; else dir += d;
    }
  }
  return <g strokeLinejoin="round" strokeLinecap="round"><path d={esq} fill={c[1]} stroke={c[2]} strokeWidth={2.6} /><path d={dir} fill={c[0]} stroke={c[2]} strokeWidth={2.6} /><path d={rq} fill="none" stroke={c[2]} strokeWidth={8} /><path d={rq} fill="none" stroke="#DCEFA6" strokeWidth={3.6} /></g>;
};
const LEQUE: [number, number, number][] = [[-345, 300, 210], [345, 300, 210], [-300, 400, 190], [300, 400, 190], [-235, 470, 150], [235, 470, 150], [-340, 200, 210], [340, 200, 210], [-165, 520, 100], [170, 525, 105], [-95, 560, 60], [100, 555, 60], [-35, 590, 30], [40, 575, 30], [-250, 300, 170], [255, 300, 170], [-130, 400, 90], [135, 400, 90], [0, 430, 30]];
const Feto: React.FC<{ t: number; s?: number; cresce?: number }> = ({ t, s = 1, cresce = 1 }) => (
  <g transform={`scale(${s})`}>{LEQUE.map(([bx, H, cai], i) => <Fronde key={i} bx={bx + Math.sin(t * 1.1 + i * 1.3) * 9} H={H} cai={cai + Math.sin(t * 1.4 + i) * 7} c={V[i % 3]} n={i < 14 ? 24 : 19} L={i < 14 ? 60 : 50} cresce={cl(cresce * 1.3 - (i % 5) * 0.07)} />)}</g>
);
const BARRO: [string, string, string] = ['#8A3B5E', '#F08FA6', '#B6496F'];
/* o feto com cara no vaso: base em 0,0 */
const Eu: React.FC<{ t: number; abre?: number; s?: number; id: string; olha?: [number, number]; humor?: 'feliz' | 'preocupada' | 'pisca'; cor?: [string, string, string]; cresce?: number }> = ({ t, abre = 0, s = 1, id, olha, humor, cor = BARRO, cresce }) => (
  <g transform={`scale(${s})`}><g transform="translate(0 -268)"><Feto t={t} cresce={cresce} /></g><Vaso liso id={id} w={390} h={290} cor={cor} /><g transform="translate(0 -132)"><Cara t={t} abre={abre} olha={olha} humor={humor} s={0.86} /></g></g>
);

/* ---------- a folha rendada, a que se repete: pé em 0,0, ponta em 0,-1000 ---------- */
const env = (u: number) => 0.31 * Math.pow(1 - u, 0.8) * Math.min(1, 0.72 + u * 1.6);
const renda = (nivel: number, n: number) => {
  let d = '', r = '';
  const vai = (x: number, y: number, a: number, L: number, v: number) => {
    const sx = Math.sin(a), sy = -Math.cos(a), fx = x + sx * L, fy = y + sy * L;
    if (v === 0) { const e = L * 0.2, mx = x + sx * L * 0.5, my = y + sy * L * 0.5; d += `M${F(x)} ${F(y)} Q${F(mx - sy * e)} ${F(my + sx * e)} ${F(fx)} ${F(fy)} Q${F(mx + sy * e)} ${F(my - sx * e)} ${F(x)} ${F(y)} Z `; return; }
    r += `M${F(x)} ${F(y)} L${F(fx)} ${F(fy)} `;
    const m = n;
    for (let i = 0; i < m; i++) { const u = 0.1 + 0.9 * (i / m); for (const s of [-1, 1]) vai(x + sx * L * u, y + sy * L * u, a + s * (1.08 - u * 0.25), L * env(u), v - 1); }
  };
  vai(0, 0, 0, 1000, nivel); return { d, r };
};
const R2 = renda(2, 10), R1 = renda(1, 11);
const Renda: React.FC<{ c?: string[]; simples?: boolean; grosso?: number }> = ({ c = V[2], simples, grosso = 1 }) => { const x = simples ? R1 : R2; return <g strokeLinecap="round" strokeLinejoin="round"><path d={x.r} fill="none" stroke={c[2]} strokeWidth={9 * grosso} /><path d={x.d} fill={c[1]} stroke={c[2]} strokeWidth={2.4 * grosso} /><path d={x.r} fill="none" stroke={c[0]} strokeWidth={4 * grosso} /></g>; };

/* 0. o hook: da renda das folhas para o feto inteiro, com ondas calmas a abrir */
const Hook: Cena = ({ b, t, w }) => (
  <Cam de={[430, 900, 2.5]} a={[540, 1060, 1.0]} k={pr(t, 0.25, 2)} t={t}>
    <Mesa modo="neve" t={t} cor={DAMASCO} parede="#8E4A78" /><circle cx={540} cy={1000} r={600} fill="url(#halo)" opacity={0.75} />
    {[0, 1, 2, 3].map((i) => { const q = ((t * 0.28 + i / 4) % 1); return <circle key={i} cx={540} cy={1010} r={180 + q * 560} fill="none" stroke="#FFF3D0" strokeWidth={16 * (1 - q) + 3} opacity={Math.sin(q * Math.PI) * 0.7 * cl((t - w('leaves')) * 3)} />; })}
    <g transform="translate(540 1590)"><Eu t={t} abre={boca(b, t)} s={1.28} id="h0" /></g>
    <Po t={t} />
  </Cam>
);

/* 1. uma folhinha só, e depois outra, e outra, até ser uma fronde */
const Forma: Cena = ({ b, t, w }) => {
  const u = w('one') - 0.2, r = w('repeated') - 0.35, k = mo(t, u, 0.6), g = pr(t, r, 0.7), n = 15;
  return (
    <Cam de={[540, 1250, 1.25]} a={[540, 1010, 1.0]} k={pr(t, u - 0.5, 1.7)} t={t}>
      <Fundo id="ff1" c={['#FFE0A6', '#F3A76C', '#B4506A']} /><Tampo y={1560} />
      <circle cx={540} cy={800} r={430} fill="url(#luz)" />
      <g transform="translate(540 1700)"><Eu t={t} abre={boca(b, t)} s={0.74} id="f1" olha={[0, -0.9]} /></g>
      <g transform="translate(100 830)" strokeLinejoin="round" strokeLinecap="round">
        <path opacity={g > 0 ? 1 : 0} d={`M0 0 H${880 * g}`} stroke="#174A3A" strokeWidth={15} /><path opacity={g > 0 ? 1 : 0} d={`M0 0 H${880 * g}`} stroke="#CFEA96" strokeWidth={7} />
        {g > 0 && Array.from({ length: n }, (_, i) => [-1, 1].map((s) => { const q = i / n, e = mo(t, r + 0.15 + i * 0.1, 0.35) * Math.pow(1 - q * 0.9, 0.65) * Math.min(1, 0.7 + q * 2); return e > 0 && <g key={`${i}${s}`} transform={`translate(${30 + q * 850} 0) rotate(${s > 0 ? 160 : 20}) scale(${s * e} ${e}) rotate(${Math.sin(t * 2 + i) * 2})`}><path d="M0 0 C-34 -50 -30 -120 0 -190 C30 -120 34 -50 0 0 Z" fill={V[i % 2 ? 0 : 2][1]} stroke="#174A3A" strokeWidth={4} /><path d="M0 -6 V-164" stroke="#E2F3B4" strokeWidth={4} /></g>; }))}
      </g>
      <g transform={`translate(540 860) scale(${k * (1 - g)})`}><path d="M0 110 C-90 30 -80 -130 0 -260 C80 -130 90 30 0 110 Z" fill="#57A357" stroke="#174A3A" strokeWidth={8} strokeLinejoin="round" /><path d="M0 96 C90 20 76 -130 0 -250 Z" fill="#174A3A" opacity={0.28} /><path d="M0 100 V-226 M0 30 L-40 -20 M0 30 L40 -20 M0 -50 L-38 -100 M0 -50 L38 -100 M0 -128 L-24 -160 M0 -128 L24 -160" stroke="#E2F3B4" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
    </Cam>
  );
};

/* 2. mergulhar na folha: cada folhinha é uma cópia da fronde inteira (um zoom em espiral sem fim) */
const PI = 2, UI = 0.1 + 0.9 * (PI / 10), ANG = 1.08 - UI * 0.25, ESC = env(UI); // a folhinha onde se entra (à direita)
const Zoom: Cena = ({ t, w }) => {
  const a0 = w('closer') - 0.1, fim = w('frond') + 0.1, q = 2 * cl((t - a0) / (fim - a0)) ** 1.15;
  const quadro = (j: number) => { // a cópia j, vista com a câmara já q níveis lá dentro
    const d = j - q, e = Math.pow(ESC, d); // ponto fixo da semelhança z -> p + ESC·e^(i·ANG)·z
    const c = ESC * Math.cos(ANG), s = ESC * Math.sin(ANG), py = -1000 * UI, D = (1 - c) ** 2 + s * s, fx = (-s * py) / D, fy = ((1 - c) * py) / D;
    return `translate(${fx} ${fy}) rotate(${(ANG * d * 180) / Math.PI}) scale(${e}) translate(${-fx} ${-fy})`;
  };
  return (
    <Cam de={[540, 1040, 0.96]} a={[540, 1010, 1.06]} k={pr(t, a0, 4)} t={t}>
      <Fundo id="ff2" c={['#F6B0A0', '#A84B7E', '#3A1450']} /><circle cx={540} cy={1010} r={620} fill="url(#luz)" opacity={0.5} />
      <g transform="translate(540 1560) scale(1.02)">
        {[0, 1, 2, 3].map((j) => { const op = j === 0 ? 1 : cl((q - j + 1.25) * 2.2); return op > 0 && <g key={j} transform={quadro(j)} opacity={op * cl((j + 1.75 - q) * 2.4)}><Renda c={j % 2 ? ['#FFF0B0', '#F4BE3C', '#8F4C10'] : V[2]} /></g>; })}
      </g>
      <Etiqueta x={540} y={1625} k={mo(t, w('copy') - 0.1)} tam={56} cor="#1F6B45">Same shape</Etiqueta><Po t={t} />
    </Cam>
  );
};

/* uma árvore nua que se divide sempre da mesma maneira: base em 0,0 */
const ramos = (() => { const r = rng(9), out: [number, number, number, number, number][] = []; const vai = (x: number, y: number, a: number, L: number, n: number) => { const fx = x + Math.sin(a) * L, fy = y - Math.cos(a) * L; out.push([x, y, fx, fy, n]); if (n < 7) { vai(fx, fy, a - 0.36 - r() * 0.16, L * (0.74 + r() * 0.07), n + 1); vai(fx, fy, a + 0.34 + r() * 0.2, L * (0.72 + r() * 0.08), n + 1); } }; vai(0, 0, 0.02, 250, 0); return out; })();
const Nua: React.FC<{ k: number; cor?: string; neve?: boolean }> = ({ k, cor = '#3A2136', neve }) => <g strokeLinecap="round">{Array.from({ length: 8 }, (_, n) => { const q = cl(k * 8 - n); return q > 0 && <g key={n}><path d={ramos.filter((x) => x[4] === n).map(([x, y, a, b]) => `M${F(x)} ${F(y)} L${F(lerp(x, a, q))} ${F(lerp(y, b, q))}`).join(' ')} stroke={cor} strokeWidth={44 * Math.pow(0.68, n)} fill="none" />{neve && n > 0 && <path d={ramos.filter((x) => x[4] === n && Math.abs(x[2] - x[0]) > 12).map(([x, y, a, b]) => `M${F(lerp(x, a, 0.2))} ${F(lerp(y, b, 0.2) - 14 * Math.pow(0.68, n))} L${F(lerp(x, a, 0.85))} ${F(lerp(y, b, 0.85) - 14 * Math.pow(0.68, n))}`).join(' ')} stroke="#fff" strokeWidth={13 * Math.pow(0.74, n)} opacity={0.9 * q} />}</g>; })}</g>;
const Floco: React.FC<{ s?: number; t: number }> = ({ s = 1, t }) => <g transform={`scale(${s}) rotate(${t * 9})`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none">{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0 V-84 M0 -32 L-20 -50 M0 -32 L20 -50 M0 -56 L-16 -72 M0 -56 L16 -72" />)}</g>;
const Nuvem: React.FC = () => <g stroke="#5E8DB0" strokeWidth={5}>{[[-52, 12, 32], [54, 14, 30], [-22, -18, 38], [26, -14, 36], [0, 18, 38]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" />)}<path d="M-62 14 Q0 -24 62 16 L50 42 H-50 Z" fill="#fff" stroke="none" />{[[-26, -22, 16], [24, -18, 15], [-44, 10, 13], [44, 12, 12]].map(([x, y, r], i) => <path key={i} d={`M${x - r} ${y} a${r} ${r} 0 0 1 ${r * 2} 0`} fill="none" strokeLinecap="round" opacity={0.6} />)}</g>;

/* 3. a natureza está cheia deles */
const Natureza: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1380, 1.45]} a={[540, 1030, 1.0]} k={pr(t, w('nature') - 0.4, 1.5)} t={t}>
    <Fundo id="ff3" c={['#CDEFF2', '#6DB6CF', '#24507F']} />
    <path d="M-300 1420 Q100 1250 480 1380 T1400 1330 V2400 H-300 Z" fill="#7CBB7B" stroke="#2F6B4B" strokeWidth={6} /><path d="M-300 1560 Q300 1420 760 1540 T1500 1500 V2400 H-300 Z" fill="#4B9468" />
    <ellipse cx={540} cy={1650} rx={300} ry={34} fill="url(#sombra)" />
    <g transform="translate(540 1650)"><Eu t={t} abre={boca(b, t)} s={0.82} id="f3" olha={[0, -0.6]} /></g>
    <Medalhao x={205} y={810} t={t} em={w('trees')} rotulo="Trees" cor="#F6C98B" s={1.16}><g transform="translate(0 84) scale(.15)"><Nua k={1} /></g></Medalhao>
    <Medalhao x={540} y={660} t={t} em={w('clouds')} rotulo="Clouds" cor="#8CC8E8" s={1.16}><Nuvem /></Medalhao>
    <Medalhao x={875} y={810} t={t} em={w('snowflakes')} rotulo="Snowflakes" cor="#4D62A8" s={1.16}><Floco t={t} /></Medalhao>
  </Cam>
);

/* 4. o olhar encontra o padrão, e o cérebro lê-o sem esforço */
const Cerebro: React.FC<{ k: number; t: number }> = ({ k, t }) => <g transform={`scale(${1 + 0.03 * Math.sin(t * 3)})`} strokeLinecap="round" strokeLinejoin="round"><circle r={230} fill="url(#halo)" opacity={k} /><path d="M0 -96 C-40 -128 -96 -112 -104 -70 C-146 -56 -150 0 -120 22 C-126 66 -78 92 -46 76 C-30 98 -8 94 0 80 C8 94 30 98 46 76 C78 92 126 66 120 22 C150 0 146 -56 104 -70 C96 -112 40 -128 0 -96 Z" fill="#FFB3BD" stroke="#8C2F55" strokeWidth={8} /><path d="M0 -92 V78 M-96 -66 Q-60 -72 -50 -40 M-116 18 Q-80 20 -66 -8 M-50 72 Q-50 40 -24 34 M-30 -84 Q-16 -60 -30 -38 M96 -66 Q60 -72 50 -40 M116 18 Q80 20 66 -8 M50 72 Q50 40 24 34 M30 -84 Q16 -60 30 -38" fill="none" stroke="#8C2F55" strokeWidth={7} /></g>;
const Le: Cena = ({ b, t, w }) => {
  const c = w('brain') - 0.2;
  return (
    <Cam de={[700, 1180, 1.3]} a={[540, 1020, 1.0]} k={pr(t, w('patterns') - 0.3, 2)} t={t}>
      <Fundo id="ff4" c={['#FFD79A', '#E98360', '#7A2C5E']} /><Tampo y={1560} />
      <g transform="translate(300 1180) scale(.84)"><Pessoa t={t} olhos="abertos" camisola={['#3F9A98', '#134B4C']} /></g>
      <g transform="translate(800 1690)"><Eu t={t} abre={boca(b, t)} s={0.86} id="f4" olha={[-0.9, -0.5]} /></g>
      {Array.from({ length: 7 }, (_, i) => { const q = ((t * 0.34 + i / 7) % 1), x = lerp(800, 360, q), y = 1230 - Math.sin(q * Math.PI) * 190 - q * 90; return <g key={i} transform={`translate(${x} ${y}) rotate(${-70 - q * 40}) scale(${0.13 * Math.sin(q * Math.PI)})`} opacity={cl((t - b.t0) * 2)}><Renda simples grosso={3.4} /></g>; })}
      <g transform={`translate(300 745) scale(${mo(t, c, 0.5) * 1.02})`}><Cerebro k={1} t={t} /></g>
      <Selo x={500} y={665} k={mo(t, w('little') - 0.1) * 0.95} tipo="sim" />
    </Cam>
  );
};

/* 5. calma, mas acordada: a linha agitada vira uma onda larga */
const Calma: Cena = ({ b, t, w }) => {
  const c = w('calm') - 0.5, k = pr(t, c, 1.1), ac = mo(t, w('awake') - 0.15);
  const linha = (y: number, f: number) => Array.from({ length: 80 }, (_, i) => { const x = -40 + i * 15, ag = (Math.sin(i * 2.3 + t * 17 + f) + Math.sin(i * 4.1 + t * 23)) * 44, cm = Math.sin(i * 0.17 - t * 1.6 + f) * 50; return `${i ? 'L' : 'M'}${x} ${F(y + lerp(ag, cm, k))}`; }).join(' ');
  return (
    <Cam de={[540, 960, 1.16]} a={[540, 1020, 1.0]} k={pr(t, b.t0, 3.5)} t={t}>
      <Fundo id="ff5" c={['#E88F9A', '#9A3F6C', '#3C1244']} /><g opacity={k}><Fundo id="ff5b" c={['#BFE8DC', '#4FA7A8', '#1B4A6B']} /></g>
      <circle cx={540} cy={1130} r={560} fill="url(#luz)" opacity={0.5 * k} />
      {[0, 1].map((i) => <path key={i} d={linha(655 + i * 62, i * 1.4)} fill="none" stroke={i ? '#FFF3D0' : '#FFC94D'} strokeWidth={13 - i * 4} strokeLinecap="round" strokeLinejoin="round" opacity={0.95 - i * 0.35} />)}
      {[[-60, 1750, 32], [1140, 1750, -32]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a * (1.3 - 0.45 * k) + Math.sin(t) * 2}) scale(.74)`}><Renda c={V[1]} /></g>)}
      <g transform="translate(540 1160) scale(.98)"><Pessoa t={t} olhos={ac > 0 || k < 0.4 ? 'abertos' : 'fechados'} camisola={['#F2B33D', '#8F4C10']} /></g>
      <Etiqueta x={540} y={1640} k={ac} tam={54} cor="#1F6B45">Calm, still awake</Etiqueta>
    </Cam>
  );
};

/* 6. mais não é melhor: o emaranhado contra a fronde simples */
const nó = (() => { const r = rng(17); return Array.from({ length: 150 }, () => [r() * 440 - 220, r() * 760 - 380, r() * 360, 0.35 + r() * 0.5, Math.floor(r() * 5)]); })();
const Compara: Cena = ({ b, t, w }) => {
  const m = w('busy') - 0.5, s = w('simple') - 0.35, e = mo(t, m, 0.6), d = mo(t, s, 0.6), tr = 1 - pr(t, s, 0.5);
  const cartao = (x: number, id: string, cor: string, f: React.ReactNode) => <g transform={`translate(${x} 1040)`}><defs><clipPath id={id}><rect x={-225} y={-400} width={450} height={800} rx={44} /></clipPath></defs><rect x={-225} y={-380} width={450} height={810} rx={44} fill="#1B0A1E" opacity={0.35} /><g clipPath={`url(#${id})`}><rect x={-225} y={-400} width={450} height={800} fill={cor} />{f}</g><rect x={-225} y={-400} width={450} height={800} rx={44} fill="none" stroke="#FFF3D6" strokeWidth={10} /></g>;
  return (
    <Cam de={[300, 1010, 1.3]} a={[540, 1030, 1.0]} k={pr(t, s - 0.2, 1.1)} t={t}>
      <Fundo id="ff6" c={['#8C6AC0', '#54378E', '#21124A']} />
      <g transform={`translate(${Math.sin(t * 31) * 5 * tr * cl(e)} 0)`} opacity={cl(e)}>{cartao(285, 'cx1', '#F4C04A', nó.map(([x, y, a, z, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + Math.sin(t * 5 + i) * 16 * tr}) scale(${z})`}><path d="M0 60 L-50 -10 L-16 -6 L-36 -70 L0 -34 L36 -70 L16 -6 L50 -10 Z" fill={['#E2578F', '#2A8C93', '#3B1547', '#FFF3D6', '#D9472F'][c]} stroke="#2A0A22" strokeWidth={6} strokeLinejoin="round" /></g>))}</g>
      {d > 0 && <g transform={`translate(${(1 - d) * 700} 0)`}>{cartao(795, 'cx2', '#F9D9C0', <g><circle r={330} fill="url(#luz)" /><g transform={`translate(0 290) rotate(${Math.sin(t * 1.2) * 3}) scale(.64)`}><Renda simples grosso={1.5} c={V[1]} /></g></g>)}</g>}
      <Selo x={285} y={1400} k={mo(t, w('fewer') - 0.1) * 1.15} tipo="nao" /><Selo x={795} y={1400} k={mo(t, w('easy') - 0.1) * 1.15} tipo="sim" />
      <Etiqueta x={285} y={1570} k={mo(t, m + 0.4)} tam={46}>Too busy</Etiqueta><Etiqueta x={795} y={1570} k={mo(t, s + 0.4)} tam={46} cor="#1F6B45">Easy on you</Etiqueta>
    </Cam>
  );
};

/* 7. à secretária: o olhar sai do ecrã e pousa no feto */
const Secretaria: Cena = ({ b, t, w }) => {
  const u = w('up') - 0.25, g = pr(t, u, 0.9), e = mo(t, w('me') - 0.4, 0.6);
  return (
    <Cam de={[360, 1180, 1.3]} a={[540, 1040, 1.0]} k={pr(t, w('eyes') - 0.3, 1.7)} t={t}>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#2E7F86" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300 + i * 190} y={-400} width={95} height={2000} fill="#37909A" opacity={0.6} />)}
      <circle cx={760} cy={900} r={560} fill="url(#luz)" opacity={0.55} />
      <g transform="translate(250 720)"><rect x={-170} y={-130} width={340} height={260} rx={12} fill="#F6C98B" stroke="#8F4C10" strokeWidth={14} /><path d="M-160 120 L-60 -20 L10 60 L70 -10 L160 120 Z" fill="#E2578F" /><circle cx={90} cy={-70} r={30} fill="#FFF3D6" /></g>
      <Tampo y={1440} />
      <g strokeLinejoin="round"><ellipse cx={290} cy={1546} rx={250} ry={30} fill="url(#sombra)" /><path d="M250 1380 H330 L350 1530 H230 Z" fill="#8FA0AC" stroke="#2A3A44" strokeWidth={6} /><rect x={20} y={960} width={540} height={430} rx={26} fill="#26313F" stroke="#121A24" strokeWidth={7} /><rect x={48} y={988} width={484} height={350} rx={12} fill="#CFE6F5" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={76} y={1020 + i * 50} width={[300, 410, 240, 380, 330, 180][i] * cl(0.5 + ((t * 0.5 + i * 0.3) % 1))} height={22} rx={11} fill={i % 3 ? '#8FB0CB' : '#E2578F'} />)}
        <rect x={60} y={1580} width={460} height={76} rx={16} fill="#F3EADB" stroke="#8D7358" strokeWidth={5} />{Array.from({ length: 22 }, (_, i) => <rect key={i} x={78 + (i % 11) * 39} y={1592 + Math.floor(i / 11) * 28} width={31} height={21} rx={5} fill="#C9B79C" />)}</g>
      <g transform={`translate(800 ${1650 - 700 * (1 - e)})`}><Eu t={t} abre={boca(b, t)} s={0.98} id="f7" olha={[-0.9, 0]} cor={['#A8560F', '#FFD36B', '#D98A1F']} /></g>
      {/* o olhar: dois olhos que sobem do ecrã ao feto */}
      {t > w('eyes') - 0.2 && <g><path d="M300 1160 Q440 690 745 900" fill="none" stroke="#FFF3D0" strokeWidth={12} strokeLinecap="round" strokeDasharray="4 30" opacity={0.9} pathLength={undefined} /><g transform={`translate(${(1 - g) ** 2 * 300 + 2 * (1 - g) * g * 440 + g * g * 745} ${(1 - g) ** 2 * 1160 + 2 * (1 - g) * g * 690 + g * g * 900}) scale(${mo(t, w('eyes') - 0.2)})`}><circle r={120} fill="url(#halo)" />{[-44, 44].map((x) => <g key={x} transform={`translate(${x} 0)`}><ellipse rx={38} ry={44} fill="#FFFDF6" stroke="#2A0A22" strokeWidth={7} /><circle cx={lerp(0, 8, g)} cy={lerp(8, 0, g)} r={20} fill="#2A0A22" /><circle cx={-4} cy={-6} r={7} fill="#fff" /></g>)}</g></g>}
    </Cam>
  );
};

/* 8. à noite: o telemóvel fica para baixo, e um ponto de luz percorre uma fronde */
const Noite: Cena = ({ b, t, w }) => {
  const f = w('phone') - 0.2, tr = w('trace') - 0.2, k = pr(t, f, 0.7), q = cl((t - tr) / Math.max(1.5, b.t1 - tr)), P = pontoFronde(-390, 560, 190), [px, py] = P(0.06 + q * 0.94), ox = 690, oy = 1320;
  return (
    <Cam de={[640, 900, 1.06]} a={[500, 980, 1.16]} k={pr(t, tr, 2.4)} t={t}>
      <rect x={-400} y={-400} width={1880} height={2720} fill="#3B2A6B" />{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i % 8) * 190 - 160 + (Math.floor(i / 8) % 2) * 95} cy={Math.floor(i / 8) * 260 - 60} r={9} fill="#5A459A" />)}
      <g><rect x={90} y={500} width={430} height={560} rx={215} fill="#16204F" stroke="#F0DFC4" strokeWidth={22} /><circle cx={400} cy={650} r={52} fill="#FFF3C4" /><circle cx={378} cy={640} r={46} fill="#16204F" />{[[170, 720], [240, 620], [300, 760], [440, 800], [200, 850]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5 + Math.sin(t * 3 + i) * 2} fill="#fff" />)}
        <path d="M100 960 Q300 930 510 965" stroke="#6E4A3A" strokeWidth={22} strokeLinecap="round" fill="none" />
        <g transform={`translate(290 946) rotate(${Math.sin(t * 2) * 3})`} strokeLinejoin="round" stroke="#2A160E" strokeWidth={5}><path d="M-58 0 C-76 -80 -60 -130 -52 -150 L-28 -130 Q0 -140 28 -130 L52 -150 C60 -130 76 -80 58 0 Z" fill="#A9734A" /><path d="M-32 -4 C-44 -50 -24 -76 0 -76 C24 -76 44 -50 32 -4 Z" fill="#F0D3A4" />{[-23, 23].map((x) => <g key={x}><circle cx={x} cy={-98} r={22} fill="#FFF3C4" /><circle cx={x} cy={-98} r={(t * 0.4) % 1 > 0.94 ? 2 : 11} fill="#1B0A16" stroke="none" /></g>)}<path d="M-8 -86 L8 -86 L0 -70 Z" fill="#F29A2E" /></g></g>
      <circle cx={690} cy={1000} r={640} fill="url(#halo)" opacity={0.35} />
      <path d="M-300 1690 H1400 V2400 H-300 Z" fill="#C7577E" /><path d="M-300 1690 Q200 1640 540 1690 T1400 1680 V1760 H-300 Z" fill="#F3A9BE" />
      <rect x={380} y={1600} width={640} height={800} rx={20} fill="url(#madeiraE)" stroke="#2A140E" strokeWidth={6} /><rect x={350} y={1580} width={700} height={44} rx={18} fill="#B06E44" stroke="#2A140E" strokeWidth={6} />
      <g transform="translate(690 1584)"><Eu t={t} abre={boca(b, t)} s={1} id="f8" olha={[-0.6, -0.5]} cor={['#1C565F', '#77C6C2', '#2E7F86']} /></g>
      <g transform={`translate(${ox} ${oy})`}><Fronde bx={-390} H={560} cai={190} c={['#DDF0A4', '#8FCB6B', '#1F5B3F']} L={78} n={25} />
        {t > tr && <g><path d={Array.from({ length: 30 }, (_, i) => { const [x, y] = P(0.06 + (i / 29) * q * 0.94); return `${i ? 'L' : 'M'}${F(x)} ${F(y)}`; }).join(' ')} fill="none" stroke="#FFC94D" strokeWidth={15} strokeLinecap="round" /><circle cx={px} cy={py} r={100} fill="url(#halo)" /><circle cx={px} cy={py} r={25} fill="#FFF6D8" stroke="#E89A1C" strokeWidth={7} /></g>}</g>
      <g transform={`translate(${lerp(300, 205, k)} ${lerp(1340, 1660, k)}) rotate(${lerp(-10, 84, k)}) scale(${lerp(1, 0.72, k)})`}><rect x={-95} y={-180} width={190} height={360} rx={30} fill="#1B1530" stroke="#0B0716" strokeWidth={7} /><rect x={-80} y={-160} width={160} height={320} rx={18} fill={k > 0.6 ? '#2C2450' : '#A9DCF6'} />{k < 0.6 && [0, 1, 2].map((i) => <rect key={i} x={-64} y={-140 + ((i * 110 + t * 90) % 250)} width={128} height={44} rx={10} fill={['#E2578F', '#FFC94D', '#2F9A5B'][i]} />)}</g>
    </Cam>
  );
};

/* 9. a árvore nua lá fora, a ramificar sempre da mesma maneira */
const Ramos: Cena = ({ t, w }) => {
  const k = cl((t - w('look') + 0.1) / 2.4);
  return (
    <Cam de={[540, 1250, 1.25]} a={[540, 1010, 1.0]} k={pr(t, w('look') - 0.2, 2.6)} t={t}>
      <Fundo id="ff9" c={['#FFE3B8', '#F2A58E', '#6C6FB0']} cy={0.62} /><circle cx={760} cy={1120} r={100} fill="#FFF3C4" /><circle cx={760} cy={1120} r={330} fill="url(#halo)" opacity={0.7} />
      <path d="M-300 1330 Q100 1230 540 1310 T1400 1270 V2400 H-300 Z" fill="#DCE6F7" stroke="#9FB2D6" strokeWidth={5} /><path d="M-300 1420 Q300 1330 700 1400 T1500 1390 V2400 H-300 Z" fill="#fff" />
      <g transform="translate(540 1430) scale(.98)"><g transform={`rotate(${Math.sin(t * 0.8) * 0.5})`}><Nua k={k} neve /></g></g>
      {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 173) % 1080 + Math.sin(t + i) * 26} cy={(i * 131 + t * (60 + (i % 4) * 22)) % 1700} r={5 + (i % 3) * 3} fill="#fff" opacity={0.85} />)}
      <g stroke="#A78A66" strokeWidth={4}><path d="M-300 -300 H1400 V2300 H-300 Z M60 440 V1560 H1020 V440 Z" fill="#4E7C8C" fillRule="evenodd" stroke="none" /><path d="M20 400 H1060 V1600 H20 Z M64 444 V1556 H1016 V444 Z" fill="url(#caixilho)" fillRule="evenodd" /><rect x={528} y={444} width={24} height={1112} fill="url(#caixilho)" opacity={0.96} /><rect x={-60} y={1580} width={1200} height={74} rx={12} fill="url(#caixilho)" /></g>
      <g transform="translate(250 1590) scale(.92)"><Gata t={t} olha={0.9} /></g>
      <Etiqueta x={740} y={1500} k={mo(t, w('fractals') - 0.15)} tam={54}>Fractal too</Etiqueta>
    </Cam>
  );
};

/* 10. os cuidados: luz clara sem sol direto, água quando a terra de cima seca */
const Cuidar: Cena = ({ b, t, w }) => {
  const a = w('water') - 0.25, j = pr(t, a - 0.2, 0.6), ag = t > a + 0.3, s = mo(t, w('direct') - 0.2);
  return (
    <Cam de={[540, 1010, 1.0]} a={[500, 1180, 1.16]} k={pr(t, a - 0.3, 1.2)} t={t}>
      <Mesa modo="sol" t={t} cor={DAMASCO} parede="#C9688A" /><path d="M150 60 H930 V1220 H150 Z" fill="#FFF8EA" opacity={0.45 * cl(s)} />{s > 0 && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${170 + i * 92} 60 q${Math.sin(t + i) * 12} 560 0 1150`} stroke="#fff" strokeWidth={14} fill="none" opacity={0.35 * cl(s)} />)}
      <Raios t={t} k={mo(t, w('bright') - 0.2, 0.8) * (1 - 0.6 * cl(s))} />
      <g transform="translate(430 1620)"><Eu t={t} abre={boca(b, t)} s={1.12} id="f10" humor={ag ? 'pisca' : 'feliz'} /></g>
      {ag && <path d={`M716 1174 C660 1190 610 1230 590 ${lerp(1200, 1306, cl((t - a - 0.3) * 5))}`} stroke="#9BE4F2" strokeWidth={18} fill="none" strokeLinecap="round" />}
      {ag && [0, 1, 2, 3].map((i) => { const q = (t * 1.3 + i / 4) % 1; return <circle key={i} cx={590 + (i - 1.5) * 50 * q} cy={1300 - Math.sin(q * Math.PI) * 46} r={9} fill="#C9F3FB" opacity={1 - q} />; })}
      <g transform={`translate(${lerp(1300, 716, j)} ${lerp(980, 1174, j)}) rotate(${-j * 24})`}><Jarro /></g>
    </Cam>
  );
};

/* 11. o resumo */
const Resumo: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1010, 1.0]} a={[540, 1010, 1.03]} k={pr(t, b.t0, 3.5)} t={t}>
    <Fundo id="ff11" c={['#3F8E8C', '#1F5A6B', '#0E2340']} /><Po t={t} />
    <Painel t={t} i={0} em={w('close')} cor="#D9607F" txt="Keep me|close"><g transform="translate(-10 104)"><Eu t={t} s={0.33} id="p0" humor="feliz" cor={['#A8560F', '#FFD36B', '#D98A1F']} /></g></Painel>
    <Painel t={t} i={1} em={w('often')} cor="#E08A3A" txt="Look up|often"><g transform={`translate(-10 ${-40 - Math.abs(Math.sin(t * 2)) * 16})`}>{[-62, 62].map((x) => <g key={x} transform={`translate(${x} 0)`}><ellipse rx={54} ry={62} fill="#FFFDF6" stroke="#2A0A22" strokeWidth={8} /><circle cy={-22 * Math.abs(Math.sin(t * 2))} r={28} fill="#2A0A22" /><circle cx={-8} cy={-10 - 22 * Math.abs(Math.sin(t * 2))} r={9} fill="#fff" /></g>)}</g></Painel>
    <Painel t={t} i={2} em={w('trace')} cor="#5B3B96" txt="Trace one|frond">{(() => { const q = (t * 0.4) % 1; return <g transform="translate(-180 -20) rotate(82)"><g transform="scale(.36)"><Renda simples grosso={2} /></g><circle cy={-360 * q} r={54} fill="url(#halo)" /><circle cy={-360 * q} r={15} fill="#FFF6D8" stroke="#E89A1C" strokeWidth={5} /></g>; })()}</Painel>
  </Cam>
);

/* 12. o fim */
const Fim: Cena = ({ b, t, w }) => (
  <Cam de={[540, 1120, 1.35]} a={[540, 1010, 1.03]} k={pr(t, w('send') - 0.1, 2.6)} t={t}>
    <Mesa modo="tarde" t={t} cor={['#4C8C8A', '#3F7A7B', '#1F4A52']} parede="#7A3F6B" /><Raios t={t} k={0.6} />
    <g transform="translate(340 1540)"><Eu t={t} abre={boca(b, t)} s={0.96} id="f12" humor={t > w('follow') ? 'pisca' : 'feliz'} /></g>
    <g transform={`translate(${lerp(1300, 850, pr(t, w('friend') - 0.4, 0.9))} 1530)`}><ellipse cy={6} rx={190} ry={28} fill="url(#sombra)" /><Gata t={t} olha={-0.8} /></g>
    <Guardar x={790} y={800} t={t} em={w('send')} tipo="enviar" /><Seguir t={t} em={w('follow')} /><Po t={t} cor="#FFE0A8" />
  </Cam>
);

const cenas: Cena[] = [Hook, Forma, Zoom, Natureza, Le, Calma, Compara, Secretaria, Noite, Ramos, Cuidar, Resumo, Fim];
export default cenas;
