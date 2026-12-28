// O palco do estilo «ilustrado»: a câmara, os cenários prontos e os elementos que se repetem de
// vídeo para vídeo (painéis de resumo, medalhões, guardar, seguir). As peças soltas estão em
// arte.tsx (rebentos, mãos, tesoura, janela, gata…) e em plantas.tsx (plantas, caras, pessoa).
import React from 'react';
import type { BeatEdu } from '../explica/tipos';
import { Cortina, Etiqueta, Janela, Tampo, cl, lerp, mo } from './arte';

// b: a fala; t: segundos desde o início do vídeo; w('palavra', n): quando a palavra é dita
export type PropsCena = { b: BeatEdu; t: number; w: (palavra: string, n?: number) => number };
export type Cena = React.FC<PropsCena>;

/* câmara: de (x,y,z) a (x,y,z), o ponto olhado fica no centro do quadro útil (540, 1010) */
export const Cam: React.FC<{ de: [number, number, number]; a: [number, number, number]; k: number; t: number; children: React.ReactNode }> = ({ de, a, k, t, children }) => {
  const x = lerp(de[0], a[0], k) + Math.sin(t * 0.5) * 5, y = lerp(de[1], a[1], k) + Math.sin(t * 0.37) * 5, z = lerp(de[2], a[2], k);
  return <g transform={`translate(540 1010) scale(${z}) translate(${-x} ${-y})`}>{children}</g>;
};
export const Fundo: React.FC<{ id: string; c: [string, string, string]; cy?: number }> = ({ id, c, cy = 0.55 }) => (
  <g><defs><radialGradient id={id} cx=".5" cy={cy} r=".75"><stop offset="0" stopColor={c[0]} /><stop offset=".55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient></defs><rect x={-400} y={-400} width={1880} height={2720} fill={`url(#${id})`} /></g>
);
export const Mesa: React.FC<{ modo: 'sol' | 'neve' | 'tarde'; t: number; cor: [string, string, string]; parede: string }> = ({ modo, t, cor, parede }) => (
  <g><rect x={-400} y={-400} width={1880} height={2720} fill={parede} /><Janela modo={modo} t={t} /><Cortina lado={1} t={t} cor={cor} /><Cortina lado={-1} t={t + 2} cor={cor} />
    <rect x={-300} y={1244} width={1680} height={90} fill="url(#caixilho)" stroke="#A78A66" strokeWidth={3} /><Tampo y={1326} /></g>
);
export const DAMASCO: [string, string, string] = ['#F6B184', '#EC9A6C', '#B8623F'], AMEIXA: [string, string, string] = ['#7C3F7D', '#68316B', '#3E1845'];

/* azulejo da bancada */
export const Azulejo: React.FC<{ a: string; b: string; junta: string }> = ({ a, b, junta }) => (
  <g><rect x={-400} y={-400} width={1880} height={2720} fill={junta} />{Array.from({ length: 10 * 11 }, (_, i) => { const c = i % 10, l = Math.floor(i / 10); return <rect key={i} x={-270 + c * 162} y={-120 + l * 162} width={154} height={154} rx={9} fill={(c + l) % 2 ? a : b} />; })}<rect x={-400} y={-400} width={1880} height={2720} fill="url(#luz)" opacity={0.3} /></g>
);


/* um dos painéis do resumo (i = 0, 1, 2): entra de lado quando a voz chega a «em» */
export const Painel: React.FC<{ i: number; t: number; em: number; cor: string; txt: string; children: React.ReactNode }> = ({ i, t, em, cor, txt, children }) => {
  const k = mo(t, em - 0.25, 0.5), y = 540 + i * 345;
  return (
    <g transform={`translate(${(1 - cl(k, 0, 1.1)) * (i % 2 ? -1100 : 1100)} 0)`}><defs><clipPath id={`p${i}`}><rect x={70} y={y} width={940} height={318} rx={44} /></clipPath></defs>
      <g clipPath={`url(#p${i})`}><rect x={70} y={y} width={940} height={318} fill={cor} /><circle cx={330} cy={y + 150} r={330} fill="url(#luz)" opacity={0.45} /><g transform={`translate(330 ${y + 200})`}>{children}</g></g>
      <rect x={70} y={y} width={940} height={318} rx={44} fill="none" stroke="#FFF3D6" strokeWidth={8} />
      <circle cx={130} cy={y + 60} r={42} fill="#FFC94D" /><text x={130} y={y + 77} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={48} fill="#3A1430">{i + 1}</text>
      {txt.split('|').map((l, q, a) => <text key={q} x={625} y={y + 178 + (q - (a.length - 1) / 2) * 66} fontFamily="Jakarta" fontWeight={800} fontSize={58} letterSpacing={-1} fill="#fff">{l}</text>)}
    </g>
  );
};

/* um medalhão redondo com um desenho (raio útil ~90) e o nome por baixo */
export const Medalhao: React.FC<{ x: number; y: number; t: number; em: number; rotulo?: string; cor: string; s?: number; children: React.ReactNode }> = ({ x, y, t, em, rotulo, cor, s = 1, children }) => {
  const k = mo(t, em - 0.15, 0.55) * s;
  return k <= 0 ? null : (
    <g transform={`translate(${x} ${y + Math.sin(t * 1.8 + x) * 7}) scale(${k})`}><circle r={150} fill="url(#halo)" opacity={0.8} /><circle r={116} fill="#FFF7E6" /><circle r={102} fill={cor} />{children}{rotulo && <Etiqueta x={0} y={138} k={1} tam={36}>{rotulo}</Etiqueta>}</g>
  );
};

/* o fim: guardar (ou enviar) e o botão «Follow», tocado quando a voz diz «follow» */
export const Guardar: React.FC<{ x: number; y: number; t: number; em: number; tipo?: 'guardar' | 'enviar' }> = ({ x, y, t, em, tipo = 'guardar' }) => (
  <g transform={`translate(${x} ${y}) scale(${mo(t, em - 0.1, 0.5)})`}><circle r={150} fill="url(#halo)" />
    {tipo === 'guardar' ? <path d="M-54 -78 H54 V82 L0 38 L-54 82 Z" fill="#FFC94D" stroke="#fff" strokeWidth={13} strokeLinejoin="round" />
      : <g transform={`rotate(${Math.sin(t * 3) * 5})`} strokeLinejoin="round"><path d="M-92 -8 L92 -76 L28 88 L-10 24 Z" fill="#FFC94D" stroke="#fff" strokeWidth={13} /><path d="M92 -76 L-10 24 L-14 74 L14 48" fill="#E89A1C" stroke="#fff" strokeWidth={9} /></g>}
  </g>
);
export const Seguir: React.FC<{ t: number; em: number; x?: number; y?: number }> = ({ t, em, x = 540, y = 1640 }) => {
  const f = mo(t, em - 0.75, 0.5), toque = em + 0.25, seg = t > toque, ap = 1 - 0.1 * cl(1 - Math.abs(t - toque) * 7);
  return <g transform={`translate(${x} ${y}) scale(${f * ap})`}><rect x={-240} y={-68} width={480} height={136} rx={68} fill={seg ? '#2F9A5B' : '#E2578F'} stroke="#fff" strokeWidth={9} /><text textAnchor="middle" y={22} fontFamily="Jakarta" fontWeight={800} fontSize={62} fill="#fff">{seg ? 'Following' : 'Follow'}</text></g>;
};
/* uma ficha redonda com uma fórmula ou palavra curta (NO₃, Fe, K): para compostos que viajam */
export const Ficha: React.FC<{ x: number; y: number; k?: number; r?: number; cor: string; borda?: string; tinta?: string; children: string }> = ({ x, y, k = 1, r = 44, cor, borda = '#fff', tinta = '#fff', children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><circle r={r * 1.7} fill="url(#luz)" opacity={0.35} /><circle r={r} fill={cor} stroke={borda} strokeWidth={r * 0.1} /><ellipse cx={-r * 0.34} cy={-r * 0.5} rx={r * 0.26} ry={r * 0.13} fill="#fff" opacity={0.7} transform={`rotate(-30 ${-r * 0.34} ${-r * 0.5})`} /><text textAnchor="middle" y={r * 0.26} fontFamily="Jakarta" fontWeight={800} fontSize={r * (children.length > 2 ? 0.7 : 0.86)} fill={tinta}>{children}</text></g>
);
