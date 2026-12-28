// O estilo «ilustrado»: cada fala é um quadro desenhado de propósito para ela (cenário, luz,
// planta, gesto), com a câmara sempre a mexer, e a legenda em cima, palavra a palavra.
// As cenas de cada vídeo vivem num ficheiro próprio (cenas/<endereco>.tsx).
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { loadFont } from '@remotion/fonts';
import type { BeatEdu, PropsEdu } from '../explica/tipos';
import { Defs, cl, mo, pr } from './arte';
import { CENAS_COUVE } from './cenas/red-cabbage-microgreens-vitamin-c';

loadFont({ family: 'Jakarta', url: staticFile('fontes/plus-jakarta-sans-latin-500-normal.woff2'), weight: '500' });
loadFont({ family: 'Jakarta', url: staticFile('fontes/plus-jakarta-sans-latin-800-normal.woff2'), weight: '800' });

export type PropsCena = { b: BeatEdu; t: number; w: (palavra: string, n?: number) => number };
export const CENAS: Record<string, React.FC<PropsCena>[]> = { 'red-cabbage-microgreens-vitamin-c': CENAS_COUVE };

const limpa = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const quando = (b: BeatEdu) => (p: string, n = 0) => b.palavras.filter(([x]) => limpa(x) === limpa(p))[n]?.[1] ?? b.t0;

/* ---------- legenda: blocos de até 6 palavras; a dita a branco, as já ditas esbatidas ---------- */
type Bloco = { ws: { p: string; t: number; en: boolean }[]; t: number; fim: number };
const blocos = (B: BeatEdu[]): Bloco[] => {
  const out: Bloco[] = [];
  B.forEach((b) => {
    const en = new Set((b.enfase ?? []).map(limpa));
    let frase: Bloco['ws'] = [];
    // cada frase parte-se em blocos equilibrados: de preferência numa vírgula ou antes de uma
    // palavra de ligação, nunca a seguir a um artigo nem no meio de «vitamin C»
    const parte = () => {
      const n = frase.length; if (!n) return;
      const custo = [0], de = [0];
      for (let j = 1; j <= n; j++) { custo[j] = Infinity; de[j] = 0; for (let i = Math.max(0, j - 7); i < j; i++) {
        const u = frase[j - 1].p, s = frase[j]?.p ?? '';
        const c = custo[i] + 1 + Math.pow(j - i - 5, 2) * 0.35 + (j === n ? 0 : /,$/.test(u) ? -2 : /^(and|or|from|on|to|with|than|for|even|above|just)$/i.test(s) ? -0.6 : 0.6) + (j < n && /^(a|an|the|in|of|to|vitamin|your|and|or|from|for|with)$/i.test(u) ? 4 : 0);
        if (c < custo[j]) { custo[j] = c; de[j] = i; } } }
      const cortes: number[] = []; for (let j = n; j > 0; j = de[j]) cortes.unshift(j);
      let i = 0; cortes.forEach((j) => { const ws = frase.slice(i, j); out.push({ ws, t: ws[0].t, fim: 0 }); i = j; });
      frase = [];
    };
    b.palavras.forEach(([p, t]) => { frase.push({ p, t, en: en.has(limpa(p)) }); if (/[.!?]$/.test(p)) parte(); });
    parte();
    out[out.length - 1].fim = b.t1 + 0.35;
  });
  out.forEach((g, i) => { if (!g.fim) g.fim = out[i + 1].t; });
  return out;
};
const Legenda: React.FC<{ g: Bloco; t: number }> = ({ g, t }) => (
  <div style={{ position: 'absolute', top: 262, left: 90, right: 90, textAlign: 'center', fontFamily: 'Jakarta', fontSize: 70, lineHeight: 1.26, letterSpacing: -1.2, opacity: cl((g.fim - t) / 0.12) }}>
    {g.ws.map((w, i) => {
      const dita = t >= w.t - 0.04, atual = dita && (i === g.ws.length - 1 || t < g.ws[i + 1].t - 0.04), k = mo(t, w.t - 0.04, 0.22);
      return (
        <React.Fragment key={i}>
          <span style={{ position: 'relative', display: 'inline-block', opacity: dita ? 1 : 0, translate: `0 ${(1 - k) * 14}px`, fontWeight: 800, color: w.en ? '#3A1430' : atual ? '#fff' : 'rgba(255,255,255,.62)', textShadow: w.en ? 'none' : '0 3px 16px rgba(20,6,26,.55)', padding: w.en ? '0 18px' : 0 }}>
            {w.en && <span style={{ position: 'absolute', inset: '6px 0 2px', background: '#FFC94D', borderRadius: 18, zIndex: -1, scale: `${k} 1`, transformOrigin: '0 50%', rotate: '-1.2deg' }} />}
            {w.p}
          </span>{' '}
        </React.Fragment>
      );
    })}
  </div>
);

export const Ilustra: React.FC<PropsEdu> = ({ plano, audio }) => {
  const frame = useCurrentFrame(); const { fps } = useVideoConfig(); const t = frame / fps;
  const B = plano.beats; const gs = useMemo(() => blocos(B), [B]);
  const cenas = CENAS[plano.endereco ?? ''] ?? [];
  // o corte cai a meio da pausa entre falas
  const ini = (i: number) => (i === 0 ? 0 : B[i].t0 - 0.38);
  let i = 0; B.forEach((_, k) => { if (t >= ini(k)) i = k; });
  const D = 0.36, k = i === 0 ? 1 : pr(t, ini(i), D);
  const quadro = (j: number, tr: string, op: number) => {
    const C = cenas[j]; if (!C) return null;
    return <g key={j} opacity={op} transform={`translate(540 960) ${tr} translate(-540 -960)`}><C b={B[j]} t={t} w={quando(B[j])} /></g>;
  };
  const g = gs.find((x) => t >= x.t - 0.05 && t < x.fim);
  return (
    <AbsoluteFill style={{ background: '#1D0B26' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <Defs />
        {k < 1 && quadro(i - 1, `scale(${1 + 0.35 * k})`, 1)}
        {quadro(i, `scale(${0.86 + 0.14 * k})`, k)}
        <rect width={1080} height={760} fill="url(#escTopo)" />
      </svg>
      <div style={{ position: 'absolute', inset: 0, isolation: 'isolate' }}>{g && <Legenda g={g} t={t} />}</div>
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};
