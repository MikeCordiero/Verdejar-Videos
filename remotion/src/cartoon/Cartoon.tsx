// Segundo estilo de Reels da Verdejar: cartoon plano com a planta-personagem, uma divisão da
// casa por secção, faixas de fita adesiva no topo que se vão empilhando, um carimbo de vez em
// quando, e legendas grandes no fundo (2–3 palavras, a palavra-chave a amarelo).
// Usa o MESMO plano e a MESMA voz do estilo de sempre; só o desenho muda.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { loadFont } from '@remotion/fonts';
import type { Beat, Props } from './tipos';
import { CHAO, Fundo } from './fundos';
import { Planta, type Humor } from './planta';

loadFont({ family: 'Bowlby', url: staticFile('fontes/bowlby-one-sc-latin-400-normal.woff2') });
loadFont({ family: 'Archivo', url: staticFile('fontes/archivo-black-latin-400-normal.woff2') });

const LUGARES = ['classico', 'sala', 'cozinha', 'quarto', 'casa-de-banho', 'escritorio', 'janela', 'varanda'];
const limpa = (w: string) => w.replace(/[?!]*\?[?!]*$/, '?').replace(/[.,;:]+$/, '').replace(/^\.+/, '');
const chave = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/* ---------- o que cada fala mostra (calculado uma vez) ---------- */
type Estado = { secao: string; etiquetas: { txt: string; t: number }[]; lugar: string; humor: Humor; murcha: number };
function preparar(plano: Props['plano']) {
  const base = plano.lugar && LUGARES.includes(plano.lugar) ? plano.lugar : 'classico';
  let secao = plano.titulo || plano.artigo.planta;
  let etiq: { txt: string; t: number }[] = [];
  return plano.beats.map((b, i): Estado => {
    const depoisDaLista = b.cena !== 'item' && plano.beats[i - 1]?.cena === 'item';
    const nova = i === 0 ? plano.titulo || plano.artigo.planta : b.secao ?? (b.cena === 'item' ? b.item?.nome : b.cena === 'link' ? 'Comment APP!' : b.cena === 'app' ? "There's an app!" : depoisDaLista ? plano.titulo || plano.artigo.planta : undefined);
    if (nova && nova !== secao) { secao = nova; etiq = []; }
    const auto = i > 0 && !['app', 'link'].includes(b.cena) && b.enfase?.length ? b.enfase.map(limpa).join(' ') : undefined;
    const e = b.etiqueta ?? auto;
    if (e && !etiq.some((x) => x.txt === e)) etiq = [...etiq, { txt: e, t: b.t0 + 0.15 }].slice(-3);
    const lugar = b.lugar && LUGARES.includes(b.lugar) ? b.lugar : base;
    const tristes: Record<string, number> = { triste: 0.75, secura: 0.6, afogar: 0.5, 'ar-seco': 0.45, 'sol-forte': 0.45, 'pouca-luz': 0.45, frio: 0.35, copo: 0.3, calendario: 0.3 };
    const humor: Humor = b.choque ? 'choque' : tristes[b.cena] ? 'triste' : ['feliz', 'app', 'link', 'item', 'regar', 'calma'].includes(b.cena) ? 'feliz' : 'normal';
    return { secao, etiquetas: etiq, lugar, humor, murcha: tristes[b.cena] ?? 0 };
  });
}

/* legendas: grupos de até 3 palavras, quebrados na pontuação */
type Grupo = { palavras: string[]; enf: boolean[]; t: number; fim: number };
function grupos(beats: Beat[]) {
  const out: Grupo[] = [];
  beats.forEach((b, bi) => {
    if (b.cena === 'link') return;
    const enf = new Set((b.enfase ?? []).map(chave));
    let g: Grupo | null = null;
    b.palavras.forEach(([w, t], k) => {
      if (!g) { g = { palavras: [], enf: [], t, fim: 0 }; out.push(g); }
      g.palavras.push(limpa(w)); g.enf.push(enf.has(chave(w)));
      if (g.palavras.length >= 3 || /[.,!?;:]$/.test(w) || k === b.palavras.length - 1) g = null;
    });
    const prox = beats[bi + 1];
    out.forEach((x, j) => { if (!x.fim) x.fim = out[j + 1]?.t ?? (prox ? prox.t0 - 0.1 : b.t1 + 0.6); });
  });
  out.forEach((x, j) => { if (out[j + 1] && x.fim > out[j + 1].t) x.fim = out[j + 1].t; });
  return out;
}

/* boca: abre uma vez por sílaba de cada palavra, ao tempo da voz */
const silabas = (w: string) => Math.max(1, (w.toLowerCase().replace(/[^a-z]/g, '').replace(/e$/, '').match(/[aeiouy]+/g) ?? []).length);
function abertura(b: Beat, prox: Beat | undefined, t: number) {
  const p = b.palavras;
  let k = -1;
  p.forEach(([, tw], j) => { if (t >= tw) k = j; });
  if (k < 0) return 0;
  const [w, tw] = p[k];
  const fim = Math.min(p[k + 1]?.[1] ?? b.t1, tw + 0.2 + silabas(w) * 0.2);
  if (t > fim) return 0;
  const n = silabas(w), u = (t - tw) / Math.max(0.08, fim - tw);
  const forte = /[!?]$/.test(w) ? 1 : 0.8;
  return forte * Math.pow(Math.abs(Math.sin(u * n * Math.PI)), 0.7);
}

/* ---------- peças ---------- */
const Fita: React.FC<{ txt: string; cor: string; tinta: string; tam: number; y: number; desde: number; t: number; rot: number }> = ({ txt, cor, tinta, tam, y, desde, t, rot }) => {
  const k = interpolate(t, [desde, desde + 0.28], [0, 1], { ...clamp, easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  return (
    <div style={{ position: 'absolute', top: y, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: k > 0 ? 1 : 0 }}>
      <div style={{
        background: cor, color: tinta, fontFamily: 'Bowlby', fontSize: tam, lineHeight: 1.05, padding: `${tam * 0.18}px ${tam * 0.55}px`,
        textAlign: 'center', maxWidth: 960, scale: `${0.4 + 0.6 * k}`, rotate: `${rot}deg`, boxShadow: '0 6px 0 rgba(0,0,0,.18)',
        clipPath: 'polygon(0 6%, 4% 0, 30% 5%, 60% 0, 96% 4%, 100% 0, 99% 50%, 100% 96%, 70% 100%, 40% 95%, 3% 100%, 0 94%, 1% 50%)',
      }}>{txt.toUpperCase()}</div>
    </div>
  );
};

const CORES_FITA = [['#3E8E4F', '#fff'], ['#F3EAD3', '#2B2620'], ['#C8423B', '#fff']];

const Topo: React.FC<{ e: Estado; t: number; t0Secao: number; tema: boolean }> = ({ e, t, t0Secao, tema }) => {
  // no início, o tema do vídeo em grande, para se perceber logo do que se trata
  const tam = tema ? (e.secao.length > 22 ? 84 : 100) : e.secao.length > 26 ? 58 : e.secao.length > 16 ? 70 : 84;
  const y0 = tema ? 140 + (e.secao.length > 14 ? 250 : 150) : e.secao.length > 26 ? 330 : 280;
  return (
    <AbsoluteFill>
      <Fita txt={e.secao} cor="#F6C343" tinta="#1E1A16" tam={tam} y={tema ? 140 : 150} desde={t0Secao} t={t} rot={-1} />
      {e.etiquetas.map((x, i) => {
        const [cor, tinta] = CORES_FITA[i % 3];
        return <Fita key={x.txt} txt={x.txt} cor={cor} tinta={tinta} tam={46} y={y0 + i * 96} desde={x.t} t={t} rot={i % 2 ? 1.2 : -0.8} />;
      })}
    </AbsoluteFill>
  );
};

const Carimbo: React.FC<{ txt: string; desde: number; t: number }> = ({ txt, desde, t }) => {
  const k = interpolate(t, [desde, desde + 0.18], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  if (t < desde) return null;
  return (
    <div style={{ position: 'absolute', top: 640, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
      <div style={{
        fontFamily: 'Bowlby', fontSize: 64, color: '#2E7D3C', border: '8px solid #2E7D3C', borderRadius: 14, padding: '6px 26px',
        rotate: '-8deg', scale: `${2.4 - 1.4 * k}`, opacity: 0.85 * k, background: 'rgba(255,255,255,.15)',
      }}>{txt.toUpperCase()}</div>
    </div>
  );
};

const Legenda: React.FC<{ g: Grupo; t: number }> = ({ g, t }) => {
  const k = interpolate(t, [g.t, g.t + 0.16], [0.7, 1], { ...clamp, easing: Easing.bezier(0.2, 1.8, 0.4, 1) });
  return (
    <div style={{ position: 'absolute', top: CHAO + 60, left: 30, right: 30, textAlign: 'center', scale: `${k}` }}>
      {g.palavras.map((w, i) => (
        <span key={i} style={{
          fontFamily: 'Archivo', fontSize: 96, lineHeight: 1.08, letterSpacing: 2, margin: '0 14px', display: 'inline-block',
          color: g.enf[i] ? '#F6C343' : '#fff', WebkitTextStroke: '14px #1E1410', paintOrder: 'stroke fill', textTransform: 'uppercase',
        }}>{w}</span>
      ))}
    </div>
  );
};

/* adereços por cena, por cima do fundo e à volta da planta */
const Adereco: React.FC<{ b: Beat; t: number; idx: number }> = ({ b, t, idx }) => {
  const u = t - b.t0, d = Math.max(0.5, b.t1 - b.t0);
  const cai = (i: number, per = 1.6) => ((u + i * 0.37) % per) / per;
  switch (b.cena) {
    case 'triste':
      return <g transform={`translate(${640 + Math.sin(u * 3) * 40} ${700 + Math.min(1, u / 2.2) * 620}) rotate(${u * 80})`}><path d="M0 0 C40 -20 38 -90 0 -120 C-38 -90 -40 -20 0 0 Z" fill="#B59A3A" /></g>;
    case 'afogar': case 'copo':
      return <g>{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 0 Q14 22 0 34 Q-14 22 0 0 Z" fill="#5AB3D6" transform={`translate(${380 + (i * 47) % 330} ${620 + cai(i) * 420})`} opacity={1 - cai(i)} />)}</g>;
    case 'regar':
      return (
        <g>
          <g transform={`translate(${830 - Math.min(1, u * 2) * 40} 640) rotate(-28)`}>
            <rect x={-90} y={-60} width={180} height={140} rx={24} fill="#4E8FB8" /><path d="M-90 -20 L-220 -90 L-210 -104 L-80 -40 Z" fill="#4E8FB8" /><path d="M80 -40 C150 -60 150 60 80 50" stroke="#3B6E8F" strokeWidth={16} fill="none" />
          </g>
          {u < d * 0.7 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={600 + (i % 3) * 18 - cai(i, 0.8) * 60} cy={560 + cai(i, 0.8) * 420} r={9} fill="#5AB3D6" />)}
        </g>
      );
    case 'sol-forte': case 'secura':
      return <g transform="translate(860 620)">{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-8} y={-190 - 10 * Math.sin(u * 4 + i)} width={16} height={60} rx={8} fill="#F39A3A" transform={`rotate(${i * 36 + u * 20})`} />)}<circle r={120} fill="#F6B13A" /></g>;
    case 'frio':
      return <g>{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 149) % 1080 + Math.sin(u + i) * 20} cy={300 + cai(i, 2.6) * 1100} r={8 + (i % 3) * 4} fill="#fff" />)}</g>;
    case 'ar-seco':
      return (
        <g>
          <g transform="translate(150 1180)">{Array.from({ length: 5 }, (_, i) => <rect key={i} x={i * 44 - 110} y={-20} width={34} height={230} rx={14} fill="#E9E2D2" />)}</g>
          {[0, 1, 2].map((i) => <path key={i} d={`M${100 + i * 60} ${1120 - cai(i, 1.4) * 400} q20 -30 0 -60 q-20 -30 0 -60`} stroke="#E8743B" strokeWidth={10} fill="none" opacity={1 - cai(i, 1.4)} strokeLinecap="round" />)}
        </g>
      );
    case 'pouca-luz':
      return <rect x={0} y={0} width={1080} height={1920} fill="#0E1230" opacity={0.45} />;
    case 'calendario': {
      const dias = Math.round(interpolate(u, [0.2, d], [1, 7], clamp));
      return (
        <g transform="translate(220 780)">
          <rect x={-130} y={-120} width={260} height={250} rx={18} fill="#FDF8F2" /><rect x={-130} y={-120} width={260} height={64} rx={18} fill="#C8423B" />
          <text x={0} y={-72} textAnchor="middle" fontFamily="Bowlby" fontSize={34} fill="#fff">DAYS</text>
          <text x={0} y={90} textAnchor="middle" fontFamily="Bowlby" fontSize={130} fill="#1E1A16">{dias}</text>
        </g>
      );
    }
    case 'dedo':
      return <g>{[0, 1].map((i) => <text key={i} x={[300, 800][i]} y={760 + Math.sin(u * 3 + i) * 14} fontFamily="Bowlby" fontSize={110} fill="#2E7D3C" textAnchor="middle">?</text>)}</g>;
    case 'feliz': case 'calma': case 'item':
      return <g>{Array.from({ length: 6 }, (_, i) => { const a = (i / 6) * Math.PI * 2 + u * 0.6, r = 330 + 20 * Math.sin(u * 3 + i); const s = 0.6 + 0.4 * Math.sin(u * 4 + i * 2); return <path key={i} d="M0 -26 Q4 -4 26 0 Q4 4 0 26 Q-4 4 -26 0 Q-4 -4 0 -26 Z" fill="#fff" transform={`translate(${540 + Math.cos(a) * r} ${820 + Math.sin(a) * r * 0.6}) scale(${s})`} />; })}</g>;
    case 'app': {
      const k = interpolate(u, [0, 0.5], [0, 1], { ...clamp, easing: Easing.bezier(0.2, 1.5, 0.4, 1) });
      return (
        <g transform={`translate(860 ${900 - 40 * k}) rotate(8) scale(${k})`}>
          <rect x={-120} y={-220} width={240} height={440} rx={36} fill="#1E1A16" /><rect x={-104} y={-196} width={208} height={392} rx={22} fill="#F4EEDD" />
          {[0, 1, 2].map((i) => <g key={i} opacity={u > 0.5 + i * 0.4 ? 1 : 0}><rect x={-90} y={-170 + i * 110} width={180} height={88} rx={14} fill={['#3E8E4F', '#F6C343', '#5AB3D6'][i]} /><path d={`M-50 ${-126 + i * 110} l22 22 l40 -44`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" /></g>)}
        </g>
      );
    }
    default:
      return idx < 0 ? null : null;
  }
};

const Grao: React.FC = () => (
  <AbsoluteFill style={{ mixBlendMode: 'multiply', opacity: 0.16, pointerEvents: 'none' }}>
    <svg width={1080} height={1920}><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} /><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .3  0 0 0 1.2 0" /></filter><rect width="100%" height="100%" filter="url(#g)" /></svg>
  </AbsoluteFill>
);

const Fim: React.FC<{ b: Beat; t: number }> = ({ b, t }) => {
  const k = interpolate(t, [b.t0, b.t0 + 0.35], [0, 1], { ...clamp, easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  const pulsa = 1 + 0.03 * Math.sin((t - b.t0) * 6);
  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ scale: `${k * pulsa}`, rotate: '-3deg', background: '#F6C343', padding: '40px 60px', boxShadow: '0 12px 0 rgba(0,0,0,.25)', textAlign: 'center', fontFamily: 'Bowlby', color: '#1E1A16', fontSize: 76, lineHeight: 1.1, maxWidth: 900 }}>
        COMMENT <span style={{ color: '#C8423B', fontSize: 110 }}>APP</span><br />AND I'LL SEND YOU THE LINK!
      </div>
    </AbsoluteFill>
  );
};

/* ---------- composição ---------- */
export const Cartoon: React.FC<Props> = ({ plano, audio }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const estados = useMemo(() => preparar(plano), [plano]);
  const gs = useMemo(() => grupos(plano.beats), [plano]);
  let i = 0;
  plano.beats.forEach((b, k) => { if (t >= b.t0 - 0.02) i = k; });
  const b = plano.beats[i], e = estados[i];
  // início da secção atual (para a faixa amarela entrar quando a secção muda)
  let s0 = i; while (s0 > 0 && estados[s0 - 1].secao === e.secao) s0--;
  // corte seco com «pop» quando muda o lugar ou a planta
  let c0 = i; while (c0 > 0 && estados[c0 - 1].lugar === e.lugar && (plano.beats[c0 - 1].item?.nome ?? '') === (b.item?.nome ?? '')) c0--;
  const tCorte = c0 === 0 ? 0 : plano.beats[c0].t0;
  const pop = i === 0 ? interpolate(t, [0, b.t1], [1.0, 1.12], { ...clamp, easing: Easing.inOut(Easing.quad) })
    : interpolate(t, [tCorte, tCorte + 0.25], [1.08, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const treme = b.choque && t - b.t0 < 0.5 ? Math.sin(t * 70) * 10 * (1 - (t - b.t0) / 0.5) : 0;
  const cfg = b.cena === 'item' && b.item ? b.item : (plano.beats.slice(0, i + 1).reverse().find((x) => x.cena === 'item')?.item ?? plano.planta);
  const nome = cfg.nome ?? plano.artigo.planta;
  const murcha = b.cena === 'regar' ? interpolate(t, [b.t0, b.t1], [0.6, 0], clamp) : e.murcha;
  const g = gs.find((x) => t >= x.t && t < x.fim);
  const fim = b.cena === 'link';
  return (
    <AbsoluteFill style={{ background: '#1E1A16' }}>
      <AbsoluteFill style={{ scale: `${pop}`, translate: `${treme}px 0px`, transformOrigin: '50% 58%' }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920">
          <Fundo lugar={e.lugar} t={t} />
          <Adereco b={b} t={t} idx={i} />
          <g transform="translate(540 1010) scale(1.05)"><Planta cfg={cfg} t={t} humor={fim ? 'feliz' : e.humor} murcha={fim ? 0 : murcha} nome={nome} fala={t >= b.t0 && t <= b.t1} abre={abertura(b, plano.beats[i + 1], t)} /></g>
        </svg>
      </AbsoluteFill>
      {!fim && <Topo e={e} t={t} t0Secao={s0 === 0 ? 0 : plano.beats[s0].t0} tema={s0 === 0} />}
      {b.carimbo && <Carimbo txt={b.carimbo} desde={b.t0 + 0.4} t={t} />}
      {fim ? <Fim b={b} t={t} /> : g && <Legenda g={g} t={t} />}
      <Grao />
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
