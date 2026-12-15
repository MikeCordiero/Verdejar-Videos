// Terceiro estilo: vídeos educativos («explicativo animado»). Nada de app nem de marca: uma lição
// curta sobre o que as plantas fazem por nós. Ilustração científica de linhas finas, que se
// desenham sozinhas sobre um fundo verde-floresta; o tema aparece em grande no início e sobe para
// o topo; uma cena por fala (planta, molécula, corpo, gráfico, mito, número, antes/depois,
// prato, fim). Fala o narrador ou a própria planta (plano.fala).
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { loadFont } from '@remotion/fonts';
import type { BeatEdu, PlantaEdu, PropsEdu } from './tipos';

loadFont({ family: 'Fraunces', url: staticFile('fontes/fraunces-latin-600-normal.woff2'), weight: '600' });
loadFont({ family: 'Fraunces', url: staticFile('fontes/fraunces-latin-600-italic.woff2'), weight: '600', style: 'italic' });
loadFont({ family: 'Fraunces', url: staticFile('fontes/fraunces-latin-800-normal.woff2'), weight: '800' });
loadFont({ family: 'Inter', url: staticFile('fontes/inter-latin-500-normal.woff2'), weight: '500' });
loadFont({ family: 'Inter', url: staticFile('fontes/inter-latin-700-normal.woff2'), weight: '700' });

const C = { fundo: '#0F2B22', fundo2: '#18402F', linha: '#F2EADB', menta: '#86E3B0', ambar: '#F5B759', coral: '#F07C6B', folha: '#6FBF8A' };
const FLOR: Record<string, string> = { roxo: '#B69CF2', rosa: '#F29CC0', branco: '#F6F1E7', amarelo: '#F5D35B', laranja: '#F5A25B', vermelho: '#EF6B6B', azul: '#8FB8F2' };
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const suave = Easing.bezier(0.45, 0, 0.2, 1);
const prog = (t: number, a: number, d: number) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: suave });
const mola = (t: number, a: number, d = 0.35) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: Easing.bezier(0.2, 1.5, 0.4, 1) });
const chave = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');

/* um traço que se desenha (k de 0 a 1) */
const Traco: React.FC<{ d: string; k: number; w?: number; cor?: string; fill?: string; dash?: boolean; op?: number }> = ({ d, k, w = 6, cor = C.linha, fill = 'none', dash, op = 1 }) =>
  k <= 0 ? null : (
    <path d={d} pathLength={1} strokeDasharray={dash ? '0.012 0.02' : '1 1'} strokeDashoffset={dash ? -k : 1 - k} fill={fill}
      stroke={cor} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={dash ? op * Math.min(1, k * 3) : op} />
  );

/* boca ao ritmo das sílabas (como no cartoon) */
const silabas = (w: string) => Math.max(1, (w.toLowerCase().replace(/[^a-z]/g, '').replace(/e$/, '').match(/[aeiouy]+/g) ?? []).length);
function abertura(b: BeatEdu, t: number) {
  const p = b.palavras; let k = -1;
  p.forEach(([, tw], j) => { if (t >= tw) k = j; });
  if (k < 0) return 0;
  const [w, tw] = p[k]; const fim = Math.min(p[k + 1]?.[1] ?? b.t1, tw + 0.2 + silabas(w) * 0.2);
  if (t > fim) return 0;
  return Math.pow(Math.abs(Math.sin(((t - tw) / Math.max(0.08, fim - tw)) * silabas(w) * Math.PI)), 0.7);
}

/* ---------- a planta, em ilustração de linha ---------- */
// claro: a paleta para fundo claro (a capa): linhas escuras e folhas mais cheias
const CLARO = { linha: '#163F30', caule: '#3E7D55', folha: '#7CC795', borda: '#2B6E47', opac: 0.85 };
const Planta: React.FC<{ p: PlantaEdu; u: number; t: number; cara?: { abre: number } | null; claro?: boolean }> = ({ p, u, t, cara, claro }) => {
  const P = claro ? CLARO : { linha: C.linha, caule: '#9CC9A3', folha: C.folha, borda: C.menta, opac: 0.35 };
  const flor = FLOR[p.cor ?? 'roxo'] ?? FLOR.roxo;
  const vaso = prog(u, 0, 0.6);
  const hastes = [-34, -22, -10, 2, 14, 26, 38];
  const forma = p.forma ?? 'folhas';
  const caule = (i: number, a: number) => {
    const L = 360 + ((i * 53) % 5) * 30, ang = a + Math.sin(t * 1.3 + i) * 1.6;
    const r = (ang * Math.PI) / 180, x = Math.sin(r) * L, y = -Math.cos(r) * L;
    return { L, x, y, d: `M${a * 1.6} -8 Q${x * 0.25 + a} ${y * 0.55} ${x} ${y}` };
  };
  return (
    <g>
      {/* vaso */}
      <Traco d="M-150 0 L150 0 L122 230 Q0 244 -122 230 Z" k={vaso} w={7} cor={P.linha} fill={claro ? '#E9A27A' : 'none'} />
      <Traco d="M-170 -34 L170 -34 L170 6 L-170 6 Z" k={vaso} w={7} cor={P.linha} fill={claro ? '#D98B63' : 'none'} />
      {hastes.map((a, i) => {
        const { x, y, d } = caule(i, a);
        const k = prog(u, 0.25 + i * 0.06, 0.8);
        const pts = (n: number, de: number) => Array.from({ length: n }, (_, j) => { const s = de + ((1 - de) * j) / Math.max(1, n - 1); return { s, x: 2 * (1 - s) * s * (x * 0.25 + a) + s * s * x + (1 - s) * (1 - s) * a * 1.6, y: 2 * (1 - s) * s * y * 0.55 + s * s * y + (1 - s) * (1 - s) * -8 }; });
        return (
          <g key={i}>
            <Traco d={d} k={k} w={5} cor={forma === 'suculenta' ? P.folha : P.caule} />
            {forma === 'espiga' && pts(9, 0.62).map((q, j) => {
              const kk = mola(u, 0.9 + i * 0.06 + j * 0.04, 0.3);
              return kk > 0 && <ellipse key={j} cx={q.x + (j % 2 ? 9 : -9)} cy={q.y} rx={11 * kk} ry={17 * kk} fill={flor} transform={`rotate(${(j % 2 ? 22 : -22) + a} ${q.x} ${q.y})`} />;
            })}
            {(forma === 'folhas' || forma === 'flor') && pts(3, 0.35).map((q, j) => {
              const kk = mola(u, 0.8 + i * 0.05 + j * 0.06, 0.35), s = j % 2 ? 1 : -1;
              return kk > 0 && <path key={j} d="M0 0 C18 -26 58 -28 76 0 C58 26 18 26 0 0 Z" fill={P.folha} fillOpacity={P.opac} stroke={P.borda} strokeWidth={4}
                transform={`translate(${q.x} ${q.y}) rotate(${s > 0 ? -30 + a : 210 + a}) scale(${kk})`} />;
            })}
            {forma === 'flor' && (() => { const kk = mola(u, 1.1 + i * 0.07, 0.4); return kk > 0 && <g transform={`translate(${x} ${y}) scale(${kk})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-20} rx={13} ry={22} fill={flor} transform={`rotate(${r})`} />)}<circle r={10} fill={C.ambar} /></g>; })()}
            {forma === 'erva' && pts(10, 0.25).map((q, j) => { const kk = prog(u, 0.8 + i * 0.05 + j * 0.03, 0.25); return <Traco key={j} d={`M${q.x} ${q.y} l${(j % 2 ? 1 : -1) * 34} -14`} k={kk} w={5} cor={claro ? P.caule : C.folha} />; })}
          </g>
        );
      })}
      {forma === 'suculenta' && [-60, -30, 0, 30, 60].map((a, i) => (
        <path key={i} d="M-26 0 C-30 -160 -10 -300 0 -360 C10 -300 30 -160 26 0 Z" fill={P.folha} fillOpacity={P.opac * prog(u, 0.5, 0.6)} stroke={P.borda} strokeWidth={5}
          pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(u, 0.3 + i * 0.08, 0.8)} transform={`rotate(${a + Math.sin(t + i) * 1.5})`} />
      ))}
      {cara && <Cara t={t} abre={cara.abre} k={vaso} />}
    </g>
  );
};

/* cara discreta da planta quando é ela a falar: olhos de tinta e uma boca de linha */
const Cara: React.FC<{ t: number; abre: number; k: number }> = ({ t, abre, k }) => {
  const pisca = (t % 3.7) > 3.58 ? 0.15 : 1;
  return (
    <g transform="translate(0 110)" opacity={k}>
      {[-46, 46].map((x) => <g key={x}><ellipse cx={x} cy={0} rx={13} ry={17 * pisca} fill={C.linha} /><circle cx={x + 4} cy={-5} r={4} fill={C.fundo} opacity={pisca} /></g>)}
      {abre > 0.05 ? <ellipse cx={0} cy={46} rx={20 - abre * 4} ry={4 + abre * 18} fill={C.linha} /> : <path d="M-22 40 Q0 58 22 40" stroke={C.linha} strokeWidth={6} fill="none" strokeLinecap="round" />}
      {[-84, 84].map((x) => <ellipse key={x} cx={x} cy={26} rx={16} ry={8} fill={C.coral} opacity={0.45} />)}
    </g>
  );
};

/* ---------- cenas ---------- */
type Cena = React.FC<{ b: BeatEdu; u: number; t: number; plano: PropsEdu['plano']; planta: PlantaEdu; cara: { abre: number } | null }>;

const CenaPlanta: Cena = ({ u, t, planta, cara }) => {
  const nome = prog(u, 1.1, 0.7);
  return (
    <g>
      {Array.from({ length: 14 }, (_, i) => { const c = ((t * 0.12 + i * 0.13) % 1); return <circle key={i} cx={540 + Math.sin(i * 7.3 + t * 0.8) * 260} cy={900 - c * 420} r={4 + (i % 3) * 2} fill={C.menta} opacity={(1 - c) * 0.6 * prog(u, 0.8, 1)} />; })}
      <g transform="translate(540 1130)"><Planta p={planta} u={u} t={t} cara={cara} /></g>
      <Traco d="M720 760 Q800 720 850 650" k={nome} w={3} />
      <text x={850} y={630} fontFamily="Fraunces" fontStyle="italic" fontWeight={600} fontSize={64} fill={C.linha} opacity={nome} textAnchor="middle">{planta.nome}</text>
    </g>
  );
};

const CenaMolecula: Cena = ({ b, u, t, planta }) => {
  const lente = prog(u, 0, 0.7);
  // cadeia em zig-zag (fórmula de esqueleto), com ramos, ligações duplas e um OH
  const P = Array.from({ length: 8 }, (_, i) => [-245 + i * 70, i % 2 ? -40 : 40]);
  const ramos = [[1, 0, -110], [5, 20, 130], [5, -50, 120]];
  const giro = Math.sin(t * 0.6) * 4;
  return (
    <g>
      {/* o raminho de onde vem, com a lupa a apontar para ele */}
      <g transform="translate(230 1250) scale(0.42)"><Planta p={planta} u={9} t={t} /></g>
      <circle cx={230} cy={1090} r={70} fill="none" stroke={C.linha} strokeWidth={4} opacity={lente} />
      <Traco d="M282 1043 L760 980" k={lente} w={3} op={0.7} />
      <Traco d="M184 1040 L330 590" k={lente} w={3} op={0.7} />
      <circle cx={540} cy={780} r={330} fill={C.fundo2} stroke={C.linha} strokeWidth={7} opacity={lente} />
      <g transform={`translate(540 760) rotate(${giro})`}>
        {P.slice(1).map(([x, y], i) => <Traco key={i} d={`M${P[i][0]} ${P[i][1]} L${x} ${y}`} k={prog(u, 0.5 + i * 0.12, 0.25)} w={8} />)}
        {[1, 6].map((i) => <Traco key={`d${i}`} d={`M${P[i][0]} ${P[i][1] + 18} L${P[i + 1][0]} ${P[i + 1][1] + 18}`} k={prog(u, 1.4, 0.3)} w={6} cor={C.menta} />)}
        {ramos.map(([i, dx, dy], j) => <Traco key={`r${j}`} d={`M${P[i][0]} ${P[i][1]} L${P[i][0] + dx} ${P[i][1] + dy}`} k={prog(u, 1.3 + j * 0.15, 0.25)} w={8} />)}
        <text x={P[5][0] - 50} y={P[5][1] + 175} fontFamily="Inter" fontWeight={700} fontSize={52} fill={C.coral} opacity={prog(u, 1.8, 0.3)}>OH</text>
        {P.map(([x, y], i) => <circle key={`a${i}`} cx={x} cy={y} r={9 * mola(u, 0.55 + i * 0.12)} fill={C.menta} />)}
      </g>
      {b.rotulo && <text x={540} y={1200} textAnchor="middle" fontFamily="Fraunces" fontStyle="italic" fontWeight={600} fontSize={78} fill={C.ambar} opacity={prog(u, 1.2, 0.5)}>{b.rotulo}</text>}
    </g>
  );
};

const CABECA = 'M40 -350 C-110 -352 -238 -262 -250 -110 C-254 -52 -268 -18 -300 34 C-310 52 -292 64 -272 66 L-268 104 C-272 124 -260 134 -250 140 C-262 156 -256 176 -242 186 C-240 236 -208 262 -156 258 L-104 252 L-100 380 M190 380 C186 262 246 186 256 66 C272 -150 196 -348 40 -350';
const CenaCorpo: Cena = ({ b, u, t }) => {
  const cab = prog(u, 0, 1.0);
  const cer = prog(u, 0.6, 1.0);
  const cerebro = Array.from({ length: 73 }, (_, i) => { const a = (i / 72) * Math.PI * 2, r = 175 + 16 * Math.sin(a * 9); return `${i ? 'L' : 'M'}${(Math.cos(a) * r * 1.1).toFixed(1)} ${(Math.sin(a) * r * 0.78).toFixed(1)}`; }).join(' ');
  const org = b.orgao ?? 'cerebro';
  const alvo: Record<string, [number, number]> = { cerebro: [20, -110], pulmoes: [40, 300], coracao: [60, 320], pele: [-220, 60], estomago: [40, 360], intestino: [40, 370] };
  const [ax, ay] = alvo[org] ?? alvo.cerebro;
  const calma = prog(u, 1.6, 1.4);
  const cor = interpolate(calma, [0, 1], [0, 1]) > 0.5 ? C.menta : C.coral;
  // linha de ondas (EEG) por baixo: agitada a ficar serena
  const onda = Array.from({ length: 120 }, (_, i) => { const x = -360 + i * 6; const amp = interpolate(i / 120, [0, 1], [1, 0.15]) * (1 - calma * 0.75) * 60 + 8; return `${i ? 'L' : 'M'}${x} ${(Math.sin(i * 0.9 + t * 6) * amp * (i % 3 ? 1 : 0.6)).toFixed(1)}`; }).join(' ');
  return (
    <g>
      <g transform="translate(560 860) scale(1.05)">
        <Traco d={CABECA} k={cab} w={7} />
        {org === 'cerebro' && <Traco d={cerebro + ' Z'} k={cer} w={5} cor={C.linha} fill={C.fundo2} />}
        {/* o cheiro: do nariz até ao ponto */}
        <Traco d={`M-300 40 C-200 20 -120 -40 ${ax} ${ay}`} k={prog(u, 0.9, 0.9)} w={5} cor={C.ambar} dash />
        {[0, 1, 2].map((i) => { const c = ((u * 0.8 + i / 3) % 1); return <circle key={i} cx={ax} cy={ay} r={30 + c * 110} fill="none" stroke={cor} strokeWidth={5} opacity={(1 - c) * prog(u, 1.4, 0.4)} />; })}
        <circle cx={ax} cy={ay} r={26 * mola(u, 1.4)} fill={cor} />
      </g>
      {Array.from({ length: 9 }, (_, i) => { const c = ((u * 0.5 + i / 9) % 1); return <circle key={i} cx={110 + c * 120} cy={920 + Math.sin(c * 9 + i) * 30} r={6} fill={C.ambar} opacity={Math.sin(c * Math.PI) * prog(u, 0.6, 0.5)} />; })}
      <g transform="translate(540 1290)"><Traco d={onda} k={prog(u, 0.4, 1)} w={4} cor={cor} /></g>
    </g>
  );
};

const CenaGrafico: Cena = ({ b, u }) => {
  const barras = b.barras ?? [{ rotulo: 'Before', valor: 0.8 }, { rotulo: 'After', valor: 0.45 }];
  const eixos = prog(u, 0, 0.6), base = 1180, alto = 620, w = 600 / barras.length;
  return (
    <g>
      <Traco d={`M200 ${base - alto - 40} L200 ${base} L900 ${base}`} k={eixos} w={6} />
      {b.eixo && <text x={200} y={base - alto - 70} fontFamily="Inter" fontWeight={700} fontSize={44} fill={C.linha} opacity={eixos} letterSpacing={3}>{b.eixo.toUpperCase()}</text>}
      {barras.map((x, i) => {
        const k = prog(u, 0.5 + i * 0.7, 0.8), h = x.valor * alto * k, cx = 250 + i * w + w / 2 - 30;
        const cor = i === barras.length - 1 ? C.menta : C.coral;
        return (
          <g key={i}>
            <rect x={cx - w * 0.3} y={base - h} width={w * 0.6} height={h} rx={14} fill={cor} opacity={0.9} />
            <text x={cx} y={base + 70} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={46} fill={C.linha} opacity={prog(u, 0.4 + i * 0.7, 0.4)}>{x.rotulo}</text>
          </g>
        );
      })}
      {barras.length === 2 && (() => {
        const x1 = 250 + w / 2 - 30, x2 = 250 + w * 1.5 - 30, y1 = base - barras[0].valor * alto - 40, y2 = base - barras[1].valor * alto - 40;
        const k = prog(u, 1.9, 0.7);
        return <g><Traco d={`M${x1 + 60} ${y1} C${x1 + 200} ${y1 - 30} ${x2 - 20} ${y2 - 160} ${x2} ${y2 - 10}`} k={k} w={7} cor={C.ambar} />{k > 0.95 && <path d={`M${x2 - 26} ${y2 - 44} L${x2} ${y2 - 8} L${x2 + 30} ${y2 - 40}`} stroke={C.ambar} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g>;
      })()}
    </g>
  );
};

const Caixa: React.FC<{ txt: string; y: number; k: number; cor: string; tam?: number }> = ({ txt, y, k, cor, tam = 70 }) => (
  <foreignObject x={90} y={y} width={900} height={400} opacity={k}>
    <div style={{ fontFamily: 'Fraunces', fontWeight: 600, fontSize: tam, lineHeight: 1.12, color: cor, textAlign: 'center', translate: `0 ${(1 - k) * 30}px` }}>{txt}</div>
  </foreignObject>
);
const CenaMito: Cena = ({ b, u }) => {
  const risca = prog(u, 0.9, 0.5);
  return (
    <g>
      <text x={540} y={560} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={48} letterSpacing={8} fill={C.coral} opacity={prog(u, 0, 0.4)}>MYTH</text>
      <Caixa txt={b.mito ?? ''} y={600} k={prog(u, 0.1, 0.5)} cor={C.linha} />
      <Traco d="M140 700 Q540 660 940 720" k={risca} w={14} cor={C.coral} />
      <text x={540} y={960} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={48} letterSpacing={8} fill={C.menta} opacity={prog(u, 1.5, 0.4)}>FACT</text>
      <Caixa txt={b.facto ?? ''} y={1000} k={prog(u, 1.6, 0.6)} cor={C.menta} />
    </g>
  );
};

const CenaNumero: Cena = ({ b, u }) => {
  const m = (b.numero ?? '').match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const k = prog(u, 0.1, 1.2);
  const txt = m ? `${m[1]}${(parseFloat(m[2]) * k).toFixed(m[2].includes('.') ? 1 : 0)}${m[3]}` : b.numero ?? '';
  return (
    <g>
      <circle cx={540} cy={820} r={320} fill="none" stroke={C.menta} strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} transform="rotate(-90 540 820)" />
      <text x={540} y={870} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={190} fill={C.linha}>{txt}</text>
      {b.rotulo && <text x={540} y={1240} textAnchor="middle" fontFamily="Fraunces" fontStyle="italic" fontWeight={600} fontSize={70} fill={C.ambar} opacity={prog(u, 0.8, 0.5)}>{b.rotulo}</text>}
    </g>
  );
};

const CenaAntesDepois: Cena = ({ b, u, t }) => {
  const k = prog(u, 0, 0.6);
  const linha = (x0: number, calmo: boolean) => Array.from({ length: 60 }, (_, i) => `${i ? 'L' : 'M'}${x0 + i * 6} ${(820 + Math.sin(i * (calmo ? 0.25 : 1.1) + t * (calmo ? 2 : 7)) * (calmo ? 22 : 70)).toFixed(1)}`).join(' ');
  return (
    <g>
      <Traco d="M540 420 L540 1250" k={k} w={4} op={0.6} />
      <Traco d={linha(90, false)} k={prog(u, 0.3, 0.8)} w={6} cor={C.coral} />
      <Traco d={linha(630, true)} k={prog(u, 1.0, 0.8)} w={6} cor={C.menta} />
      <foreignObject x={60} y={1000} width={460} height={300} opacity={prog(u, 0.4, 0.4)}><div style={{ fontFamily: 'Fraunces', fontWeight: 600, fontSize: 60, color: C.coral, textAlign: 'center' }}>{b.antes ?? 'Before'}</div></foreignObject>
      <g transform="translate(0 0)"><foreignObject x={560} y={1000} width={460} height={300} opacity={prog(u, 1.1, 0.4)}><div style={{ fontFamily: 'Fraunces', fontWeight: 600, fontSize: 60, color: C.menta, textAlign: 'center' }}>{b.depois ?? 'After'}</div></foreignObject></g>
    </g>
  );
};

const CenaPrato: Cena = ({ b, u, t, planta }) => {
  const k = prog(u, 0, 0.7), itens = b.itens ?? [];
  return (
    <g>
      <Traco d="M540 520 A300 300 0 1 1 539.9 520 Z" k={k} w={7} />
      <Traco d="M540 600 A220 220 0 1 1 539.9 600 Z" k={prog(u, 0.2, 0.7)} w={4} op={0.5} />
      <g transform="translate(540 900) scale(0.5)"><Planta p={planta} u={u + 0.2} t={t} /></g>
      {itens.map((x, i) => {
        const a = (i / Math.max(1, itens.length)) * Math.PI * 2 - Math.PI / 2, kk = mola(u, 0.8 + i * 0.35, 0.4);
        return (
          <foreignObject key={i} x={540 + Math.cos(a) * 360 - 170} y={820 + Math.sin(a) * 360 - 40} width={340} height={90}>
            <div style={{ scale: `${kk}`, margin: '0 auto', width: 'fit-content', padding: '10px 26px', borderRadius: 50, background: [C.menta, C.ambar, C.coral, C.linha][i % 4], color: C.fundo, fontFamily: 'Inter', fontWeight: 700, fontSize: 40 }}>{x}</div>
          </foreignObject>
        );
      })}
    </g>
  );
};

const CenaFim: Cena = ({ b, u, t, planta, cara }) => {
  const tSeg = b.palavras.find(([w]) => /^follow/i.test(w))?.[1] ?? b.t1 - 0.6;
  const toque = prog(t, tSeg, 0.25);
  return (
    <g>
      <g transform="translate(540 980) scale(0.8)"><Planta p={planta} u={u + 0.6} t={t} cara={cara} /></g>
      {/* guardar */}
      <g transform="translate(300 1320)" opacity={prog(u, 0.2, 0.4)}>
        <Traco d="M-40 -60 L40 -60 L40 60 L0 30 L-40 60 Z" k={prog(u, 0.2, 0.6)} w={7} cor={C.ambar} fill={u > 0.9 ? C.ambar : 'none'} />
      </g>
      {/* seguir */}
      <g transform={`translate(680 1320) scale(${1 - 0.08 * Math.sin(toque * Math.PI)})`} opacity={prog(u, 0.4, 0.4)}>
        <rect x={-170} y={-55} width={340} height={110} rx={55} fill={toque > 0.5 ? C.menta : 'none'} stroke={C.menta} strokeWidth={6} />
        <text x={0} y={18} textAnchor="middle" fontFamily="Inter" fontWeight={700} fontSize={50} fill={toque > 0.5 ? C.fundo : C.menta}>{toque > 0.5 ? 'Following' : 'Follow'}</text>
      </g>
    </g>
  );
};

/* uma frase-chave em grande (bom para vídeos mais longos, a meio, para respirar) */
const CenaFrase: Cena = ({ b, u }) => {
  const txt = b.frase ?? b.texto;
  const enf = new Set((b.enfase ?? []).map(chave));
  const ws = txt.split(/\s+/);
  return (
    <foreignObject x={80} y={520} width={920} height={760}>
      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', alignContent: 'center', fontFamily: 'Fraunces', fontWeight: 600, fontSize: 92, lineHeight: 1.12, textAlign: 'center' }}>
        {ws.map((w, i) => { const k = prog(u, 0.05 + i * 0.07, 0.35); return <span key={i} style={{ margin: '0 14px', opacity: k, translate: `0 ${(1 - k) * 26}px`, color: enf.has(chave(w)) ? C.ambar : C.linha, fontStyle: enf.has(chave(w)) ? 'italic' : 'normal' }}>{w}</span>; })}
      </div>
    </foreignObject>
  );
};

/* lista numerada: os pontos entram um a um */
const CenaLista: Cena = ({ b, u }) => {
  const itens = b.itens ?? [];
  return (
    <g>
      {itens.map((x, i) => {
        const k = prog(u, 0.2 + i * 0.6, 0.45), y = 560 + i * (720 / Math.max(3, itens.length));
        return (
          <g key={i} opacity={k} transform={`translate(${(1 - k) * -40} 0)`}>
            <circle cx={190} cy={y} r={52} fill="none" stroke={C.menta} strokeWidth={6} />
            <text x={190} y={y + 22} textAnchor="middle" fontFamily="Fraunces" fontWeight={800} fontSize={60} fill={C.menta}>{i + 1}</text>
            <foreignObject x={270} y={y - 60} width={740} height={130}><div style={{ fontFamily: 'Inter', fontWeight: 700, fontSize: 54, color: C.linha, lineHeight: 1.1, height: 120, display: 'flex', alignItems: 'center' }}>{x}</div></foreignObject>
          </g>
        );
      })}
    </g>
  );
};

/* exemplo da vida prática: um sítio da casa (ou da rua), desenhado à linha, com a planta lá */
const SITIOS: Record<string, { linhas: string[]; planta: [number, number, number]; extra?: (u: number, t: number) => React.ReactNode }> = {
  secretaria: {
    linhas: ['M120 1110 L960 1110', 'M170 1110 L170 1330 M910 1110 L910 1330', 'M400 820 L700 820 L700 1020 L400 1020 Z', 'M360 1020 L740 1020 L770 1060 L330 1060 Z', 'M790 1010 L870 1010 L862 1100 L798 1100 Z M870 1030 Q905 1045 868 1075'],
    planta: [240, 1105, 0.3],
    extra: (u, t) => [0, 1].map((i) => <path key={i} d={`M${815 + i * 25} ${990 - ((t * 30 + i * 20) % 50)} q8 -12 0 -24`} stroke={C.linha} strokeWidth={4} fill="none" opacity={0.5 * prog(u, 1, 0.5)} />),
  },
  cama: {
    linhas: ['M130 1250 L130 860 Q130 820 170 820 L720 820 Q760 820 760 860 L760 1250', 'M130 1040 L760 1040 M130 1250 L760 1250', 'M180 1040 Q230 960 330 970 Q380 1000 360 1040', 'M360 1040 Q480 1000 560 1040 Q650 1080 760 1040', 'M820 1080 L980 1080 L980 1250 L820 1250 Z'],
    planta: [900, 1075, 0.24],
    extra: (u) => <path d="M880 620 A70 70 0 1 0 950 720 A55 55 0 1 1 880 620 Z" fill={C.ambar} opacity={prog(u, 0.6, 0.5)} />,
  },
  cozinha: {
    linhas: ['M100 1100 L980 1100', 'M120 1100 L120 1340 L960 1340 L960 1100 M400 1100 L400 1340 M680 1100 L680 1340', 'M180 1020 L380 1020 L370 1100 L190 1100 Z', 'M160 1020 L400 1020', 'M470 1060 L640 1060 L630 1100 L480 1100 Z'],
    planta: [800, 1095, 0.38],
    extra: (u, t) => [0, 1, 2].map((i) => <path key={i} d={`M${230 + i * 50} ${1000 - ((t * 40 + i * 25) % 70)} q12 -15 0 -30 q-12 -15 0 -30`} stroke={C.linha} strokeWidth={4} fill="none" opacity={0.5 * prog(u, 1, 0.5)} />),
  },
  janela: {
    linhas: ['M270 560 L810 560 L810 1040 L270 1040 Z', 'M540 560 L540 1040 M270 800 L810 800', 'M230 1040 L850 1040 L850 1075 L230 1075 Z'],
    planta: [540, 1040, 0.4],
    extra: (u, t) => <g opacity={prog(u, 0.6, 0.5)}><circle cx={700} cy={660} r={46} fill={C.ambar} />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -64 L0 -84" stroke={C.ambar} strokeWidth={6} strokeLinecap="round" transform={`translate(700 660) rotate(${i * 45 + t * 10})`} />)}</g>,
  },
  banho: {
    linhas: ['M140 1000 L940 1000', 'M170 1000 L170 1100 Q170 1230 320 1230 L760 1230 Q910 1230 910 1100 L910 1000', 'M240 1230 L220 1290 M840 1230 L860 1290', 'M820 1000 L820 760 Q820 700 760 700 L720 700'],
    planta: [270, 995, 0.26],
    extra: (u, t) => [0, 1, 2].map((i) => <path key={i} d={`M${470 + i * 70} ${960 - ((t * 35 + i * 30) % 120)} q16 -20 0 -40 q-16 -20 0 -40`} stroke={C.linha} strokeWidth={5} fill="none" opacity={0.45 * prog(u, 0.8, 0.5)} />),
  },
  rua: {
    linhas: ['M60 1200 L1020 1200', 'M380 1200 Q500 1000 520 760 M700 1200 Q600 1000 560 760', 'M200 1200 L200 980', 'M880 1200 L880 950', 'M700 1120 L860 1120 M720 1120 L720 1200 M840 1120 L840 1200'],
    planta: [430, 1195, 0.22],
    extra: (u) => <g opacity={prog(u, 0.5, 0.6)}><circle cx={200} cy={900} r={110} fill={C.folha} fillOpacity={0.5} stroke={C.menta} strokeWidth={5} /><circle cx={880} cy={860} r={130} fill={C.folha} fillOpacity={0.5} stroke={C.menta} strokeWidth={5} /></g>,
  },
  sala: {
    linhas: ['M150 1240 L150 1020 Q150 980 190 980 L690 980 Q730 980 730 1020 L730 1240 Z', 'M150 1100 L730 1100', 'M200 1240 L200 1290 M680 1240 L680 1290', 'M900 1240 L900 860 M840 860 L960 860 L930 780 L870 780 Z', 'M820 1240 L980 1240'],
    planta: [430, 975, 0.26],
    extra: (u) => <ellipse cx={900} cy={880} rx={140} ry={60} fill={C.ambar} opacity={0.15 * prog(u, 0.8, 0.5)} />,
  },
};
const CenaExemplo: Cena = ({ b, u, t, planta }) => {
  const s = SITIOS[b.local ?? 'sala'] ?? SITIOS.sala;
  const [px, py, ps] = s.planta;
  return (
    <g>
      {b.rotulo && <text x={540} y={500} textAnchor="middle" fontFamily="Fraunces" fontStyle="italic" fontWeight={600} fontSize={72} fill={C.ambar} opacity={prog(u, 0, 0.4)}>{b.rotulo}</text>}
      {s.linhas.map((d, i) => <Traco key={i} d={d} k={prog(u, 0.1 + i * 0.12, 0.6)} w={6} />)}
      {s.extra?.(u, t)}
      <g transform={`translate(${px} ${py}) scale(${ps})`} opacity={prog(u, 0.5, 0.4)}><Planta p={planta} u={u - 0.3} t={t} /></g>
    </g>
  );
};

const CENAS: Record<string, Cena> = { exemplo: CenaExemplo, frase: CenaFrase, lista: CenaLista,  planta: CenaPlanta, molecula: CenaMolecula, corpo: CenaCorpo, grafico: CenaGrafico, mito: CenaMito, numero: CenaNumero, 'antes-depois': CenaAntesDepois, prato: CenaPrato, fim: CenaFim };

/* ---------- legendas: até 4 palavras, a palavra dita acende ---------- */
type Grupo = { ws: [string, number][]; enf: Set<string>; t: number; fim: number };
function grupos(beats: BeatEdu[]) {
  const out: Grupo[] = [];
  beats.forEach((b, bi) => {
    const enf = new Set((b.enfase ?? []).map(chave)); let g: Grupo | null = null; const ini = out.length;
    b.palavras.forEach(([w, t], k) => {
      if (!g) { g = { ws: [], enf, t, fim: 0 }; out.push(g); }
      g.ws.push([w, t]);
      if (g.ws.length >= 4 || /[.,!?;:]$/.test(w) || k === b.palavras.length - 1) g = null;
    });
    for (let j = ini; j < out.length; j++) out[j].fim = out[j + 1]?.t ?? Math.min(b.t1 + 0.5, beats[bi + 1]?.t0 ?? b.t1 + 1.5);
  });
  return out;
}
const Legenda: React.FC<{ g: Grupo; t: number }> = ({ g, t }) => {
  const k = mola(t, g.t, 0.25);
  return (
    <div style={{ position: 'absolute', top: 1450, left: 70, right: 70, textAlign: 'center', opacity: Math.min(1, k * 2), translate: `0 ${(1 - k) * 24}px` }}>
      {g.ws.map(([w, tw], i) => {
        const dita = t >= tw, e = g.enf.has(chave(w));
        return <span key={i} style={{ fontFamily: 'Inter', fontWeight: 700, fontSize: 70, lineHeight: 1.2, margin: '0 10px', display: 'inline-block', color: e && dita ? C.ambar : C.linha, opacity: dita ? 1 : 0.35 }}>{w}</span>;
      })}
    </div>
  );
};

/* ---------- composição ---------- */
export const Explica: React.FC<PropsEdu> = ({ plano, audio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const gs = useMemo(() => grupos(plano.beats), [plano]);
  const B = plano.beats;
  let i = 0;
  B.forEach((b, k) => { if (t >= b.t0 - 0.25) i = k; });
  const plantaDe = (j: number) => B.slice(0, j + 1).reverse().find((x) => x.planta)?.planta ?? plano.planta;
  const fala = plano.fala === 'planta';
  // o tema: grande no hook, depois sobe e encolhe para o topo
  const sobe = prog(t, (B[1]?.t0 ?? 3) - 0.3, 0.6);
  const titK = 1;
  const g = gs.find((x) => t >= x.t && t < x.fim);
  const cena = (j: number, saida: number) => {
    const b = B[j], u = t - b.t0, Comp = CENAS[b.cena] ?? CenaPlanta;
    const entra = prog(t, b.t0 - 0.25, 0.45);
    const esc = (0.92 + 0.08 * entra) * (1 + 0.25 * saida) * (j === 0 ? 1 + 0.06 * prog(t, 0, b.t1) : 1);
    const cara = fala && (b.cena === 'planta' || b.cena === 'fim') ? { abre: t >= b.t0 && t <= b.t1 ? abertura(b, t) : 0 } : null;
    return (
      <g key={j} opacity={entra * (1 - saida)} transform={`translate(540 860) scale(${esc}) translate(-540 -860)`}>
        <Comp b={b} u={u} t={t} plano={plano} planta={plantaDe(j)} cara={cara} />
      </g>
    );
  };
  const saidaAtual = B[i + 1] ? 0 : 0;
  const anterior = i > 0 ? prog(t, B[i].t0 - 0.25, 0.35) : 1;
  // quando é a planta a falar e a cena não a mostra, ela fica num canto, a falar
  const b = B[i];
  const canto = fala && !['planta', 'fim', 'prato'].includes(b.cena);
  const treme = b.choque && t - b.t0 < 0.45 && t >= b.t0 ? Math.sin(t * 60) * 8 * (1 - (t - b.t0) / 0.45) : 0;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 38%, ${C.fundo2} 0%, ${C.fundo} 62%, #0A1F18 100%)` }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <defs><pattern id="pontos" width={54} height={54} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${-t * 6})`}><circle cx={2} cy={2} r={2} fill={C.linha} opacity={0.08} /></pattern></defs>
        <rect width={1080} height={1920} fill="url(#pontos)" />
      </svg>
      <svg width={1080} height={1920} style={{ position: 'absolute', translate: `${treme}px 0` }}>
        {i > 0 && anterior < 1 && cena(i - 1, anterior)}
        {cena(i, saidaAtual)}
        {canto && (
          <g transform="translate(150 1330) scale(0.34)" opacity={prog(t, b.t0, 0.4)}>
            <Planta p={plantaDe(i)} u={9} t={t} cara={{ abre: t <= b.t1 ? abertura(b, t) : 0 }} />
          </g>
        )}
      </svg>
      {/* o tema do vídeo */}
      <div style={{
        position: 'absolute', left: 60, right: 60, top: interpolate(sobe, [0, 1], [200, 110]), textAlign: 'center', opacity: titK,
        fontFamily: 'Fraunces', fontWeight: 600, fontSize: interpolate(sobe, [0, 1], [104, 58]), lineHeight: 1.05, color: C.linha,
        translate: `0 ${(1 - titK) * 20}px`,
      }}>
        {plano.titulo}
        <div style={{ height: interpolate(sobe, [0, 1], [8, 5]), width: `${interpolate(prog(t, 0.4, 0.8), [0, 1], [0, 34])}%`, background: C.menta, margin: `${interpolate(sobe, [0, 1], [26, 14])}px auto 0`, borderRadius: 4 }} />
      </div>
      {(() => {
        // a secção do vídeo (para os vídeos longos: «Why it works», «In real life», «Try this»)
        let j = i; while (j > 0 && !B[j].secao) j--;
        const sec = B[j].secao; if (!sec) return null;
        const k = mola(t, B[j].t0 - 0.1, 0.35);
        return (
          <div style={{ position: 'absolute', top: 205, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: Math.min(1, k * 2) * sobe }}>
            <div style={{ fontFamily: 'Inter', fontWeight: 700, fontSize: 34, letterSpacing: 5, color: C.fundo, background: C.menta, padding: '8px 24px', borderRadius: 40, scale: `${0.8 + 0.2 * k}` }}>{sec.toUpperCase()}</div>
          </div>
        );
      })()}
      {g && <Legenda g={g} t={t} />}
      <AbsoluteFill style={{ background: 'radial-gradient(140% 100% at 50% 45%, transparent 60%, rgba(0,0,0,.35) 100%)' }} />
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};

/* ---------- a capa do Reel (imagem fixa): o que aparece no perfil e no feed ----------
   Fundo claro e quente (não verde: na grelha do perfil tem de saltar à vista), a frase da capa
   em letra enorme, com uma palavra a destacar, e a planta inteira, colorida, num círculo da cor
   da flor. A grelha do perfil corta a 3:4 (de y=240 a y=1680): tudo o que importa fica lá dentro. */
export const CapaEdu: React.FC<PropsEdu> = ({ plano }) => {
  const capa = plano.capa ?? { texto: plano.titulo };
  const dest = new Set((capa.destaque ? [capa.destaque] : []).flatMap((x) => x.split(/\s+/)).map(chave));
  const flor = FLOR[plano.planta.cor ?? 'roxo'] ?? FLOR.roxo;
  const ws = capa.texto.split(/\s+/);
  const tam = capa.texto.length > 30 ? 118 : capa.texto.length > 20 ? 138 : 156;
  return (
    <AbsoluteFill style={{ background: '#F4ECDC' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <circle cx={540} cy={1150} r={420} fill={flor} opacity={0.45} />
        <circle cx={540} cy={1150} r={420} fill="none" stroke="#163F30" strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" />
        {[[170, 860], [910, 930], [860, 1470], [200, 1420]].map(([x, y], i) => <path key={i} d="M0 -30 Q5 -5 30 0 Q5 5 0 30 Q-5 5 -30 0 Q-5 -5 0 -30 Z" fill={['#F5B759', '#F07C6B', '#3E7D55', '#F5B759'][i]} transform={`translate(${x} ${y}) scale(${1 + (i % 2) * 0.4})`} />)}
        <g transform="translate(540 1340) scale(1.12)"><Planta p={plano.planta} u={9} t={0.6} claro cara={plano.fala === 'planta' ? { abre: 0 } : null} /></g>
      </svg>
      <div style={{ position: 'absolute', top: 280, left: 60, right: 60, textAlign: 'center', fontFamily: 'Fraunces', fontWeight: 800, fontSize: tam, lineHeight: 1.0, color: '#163F30', letterSpacing: -2 }}>
        {ws.map((w, i) => (
          <span key={i} style={{ display: 'inline-block', margin: '0 16px', color: dest.has(chave(w)) ? '#D9534A' : '#163F30', fontStyle: dest.has(chave(w)) ? 'italic' : 'normal' }}>{w}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
