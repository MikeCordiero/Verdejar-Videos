// A planta-personagem: vaso com cara (olhos que pestanejam, boca que muda com o humor),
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

const Cara: React.FC<{ t: number; humor: Humor; fala: boolean }> = ({ t, humor, fala }) => {
  const pisca = (t % 3.4) > 3.25 ? 0.1 : 1;
  const ry = humor === 'choque' ? 30 : 24;
  const olhar = humor === 'triste' ? 8 : 0;
  // a falar: a boca abre e fecha (determinístico, sem ruído)
  const abre = fala ? 0.35 + 0.65 * Math.abs(Math.sin(t * 11) * Math.cos(t * 4.3)) : 0;
  const boca = fala ? <ellipse cx={0} cy={52} rx={30} ry={6 + 26 * abre} fill="#5A1E14" /> :
    humor === 'feliz' ? <path d="M-46 40 Q0 90 46 40 Z" fill="#5A1E14" /> :
    humor === 'triste' ? <path d="M-30 64 Q0 36 30 64" stroke="#2B1A12" strokeWidth={8} fill="none" strokeLinecap="round" /> :
    humor === 'choque' ? <ellipse cx={0} cy={56} rx={20} ry={26} fill="#5A1E14" /> :
    <path d="M-30 44 Q0 70 30 44" stroke="#2B1A12" strokeWidth={8} fill="none" strokeLinecap="round" />;
  return (
    <g>
      {[-52, 52].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={0} rx={24} ry={ry * pisca} fill="#fff" />
          <ellipse cx={x + 4} cy={4 + olhar} rx={12} ry={14 * pisca} fill="#1E1410" />
          {humor === 'triste' && <path d={`M${x - 26} ${-30} L${x + 26} ${x < 0 ? -20 : -40}`} stroke="#2B1A12" strokeWidth={7} strokeLinecap="round" transform={x > 0 ? `scale(-1 1) translate(${-2 * x} 0)` : undefined} />}
        </g>
      ))}
      {humor === 'feliz' && [-92, 92].map((x) => <ellipse key={x} cx={x} cy={34} rx={20} ry={11} fill="#F08A8A" opacity={0.7} />)}
      {boca}
    </g>
  );
};

export const Planta: React.FC<{ cfg: PlantaCfg; t: number; humor: Humor; murcha: number; nome?: string; fala?: boolean }> = ({ cfg, t, humor, murcha, nome, fala = false }) => {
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
      <g transform="translate(0 130)"><Cara t={t} humor={humor} fala={fala} /></g>
      {nome && (
        <g transform="translate(0 262)">
          <path d="M-170 -30 L170 -30 L150 0 L170 30 L-170 30 L-150 0 Z" fill="#C8423B" />
          <text x={0} y={14} textAnchor="middle" fontFamily="Bowlby" fontSize={38} fill="#fff">{nome.toUpperCase()}</text>
        </g>
      )}
    </g>
  );
};
