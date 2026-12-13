// A planta-personagem: vaso com cara (olhos com pálpebras e reflexos, boca com sílabas),
// fita vermelha com o nome, e folhas que baloiçam. Desenhada à volta de (0,0) = boca do vaso.
import React from 'react';
import type { PlantaCfg } from './tipos';

export type Humor = 'normal' | 'triste' | 'choque' | 'feliz';
const VASOS: Record<string, string> = { azul: '#3C7A93', rosa: '#DE7C85', lilas: '#9A8FC4', terracota: '#C8673A', creme: '#EADFC8', verde: '#5E7A55' };
const FLORES: Record<string, string> = { vermelho: '#D9364B', rosa: '#E86A8C', branco: '#F6F1E7', roxo: '#8E6CC2', amarelo: '#F2C230', laranja: '#EE8A49' };
const VERDE = ['#2F6B35', '#3E8443', '#56A04F', '#6DB55E'];
const DOENTE = '#B59A3A';
const mix = (a: string, b: string, k: number) => {
  const p = (h: string) => { const x = h.length === 4 ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h; return [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16)); };
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('');
};

const Folhas: React.FC<{ cfg: PlantaCfg; t: number; murcha: number }> = ({ cfg, t, murcha }) => {
  const cor = (i: number) => mix(VERDE[i % 4], DOENTE, murcha * 0.8);
  const flor = cfg.corFlor ? FLORES[cfg.corFlor] ?? '#E86A8C' : null;
  const sway = (i: number, amp = 3) => Math.sin(t * 1.6 + i * 1.3) * amp;
  switch (cfg.forma) {
    case 'espada':
      return (
        <g>
          {[-60, -36, -12, 12, 36, 60, -84, 84].map((a, i) => {
            const h = [330, 420, 470, 460, 410, 340, 250, 260][i];
            const ang = a * 0.5 + sway(i, 2) + murcha * Math.sign(a || 1) * 22;
            return (
              <g key={i} transform={`translate(${a * 1.1},0) rotate(${ang})`}>
                <path d={`M-26 0 C-34 ${-h * 0.5} -14 ${-h * 0.85} 0 ${-h} C14 ${-h * 0.85} 34 ${-h * 0.5} 26 0 Z`} fill={cor(i)} />
                <path d={`M-22 -6 C-30 ${-h * 0.5} -12 ${-h * 0.84} 0 ${-h + 8}`} stroke="#D8C25A" strokeWidth={6} fill="none" />
                {[1, 2, 3, 4].map((k) => <path key={k} d={`M-14 ${(-h * k) / 5.2} q14 -12 28 0`} stroke={mix(cor(i), '#000', 0.25)} strokeWidth={5} fill="none" />)}
              </g>
            );
          })}
        </g>
      );
    case 'palmeira':
      return (
        <g>
          {[-62, -40, -18, 4, 26, 48, 70].map((a, i) => {
            const L = [360, 440, 480, 470, 450, 400, 340][i];
            const ang = a + sway(i, 3) + murcha * Math.sign(a || 1) * 20;
            return (
              <g key={i} transform={`rotate(${ang})`}>
                <path d={`M0 0 Q ${L * 0.15} ${-L * 0.6} ${L * 0.45} ${-L * 0.95 + murcha * 160}`} stroke={cor(0)} strokeWidth={9} fill="none" />
                {Array.from({ length: 9 }, (_, k) => {
                  const u = 0.2 + k * 0.09;
                  const x = 2 * (1 - u) * u * L * 0.15 + u * u * L * 0.45, y = 2 * (1 - u) * u * -L * 0.6 + u * u * (-L * 0.95 + murcha * 160);
                  return [-1, 1].map((s) => (
                    <ellipse key={`${k}${s}`} cx={x + s * 34} cy={y + 18 + murcha * 20} rx={46 * (1 - u * 0.4)} ry={11} fill={cor(k + (s > 0 ? 1 : 2))} transform={`rotate(${s * (35 + murcha * 30)} ${x} ${y})`} />
                  ));
                })}
              </g>
            );
          })}
        </g>
      );
    case 'cato':
      return (
        <g transform={`rotate(${sway(0, 1) + murcha * 8})`}>
          <path d="M-90 0 C-96 -260 -64 -360 0 -360 C64 -360 96 -260 90 0 Z" fill={cor(2)} />
          <path d="M80 -170 C130 -170 150 -200 150 -260 C150 -296 112 -296 112 -262 L112 -214 L82 -210 Z" fill={cor(2)} />
          <path d="M-80 -120 C-120 -120 -140 -146 -140 -190 C-140 -220 -108 -220 -108 -192 L-108 -158 L-82 -156 Z" fill={cor(2)} />
          {[-50, -18, 18, 50].map((o) => <path key={o} d={`M${o} -336 Q${o * 1.15} -170 ${o * 1.1} -10`} stroke={cor(0)} strokeWidth={6} fill="none" />)}
          {flor && <circle cx={0} cy={-366} r={26} fill={flor} />}
        </g>
      );
    case 'arvore':
      return (
        <g transform={`rotate(${sway(0, 1) + murcha * 5})`}>
          <rect x={-20} y={-80} width={40} height={84} fill="#6B4A30" />
          {[[-170, -70], [-140, -190], [-110, -300], [-78, -400]].map(([w0, y], i) => (
            <path key={i} d={`M${w0} ${y} L0 ${y - 190} L${-w0} ${y} Z`} fill={cor(i)} />
          ))}
        </g>
      );
    default: // folhagem e flor
      return (
        <g>
          {[-70, -48, -26, -6, 14, 34, 56, 76, -88, 92].map((a, i) => {
            const L = [300, 380, 430, 460, 450, 420, 370, 300, 220, 230][i];
            const ang = a * 0.75 + sway(i, 3) + murcha * Math.sign(a || 1) * 34;
            return (
              <g key={i} transform={`rotate(${ang})`}>
                <path d={`M0 0 Q ${8} ${-L * 0.5} 0 ${-L + 60}`} stroke={mix('#2F6B35', DOENTE, murcha)} strokeWidth={8} fill="none" />
                <g transform={`translate(0 ${-L + 70}) rotate(${murcha * 70 * Math.sign(a || 1)})`}>
                  <path d="M0 0 C70 -20 66 -140 0 -190 C-66 -140 -70 -20 0 0 Z" fill={cor(i)} />
                  <path d="M0 -8 L0 -170" stroke={mix(cor(i), '#fff', 0.35)} strokeWidth={5} />
                  {flor && i % 3 === 0 && <circle cx={0} cy={-200} r={30} fill={flor} />}
                </g>
              </g>
            );
          })}
        </g>
      );
  }
};

// pestanejar determinístico, com intervalos irregulares (2,3–4,6 s) e pestanejo duplo de vez em quando
const piscar = (t: number) => {
  let c = 0.4, k = 0;
  while (c < t + 1) {
    for (const d of k % 4 === 2 ? [0, 0.28] : [0]) {
      const u = (t - c - d) / 0.16;
      if (u >= 0 && u <= 1) return Math.sin(u * Math.PI);
    }
    k++; c += 2.3 + ((k * 7919) % 23) / 10;
  }
  return 0;
};

// A cara: olhos grandes e brilhantes (íris verde, dois reflexos), pálpebras da cor do vaso
// que descem de verdade, sobrancelhas que mudam com o humor, bochechas, e uma boca com
// lábio, dentes e língua que abre ao ritmo das sílabas (vem de `abre`, 0–1).
const Cara: React.FC<{ t: number; humor: Humor; abre: number; fala: boolean; pele: string }> = ({ t, humor, abre, fala, pele }) => {
  const pisca = piscar(t);
  const choque = humor === 'choque', triste = humor === 'triste', feliz = humor === 'feliz';
  // olhar: de vez em quando espreita para o lado; a falar olha para nós
  const espreita = fala ? 0 : Math.sin(t * 0.9) > 0.75 ? Math.sign(Math.sin(t * 0.37)) * 7 : 0;
  const ox = espreita + Math.sin(t * 1.7) * 1.2, oy = triste ? 7 : choque ? -2 : 1;
  const R = choque ? 37 : 32;                       // raio do olho
  const pal = Math.max(pisca, triste ? 0.42 : feliz && !fala ? 0.12 : 0.04); // pálpebra de cima (0 aberto, 1 fechado)
  const baixo = feliz ? 0.1 : 0;                   // pálpebra de baixo (sorriso nos olhos)
  const lidCor = mix(pele, '#000', 0.12), lab = '#3A1418';
  const sobe = choque ? -20 : feliz ? -7 : 0;
  const olho = (x: number, lado: 1 | -1) => {
    const id = `o${lado}`;
    const ang = triste ? -lado * 14 : 0;            // pálpebra descaída para fora quando triste
    return (
      <g key={x} transform={`translate(${x} 0)`}>
        <clipPath id={id}><ellipse cx={0} cy={0} rx={R * 0.92} ry={R * 1.08} /></clipPath>
        <ellipse cx={0} cy={3} rx={R * 0.92 + 5} ry={R * 1.08 + 5} fill="#000" opacity={pal > 0.8 ? 0 : 0.12} />
        <g clipPath={`url(#${id})`} opacity={pal > 0.8 ? 0 : 1}>
          <ellipse cx={0} cy={0} rx={R * 0.92} ry={R * 1.08} fill="#FFFDF8" />
          <circle cx={ox} cy={oy + 4} r={R * 0.62} fill="url(#iris)" />
          <circle cx={ox} cy={oy + 4} r={R * (choque ? 0.24 : 0.34)} fill="#120C0A" />
          <circle cx={ox + R * 0.2} cy={oy - R * 0.18} r={R * 0.19} fill="#fff" />
          <circle cx={ox - R * 0.22} cy={oy + R * 0.3} r={R * 0.08} fill="#fff" opacity={0.85} />
          {/* pálpebra de cima */}
          <g transform={`rotate(${ang})`}>
            <rect x={-R * 1.3} y={-R * 1.3 - 2} width={R * 2.6} height={R * 2.6 * pal + 2} fill={lidCor} />
            <path d={`M${-R * 1.1} ${-R * 1.3 + R * 2.6 * pal} L${R * 1.1} ${-R * 1.3 + R * 2.6 * pal}`} stroke={lab} strokeWidth={5} />
          </g>
          {/* pálpebra de baixo */}
          {baixo > 0 && <path d={`M${-R * 1.2} ${R * 1.2} L${-R * 1.2} ${R * (1.08 - baixo * 2)} Q0 ${R * (0.6 - baixo * 2)} ${R * 1.2} ${R * (1.08 - baixo * 2)} L${R * 1.2} ${R * 1.2} Z`} fill={lidCor} />}
        </g>
        {/* contorno e pestanas */}
        <ellipse cx={0} cy={0} rx={R * 0.92} ry={R * 1.08} fill="none" stroke={lab} strokeWidth={4.5} opacity={Math.min(1, Math.max(0, (0.92 - pal) / 0.25))} />
        {pal > 0.8 && <path d={`M${-R * 0.95} ${R * 0.15} Q0 ${R * 0.75} ${R * 0.95} ${R * 0.15}`} stroke={lab} strokeWidth={6} fill="none" strokeLinecap="round" />}
        {pal < 0.5 && [0, 1].map((k) => <path key={k} d={`M${lado * R * (0.55 + k * 0.25)} ${-R * (0.88 - k * 0.3)} l${lado * 12} ${-10 + k * 4}`} stroke={lab} strokeWidth={5} strokeLinecap="round" />)}
        {/* sobrancelha */}
        <path d={`M${-R * 0.75} 0 Q0 ${-14 - (feliz ? 6 : 0)} ${R * 0.75} 0`} stroke={lab} strokeWidth={9} fill="none" strokeLinecap="round"
          transform={`translate(0 ${-R * 1.45 + sobe}) rotate(${triste ? -lado * 16 : humor === 'normal' && fala ? Math.sin(t * 3) * 3 * lado : 0})`} />
      </g>
    );
  };
  // boca: largura e abertura seguem as sílabas; o sorriso curva os cantos
  const sorri = feliz ? 16 : triste ? -12 : choque ? -2 : 6;
  const k = fala ? abre : choque ? 0.75 : feliz ? 0.35 : 0;
  const w = 44 - k * 10 + (feliz ? 8 : 0), h = 8 + k * 40;
  const topo = `M${-w} ${-sorri} Q0 ${-sorri * 0.2 - h * 0.18 + 4} ${w} ${-sorri}`;
  const fundo = `Q0 ${h + sorri * 0.6} ${-w} ${-sorri}`;
  return (
    <g>
      <defs>
        <radialGradient id="iris" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#7FC46A" /><stop offset="0.55" stopColor="#3E8E4F" /><stop offset="1" stopColor="#1D4A28" /></radialGradient>
      </defs>
      {olho(-60, -1)}
      {olho(60, 1)}
      {[-108, 108].map((x) => <ellipse key={x} cx={x} cy={44} rx={24} ry={13} fill="#F28C8C" opacity={feliz || fala ? 0.55 : 0.32} />)}
      <g transform="translate(0 66)">
        {k < 0.06 ? (
          <path d={`M${-w} ${-sorri} Q0 ${sorri * 1.1 + 6} ${w} ${-sorri}`} stroke={lab} strokeWidth={8} fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <clipPath id="boca"><path d={`${topo} ${fundo} Z`} /></clipPath>
            <path d={`${topo} ${fundo} Z`} fill="#5C1A22" />
            <g clipPath="url(#boca)">
              <rect x={-w} y={-sorri - 30} width={w * 2} height={28 + Math.min(12, h * 0.25)} rx={6} fill="#FFF8EE" />
              <ellipse cx={0} cy={h * 0.75 + sorri * 0.3} rx={w * 0.62} ry={h * 0.42 + 4} fill="#E8737A" />
            </g>
            <path d={`${topo} ${fundo} Z`} fill="none" stroke={lab} strokeWidth={6} strokeLinejoin="round" />
          </g>
        )}
      </g>
      {triste && !fala && <path d={`M70 ${30 + ((t * 40) % 60)} q8 14 0 20 q-8 -6 0 -20 Z`} fill="#7CC6E8" opacity={1 - ((t * 40) % 60) / 60} />}
    </g>
  );
};

export const Planta: React.FC<{ cfg: PlantaCfg; t: number; humor: Humor; murcha: number; nome?: string; fala?: boolean; abre?: number; semCara?: boolean }> = ({ cfg, t, humor, murcha, nome, fala = false, abre = 0, semCara = false }) => {
  const cor = VASOS[cfg.vaso ?? 'terracota'] ?? VASOS.terracota;
  const respira = 1 + Math.sin(t * 2.2) * 0.012;
  return (
    <g>
      <g transform={`scale(1 ${respira})`}>
        <Folhas cfg={cfg} t={t} murcha={murcha} />
      </g>
      {/* vaso */}
      <path d="M-190 -10 L190 -10 L150 300 Q0 316 -150 300 Z" fill={cor} />
      <rect x={-210} y={-40} width={420} height={64} rx={14} fill={mix(cor, '#000', 0.15)} />
      <path d="M-190 24 L190 24 L186 54 L-186 54 Z" fill="#000" opacity={0.12} />
      {!semCara && <g transform="translate(0 116) scale(1.12)"><Cara t={t} humor={humor} fala={fala} abre={abre} pele={cor} /></g>}
      {nome && (
        <g transform="translate(0 262)">
          <path d="M-170 -30 L170 -30 L150 0 L170 30 L-170 30 L-150 0 Z" fill="#C8423B" />
          <text x={0} y={14} textAnchor="middle" fontFamily="Bowlby" fontSize={38} fill="#fff">{nome.toUpperCase()}</text>
        </g>
      )}
    </g>
  );
};
