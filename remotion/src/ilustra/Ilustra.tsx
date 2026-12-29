// O estilo «ilustrado»: cada fala é um quadro desenhado de propósito para ela (cenário, luz,
// planta, gesto), com a câmara sempre a mexer, e a legenda em cima, palavra a palavra.
// As cenas de cada vídeo vivem num ficheiro próprio, cenas/<endereco>.tsx, que exporta por omissão
// a lista delas (uma por fala). Basta o ficheiro existir: é apanhado sozinho.
import React, { useMemo } from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { loadFont } from '@remotion/fonts';
import type { BeatEdu, PlanoEdu, PropsEdu } from '../explica/tipos';
import { Defs, Etiqueta, cl, mo, pr } from './arte';
import { cenaAuto, type PlanoArtigo, type PlantaPropria } from './artigo';
import type { Cena } from './palco';

loadFont({ family: 'Jakarta', url: staticFile('fontes/plus-jakarta-sans-latin-500-normal.woff2'), weight: '500' });
loadFont({ family: 'Jakarta', url: staticFile('fontes/plus-jakarta-sans-latin-800-normal.woff2'), weight: '800' });

// @ts-expect-error require.context é do empacotador (webpack/rspack)
const ficheiros = require.context('./cenas', false, /\.tsx$/) as { keys: () => string[]; (k: string): { default: (Cena | null)[]; planta?: PlantaPropria } };
export const CENAS = Object.fromEntries(ficheiros.keys().map((k) => [k.replace(/^.*\/|\.tsx$/g, ''), ficheiros(k)]));

/* as cenas de um plano: as do seu ficheiro. Nos vídeos dos artigos, onde não houver (null) entra o
   quadro automático da "cena" do plano, com a planta desenhada no ficheiro, se a exportar («planta») */
const cenasDe = (plano: PlanoEdu): Cena[] => {
  const a = plano as unknown as PlanoArtigo, B = plano.beats;
  if (!a.artigo) {
    const cenas = CENAS[plano.endereco ?? '']?.default ?? [];
    // sem uma cena por fala o vídeo sairia com buracos: falha, e o fluxo usa o estilo de reserva
    if (cenas.length !== B.length || cenas.some((c) => !c)) throw new Error(`cenas/${plano.endereco}.tsx tem ${cenas.length} cenas e o plano tem ${B.length} falas`);
    return cenas as Cena[];
  }
  const nome = `artigo-${a.artigo.endereco}`, m = CENAS[a.estilo === 'cartoon' ? `${nome}-planta` : nome], planta = m?.planta ?? CENAS[nome]?.planta;
  if (m && m.default.length !== B.length) throw new Error(`cenas/${nome}: ${m.default.length} cenas para ${B.length} falas`);
  return B.map((_, i) => m?.default[i] ?? cenaAuto(a, i, planta));
};

const limpa = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');
const quando = (b: BeatEdu) => (p: string, n = 0) => b.palavras.filter(([x]) => limpa(x) === limpa(p))[n]?.[1] ?? b.t0;

/* ---------- legenda: blocos de até 6 palavras; a dita a branco, as já ditas esbatidas ---------- */
type Bloco = { ws: { p: string; t: number; en: boolean }[]; t: number; fim: number };
const blocos = (B: BeatEdu[], artigo = false): Bloco[] => {
  const out: Bloco[] = [];
  B.forEach((b) => {
    const en = new Set([...(b.enfase ?? []).flatMap((x) => x.split(/\s+/)), ...(b.cena === 'link' ? ['app'] : [])].map(limpa));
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
  // nos artigos: «?!» do guião lê-se «?», e as legendas não levam ponto final (regra do Miguel)
  if (artigo) out.forEach((g) => g.ws.forEach((w) => { w.p = w.p.replace(/[?!]*\?[?!]*$/, '?').replace(/\.+$/, ''); }));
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
  const B = plano.beats; const gs = useMemo(() => blocos(B, 'artigo' in plano), [B, plano]);
  const cenas = useMemo(() => cenasDe(plano), [plano]), artigo = 'artigo' in plano;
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
        {/* nos artigos, o tema do vídeo aparece logo no princípio */}
        {artigo && plano.titulo && t < (B[1]?.t0 ?? 9) && <Etiqueta x={540} y={208} k={Math.min(mo(t, 0.05), cl(((B[1]?.t0 ?? 9) - t) * 5))} tam={46} cor="#E2578F">{plano.titulo.replace(/[?!]*\?[?!]*$/, '?')}</Etiqueta>}
      </svg>
      <div style={{ position: 'absolute', inset: 0, isolation: 'isolate' }}>{g && <Legenda g={g} t={t} />}</div>
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};

/* ---------- a capa do Reel: o quadro do hook, já aberto, com a frase da capa em grande ----------
   A grelha do perfil corta a 3:4 (de y=240 a y=1680): a frase fica lá dentro. */
export const CapaIlustra: React.FC<PropsEdu> = ({ plano }) => {
  const B = plano.beats, C = cenasDe(plano)[0];
  const capa = plano.capa ?? { texto: plano.titulo };
  const dest = new Set((capa.destaque ?? '').split(/\s+/).map(limpa).filter(Boolean));
  const tam = capa.texto.length > 26 ? 122 : capa.texto.length > 18 ? 138 : 156;
  return (
    <AbsoluteFill style={{ background: '#1D0B26' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: 'absolute' }}>
        <Defs />{C && <g transform="translate(0 120)"><C b={B[0]} t={B[0].t1} w={quando(B[0])} /></g>}
        <rect width={1080} height={1250} fill="url(#escTopo)" />
      </svg>
      <div style={{ position: 'absolute', top: 290, left: 60, right: 60, textAlign: 'center', fontFamily: 'Jakarta', fontWeight: 800, fontSize: tam, lineHeight: 1.1, letterSpacing: -4, color: '#fff', textShadow: '0 6px 30px rgba(20,6,26,.6)' }}>
        {capa.texto.split(/\s+/).map((p, i) => { const d = dest.has(limpa(p)); return <React.Fragment key={i}><span style={{ display: 'inline-block', color: d ? '#3A1430' : '#fff', background: d ? '#FFC94D' : 'none', textShadow: d ? 'none' : undefined, padding: d ? '0 26px 8px' : 0, borderRadius: 30, rotate: d ? '-1.5deg' : undefined }}>{p}</span>{' '}</React.Fragment>; })}
      </div>
    </AbsoluteFill>
  );
};
