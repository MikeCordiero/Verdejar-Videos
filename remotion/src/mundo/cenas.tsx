// As cenas do mundo. Cada uma diz para onde a câmara olha (foco) e a que distância (dist).
import React, { useMemo } from 'react';
import { Bl, Cubos, Olhos, Pessoa, Planta3D, usarForma, type Aparencia, type V3 } from './pecas';
import type { Plano3D } from './tipos';

export type CtxCena = { t: number; u: number; k: number; d: Plano3D; a: Aparencia; planta: string }; // u: segundos do plano; k: 0 a 1 ao longo dele
type Def = { foco: V3; dist: number; ceu: [string, string]; escuro?: boolean; C: React.FC<CtxCena> };
const mist = (a: number, b: number, k: number) => a + (b - a) * k;
const suave = (k: number) => { const x = Math.max(0, Math.min(1, k)); return x * x * (3 - 2 * x); };

const Chao: React.FC<{ c: string; c2?: string; y?: number }> = ({ c, c2, y = 0 }) => (
  <group position={[0, y, 0]}><Bl s={[40, 0.4, 40]} p={[0, -0.2, 0]} c={c} raio={0.01} rug={0.9} />{c2 && Array.from({ length: 11 }, (_, i) => <Bl key={i} s={[0.05, 0.02, 40]} p={[i * 1.8 - 9, 0.005, 0]} c={c2} raio={0.005} rug={0.9} />)}</group>
);
const Quarto: React.FC<{ parede: string; chao: string; risco: string; janela?: V3; children?: React.ReactNode }> = ({ parede, chao, risco, janela, children }) => (
  <group><Chao c={chao} c2={risco} /><Bl s={[26, 14, 0.4]} p={[0, 7, -3.6]} c={parede} raio={0.01} rug={0.95} /><Bl s={[26, 0.4, 0.2]} p={[0, 0.2, -3.35]} c="#FFF7EA" raio={0.02} />
    {janela && <group position={janela}><Bl s={[3.5, 3.7, 0.2]} c="#FFF7EA" /><Bl s={[3.1, 3.3, 0.22]} p={[0, 0, 0.02]} c="#A9DCF5" brilho={0.45} /><Bl s={[0.14, 3.3, 0.26]} p={[0, 0, 0.04]} c="#FFF7EA" /><Bl s={[3.1, 0.14, 0.26]} p={[0, 0, 0.04]} c="#FFF7EA" /><Bl s={[0.8, 0.8, 0.1]} p={[0.8, 0.85, 0.12]} c="#FFD34E" brilho={0.9} raio={0.2} /></group>}
    {children}</group>
);
const Mesa: React.FC<{ c?: string; w?: number }> = ({ c = '#C98B55', w = 6 }) => <group><Bl s={[w, 0.25, 2.5]} p={[0, 1.75, 1.5]} c={c} />{[[-1, 0.5], [1, 0.5], [-1, 2.5], [1, 2.5]].map(([x, z], i) => <Bl key={i} s={[0.28, 1.65, 0.28]} p={[x * (w / 2 - 0.3), 0.82, z]} c="#9C6536" />)}</group>;

const Heroi: React.FC<CtxCena> = ({ t, a, planta }) => (
  <Quarto parede="#8FD0C4" chao="#E3B27A" risco="#CC9A62" janela={[-3.9, 5, -3.35]}>
    <Bl s={[2.6, 0.22, 0.9]} p={[4, 4.4, -2.9]} c="#9C6536" />{[['#E8573F', 1], ['#F5C433', 0.8], ['#4C6FD1', 1.1], ['#7A55C7', 0.9]].map(([c, h], i) => <Bl key={i} s={[0.34, h as number, 0.6]} p={[3.1 + i * 0.4, 4.52 + (h as number) / 2, -2.9]} c={c as string} />)}
    <group position={[-0.75, 0, 0]} rotation={[0, 0.38, 0]}><Pessoa a={a} pose="mostra" humor="feliz" t={t} /></group>
    <group position={[0.62, planta === 'raiz' ? 1.35 : 1.4, 1.35]} rotation={[0, Math.sin(t * 0.9) * 0.25, 0]} scale={planta === 'raiz' ? 0.72 : 0.68}><Planta3D tipo={planta} t={t} /></group>
  </Quarto>
);

const Escritorio: React.FC<CtxCena> = ({ t, u, a, d }) => (
  <Quarto parede="#7388B8" chao="#8A93AD" risco="#7A839C">
    <group position={[0, 0.25, -0.35]}><Pessoa a={a} pose="teclado" humor={d.estado === 'calmo' ? 'calmo' : 'stress'} t={t} pernas={false} /></group>
    <Mesa c="#E9E4DA" /><Bl s={[1.7, 0.1, 0.55]} p={[0, 1.93, 1.0]} c="#3A4055" />
    <group position={[1.75, 1.87, 1.0]} rotation={[0, -2.4, 0]}><Bl s={[1.0, 0.1, 0.7]} p={[0, 0.05, 0]} c="#3A4055" /><Bl s={[0.2, 0.7, 0.2]} p={[0, 0.35, 0]} c="#3A4055" /><Bl s={[2.2, 1.45, 0.16]} p={[0, 1.25, 0]} c="#262B3D" /><Bl s={[2.0, 1.25, 0.1]} p={[0, 1.25, 0.04]} c="#6FA8FF" brilho={0.7} /></group>
    {Array.from({ length: 9 }, (_, i) => { const c = (((u + 1.2) * 0.45 + i / 9) % 1), x = mist(1.7, -3.2 + ((i * 1.9) % 6.4), c), y = 3.1 + Math.sin(c * Math.PI) * 2.7 - c * 0.4, z = mist(1.0, -1.3 - (i % 3) * 0.7, Math.min(1, c * 2.2)); return (
      <group key={i} position={[x, y, z]} rotation={[0.1, Math.sin(i) * 0.4, Math.sin(t * 3 + i) * 0.2]} scale={0.5 + Math.min(1, c * 4) * 0.5}><Bl s={[1.0, 0.68, 0.1]} c="#FFFDF6" /><Bl s={[0.62, 0.07, 0.12]} p={[-0.2, 0.12, 0.01]} c="#D9D2C2" r={[0, 0, -0.55]} /><Bl s={[0.62, 0.07, 0.12]} p={[0.2, 0.12, 0.01]} c="#D9D2C2" r={[0, 0, 0.55]} /><Bl s={[0.3, 0.3, 0.16]} p={[0.46, 0.32, 0.03]} c="#E5322D" brilho={0.4} raio={0.1} /></group>); })}
  </Quarto>
);

const Plantar: React.FC<CtxCena> = ({ t, u, k, a, d, planta }) => (
  <Quarto parede="#F4C68A" chao="#C98B55" risco="#B67A46" janela={[3.6, 5, -3.35]}>
    <group position={[-0.85, 0.25, -0.3]} rotation={[0, 0.42, 0]}><Pessoa a={a} pose="planta" humor={d.estado === 'stress' ? 'stress' : 'feliz'} t={t} pernas={false} /></group>
    <Mesa />
    <group position={[0.55, 1.88, 1.25]} scale={0.82}><Planta3D tipo={planta} t={t} k={0.35 + 0.65 * suave(k * 1.2)} vaso="#D9734A" /></group>
    <group position={[-2.1, 1.88, 1.5]}><Bl s={[1.3, 0.55, 1.1]} p={[0, 0.27, 0]} c="#6B8FD6" /><Bl s={[1.1, 0.2, 0.9]} p={[0, 0.55, 0]} c="#4A2F22" /></group>
    <group position={[2.2, 1.95, 1.6]} rotation={[0, 0.5, 0]}><Bl s={[0.2, 0.18, 0.8]} c="#E8573F" /><Bl s={[0.42, 0.08, 0.7]} p={[0, 0, -0.7]} c="#C9D1DC" rug={0.25} /></group>
    {Array.from({ length: 12 }, (_, i) => { const c = (u * 0.9 + i / 12) % 1; return <Bl key={i} s={[0.13, 0.13, 0.13]} p={[0.55 + Math.sin(i * 2.4) * 0.34, 3.9 - c * 1.2, 1.25 + Math.cos(i * 2.4) * 0.42]} c={i % 3 ? '#4A2F22' : '#6B4630'} raio={0.02} r={[c * 5, i, 0]} />; })}
    {Array.from({ length: 12 }, (_, i) => <Bl key={`s${i}`} s={[0.15, 0.11, 0.15]} p={[0.55 + Math.sin(i * 1.9) * (0.8 + (i % 3) * 0.24), 1.92, 1.35 + Math.cos(i * 1.9) * 0.75]} c="#4A2F22" raio={0.03} />)}
  </Quarto>
);

const Janela: React.FC<CtxCena> = ({ t, planta }) => (
  <group><Bl s={[26, 14, 0.4]} p={[0, 7, -3.6]} c="#F2B8A2" raio={0.01} rug={0.95} /><Chao c="#C98B55" c2="#B67A46" />
    <Bl s={[6.6, 6.6, 0.3]} p={[0, 5.4, -3.4]} c="#FFF7EA" /><Bl s={[6, 6, 0.32]} p={[0, 5.4, -3.38]} c="#A9DCF5" brilho={0.5} />{[0, 1, 2].map((i) => <group key={i} position={[((t * 0.35 + i * 2.3) % 6) - 3 + 0, 6.4 + (i % 2) * 0.9, -3.18]}><Bl s={[0.9, 0.34, 0.06]} c="#fff" brilho={0.3} raio={0.03} /></group>)}
    <Bl s={[0.2, 6, 0.4]} p={[0, 5.4, -3.34]} c="#FFF7EA" /><Bl s={[6, 0.2, 0.4]} p={[0, 5.4, -3.34]} c="#FFF7EA" /><Bl s={[7.4, 0.35, 2.2]} p={[0, 2.0, -2.6]} c="#FFF7EA" />
    <group position={[0, 2.18, -2.2]}><Planta3D tipo={planta} t={t} cara /></group>
    <group position={[2.4, 2.18, -2.3]} scale={0.55}><Planta3D tipo="folhas" t={t + 2} vaso="#4C6FD1" /></group><group position={[-2.3, 2.18, -2.3]} scale={0.5}><Planta3D tipo="folhas" t={t + 4} vaso="#F5C433" /></group>
  </group>
);

const Cerebro: React.FC<CtxCena> = ({ t, u, d }) => {
  const calmo = d.estado === 'calmo', al = calmo ? 0 : 0.5 + 0.5 * Math.sin(t * 11), k = calmo ? suave(u / 1.4) : 0;
  const pts = usarForma((x, y, z) => { const s = Math.sin(x * 4.4 + Math.sin(z * 3) * 1.4) * Math.sin(y * 4.6) * 0.16; const r = (x / 1.75) ** 2 + ((y - 0.1) / 1.45) ** 2 + (z / 2.05) ** 2; return r < 1 + s && !(Math.abs(x) < 0.12 && r > 0.78) && y > -1.2; }, 2.4, 0.24, (x, y, z, r) => (Math.sin(x * 4.4 + Math.sin(z * 3) * 1.4) * Math.sin(y * 4.6) < -0.25 ? '#B9506F' : ['#F29AAE', '#EE8AA2', '#F7AEBD'][Math.floor(r * 3)]));
  return (
    <group>
      <group position={[0, 3.2, 0]} rotation={[0, t * 0.25, 0]}><Cubos pontos={pts} tam={0.235} cor={calmo ? '#2FBF71' : '#FF2A1F'} brilho={calmo ? 0.16 * k : 0.12 + al * 0.4} />
        {Array.from({ length: 16 }, (_, i) => { const a = i * 2.4, on = (t * (calmo ? 0.7 : 2.6) + i * 0.37) % 1; return <Bl key={i} s={[0.2, 0.2, 0.2]} p={[Math.cos(a) * 1.85, 0.2 + Math.sin(i * 1.7) * 1.2, Math.sin(a) * 2.05]} c={calmo ? '#8CF5B0' : '#FFD34E'} brilho={1.6 * (1 - on)} />; })}</group>
      <Bl s={[4.2, 0.5, 4.2]} p={[0, 0.45, 0]} c="#3A3F63" /><Bl s={[4.6, 0.2, 4.6]} p={[0, 0.12, 0]} c={calmo ? '#2FBF71' : '#FF3B30'} brilho={calmo ? 0.8 : 0.4 + al} />
      {/* a sirene */}
      <group position={[2.5, 0, 1.7]}><Bl s={[0.9, 0.9, 0.9]} p={[0, 0.45, 0]} c="#2A2E48" /><Bl s={[0.65, 0.65, 0.65]} p={[0, 1.2, 0]} c={calmo ? '#3E6B52' : '#FF3B30'} brilho={calmo ? 0.1 : 0.5 + al * 1.6} raio={0.18} r={[0, t * 6, 0]} /></group>
      <pointLight position={[2, 4, 4]} color={calmo ? '#7BFFB0' : '#FF3B30'} intensity={calmo ? 22 * k : 20 + al * 60} distance={14} />
      <Chao c="#20243C" />
    </group>
  );
};

const Coracao: React.FC<CtxCena> = ({ t, d }) => {
  const f = d.estado === 'calmo' ? 6 : 13, b = Math.pow(Math.max(0, Math.sin(t * f)), 4), s = 1 + 0.12 * b;
  const pts = usarForma((x, y, z) => { const X = x / 1.75, Y = (y + 0.15) / 1.75, Z = z / 1.15; return X * X + (Y * 1.08 - 0.72 * Math.sqrt(Math.abs(X))) ** 2 + Z * Z * (1 + 0.5 * Math.max(0, -Y)) < 0.95; }, 2.4, 0.22, (_x, y, _z, r) => (y > 1.55 ? '#FF6B6B' : ['#E5322D', '#D92A2A', '#F04438', '#C62222'][Math.floor(r * 4)]));
  return (
    <group><group position={[0, 3.3, 0]} scale={s} rotation={[0, Math.sin(t * 0.6) * 0.45, 0]}><Cubos pontos={pts} tam={0.215} cor="#FF2A1F" brilho={0.12 + 0.35 * b} /><Bl s={[0.55, 1.1, 0.55]} p={[0.35, 1.75, -0.1]} c="#F04438" r={[0, 0, -0.25]} raio={0.16} /><Bl s={[0.5, 0.95, 0.5]} p={[-0.45, 1.65, -0.1]} c="#4C6FD1" r={[0, 0, 0.3]} raio={0.16} /></group>
      <Bl s={[4.4, 0.4, 4.4]} p={[0, 0.2, 0]} c="#3A3F63" /><Chao c="#2B1F3D" /></group>
  );
};

/* dentro de um vaso sanguíneo: um túnel de blocos, com os glóbulos a passar. de/ate = abertura */
const VasoSangue: React.FC<CtxCena> = ({ t, k, d }) => {
  const ab = mist(d.de ?? 0.7, d.ate ?? d.de ?? 0.7, suave(k * 1.3)), R = 1.25 + ab * 1.75, v = 3 + ab * 3.5;
  const pts = useMemo(() => Array.from({ length: 22 * 20 }, (_, n) => ({ a: ((n % 20) / 20) * Math.PI * 2, z: Math.floor(n / 20), c: ['#D94A50', '#C93A45', '#E25C5C', '#B93040'][(n * 7 + Math.floor(n / 20) * 3) % 4] })), []);
  const parede = pts.map((x) => { const r = R + 0.42 + Math.sin(x.z * 0.9 + t * 2.4) * 0.1; return { p: [Math.cos(x.a) * r, Math.sin(x.a) * r, 5 - x.z * 0.95] as V3, c: x.c, s: 0.62 + r * 0.17 }; });
  const cor = d.particulas === 'stress' ? '#FFB52E' : d.particulas === 'gas' ? '#7FF0FF' : '#A6F06B';
  return (
    <group>
      <Cubos pontos={parede} tam={0.95} />
      {Array.from({ length: 26 }, (_, i) => { const c = (((i * 1.31 + t * v) % 19) + 19) % 19, z = c - 19, a = i * 2.4, r = (R - 0.5) * (0.45 + 0.55 * ((i * 0.37) % 1)); return <group key={i} scale={Math.min(1, (19 - c) / 1.5)} position={[Math.cos(a) * r, Math.sin(a) * r, z]} rotation={[t * 1.5 + i, i, t]}><Bl s={[0.82, 0.82, 0.3]} c="#F03E3E" raio={0.14} brilho={0.12} /><Bl s={[0.4, 0.4, 0.34]} c="#C22A2A" raio={0.1} /></group>; })}
      {d.particulas && d.particulas !== 'nenhuma' && Array.from({ length: 26 }, (_, i) => { const z = ((((i * 1.7 + t * v * 0.8) % 19) + 19) % 19) - 18.5, a = i * 1.9 + 1, r = (R - 0.3) * (0.4 + 0.58 * ((i * 0.61) % 1)); return <Bl key={`p${i}`} s={[0.27, 0.27, 0.27]} p={[Math.cos(a) * r, Math.sin(a) * r, z]} c={cor} brilho={1.1} r={[t * 2 + i, t + i, 0]} />; })}
      <pointLight position={[0, 0, 4.5]} color="#FFE2D0" intensity={26} distance={20} /><pointLight position={[0, 0, -7]} color="#FF7A5C" intensity={60} distance={16} />
    </group>
  );
};

/* a língua vista de perto: papilas, dentes ao fundo e bactérias simpáticas */
const Boca: React.FC<CtxCena> = ({ t, u, k, d }) => {
  const varre = d.elixir ? mist(-9, 9, suave(k * 1.25)) : -99;
  const papilas = useMemo(() => Array.from({ length: 17 * 13 }, (_, n) => { const i = n % 17, j = Math.floor(n / 17); return { p: [(i - 8) * 0.8 + (j % 2) * 0.3, -0.25 + 0.16 * Math.sin(i * 1.7 + j * 2.3) - ((i - 8) * 0.8) ** 2 * 0.012, (j - 8) * 0.8] as V3, c: ['#F2849A', '#EE7690', '#F593A6'][(i * 5 + j * 3) % 3] }; }), []);
  const cor = d.particulas === 'gas' ? '#7FF0FF' : '#A6F06B';
  return (
    <group>
      <Cubos pontos={papilas} tam={0.76} />
      {Array.from({ length: 9 }, (_, i) => <Bl key={i} s={[1.5, 2.5, 1.0]} p={[(i - 4) * 1.62, 1.1 - Math.abs(i - 4) * 0.04, -7.2 + Math.abs(i - 4) ** 2 * 0.17]} c="#FFFBEF" raio={0.26} rug={0.25} />)}
      <Bl s={[22, 3, 1.4]} p={[0, -0.6, -8]} c="#D9566F" raio={0.4} /><Bl s={[30, 16, 1]} p={[0, 7, -10]} c="#8E2741" raio={0.1} />
      {[[-2.2, -1.6, 1.15], [0, 0.4, 1.5], [2.2, -1.3, 1.1], [-3.6, 1.2, 0.85], [3.5, 1.1, 0.9], [1.2, -3.2, 0.9], [-1.1, -3.4, 0.85], [-1.6, 2.4, 0.8]].map(([x, z, e], i) => {
        const foge = x < varre ? Math.min(1, (varre - x) / 2) : 0; if (foge >= 1) return null;
        const cor2 = ['#7A55C7', '#2FA8A0', '#F08A2C', '#4C6FD1'][i % 4];
        return <group key={i} position={[x, 0.32 + Math.abs(Math.sin(t * 3.2 + i)) * 0.22 + foge * 1.2, z]} rotation={[0, Math.sin(t + i) * 0.35, foge * 1.6]} scale={e * (1 - foge)}><Bl s={[1.0, 0.9, 0.85]} p={[0, 0.45, 0]} c={cor2} raio={0.28} /><Olhos y={0.6} z={0.43} t={t + i} e={0.75} d={0.2} boca={d.elixir ? 'triste' : 'aberta'} />{[-1, 1].map((s) => <Bl key={s} s={[0.14, 0.4, 0.14]} p={[s * 0.26, 1.05, 0]} r={[0, 0, -s * 0.4]} c={cor2} raio={0.05} />)}</group>;
      })}
      {d.particulas !== 'nenhuma' && !d.elixir && Array.from({ length: 26 }, (_, i) => { const c = (u * 0.35 + i * 0.137) % 1; return <Bl key={`n${i}`} s={[0.24, 0.24, 0.24]} p={[Math.sin(i * 2.7) * 4.2, d.particulas === 'gas' ? 1 + c * 5 : 6 - c * 5.2, Math.cos(i * 1.9) * 3.4 - 0.6]} c={cor} brilho={0.9} r={[t + i, t, 0]} />; })}
      {d.elixir && <><Bl s={[6, 1.9, 16]} p={[varre - 3.2, 0.75 + Math.sin(t * 8) * 0.12, -0.5]} c="#38C6E8" op={0.72} rug={0.1} raio={0.4} />{Array.from({ length: 12 }, (_, i) => <Bl key={i} s={[0.4, 0.4, 0.4]} p={[varre - 0.4 + Math.sin(i * 3 + t * 6) * 0.5, 1.2 + Math.abs(Math.sin(t * 5 + i)) * 1.3, (i - 6) * 0.95]} c="#DFFBFF" raio={0.14} brilho={0.3} />)}</>}
    </group>
  );
};

/* a pessoa em vidro, com o que comeu a percorrer o corpo */
const Corpo: React.FC<CtxCena> = ({ t, k, a, d }) => {
  const sobe = d.percurso === 'sobe', V: V3[] = [[0, 3.2, 0.3], [0, 2.7, 0.05], [0, 2.2, 0], [0.12, 1.75, 0.05]];
  const pos = (c: number): V3 => { const x = Math.max(0, Math.min(0.999, sobe ? 1 - c : c)) * 3, i = Math.floor(x), f = x - i; return [0, 1, 2].map((j) => mist(V[i][j], V[i + 1][j], f)) as V3; };
  const cor = sobe ? '#A6F06B' : '#E0336F';
  return (
    <group><Chao c="#23284A" /><Bl s={[3.4, 0.3, 3.4]} p={[0, 0.02, 0]} c="#4C6FD1" brilho={0.5} />
      <group position={[0, 0.17, 0]}><Bl s={[0.2, 1.4, 0.2]} p={[0, 2.35, 0]} c="#FF9DAE" brilho={0.25} /><Bl s={[0.62, 0.55, 0.42]} p={[0.12, 1.65, 0.03]} c="#F08A2C" brilho={0.25} raio={0.16} /><Bl s={[0.5, 0.16, 0.3]} p={[0, 3.18, 0.35]} c="#E0567A" brilho={0.25} />
        {Array.from({ length: 9 }, (_, i) => { const c = suave(k * 1.25) * 1.25 - i * 0.085; if (c < 0) return null; const p = pos(c); return <Bl key={i} s={[0.17, 0.17, 0.17]} p={[p[0] + Math.sin(i * 2 + t * 4) * 0.06, p[1], p[2] + 0.12]} c={cor} brilho={1.5} r={[t * 3 + i, t * 2, 0]} />; })}
        <Pessoa a={{ ...a, pele: '#9FD4FF', camisola: '#7FB6F5' }} pose="parado" humor="feliz" t={t} vidro /></group></group>
  );
};

const Comer: React.FC<CtxCena> = ({ t, a, d, planta }) => (
  <Quarto parede={d.local === 'sala' ? '#F4C68A' : '#BFE3D0'} chao="#E8E0D0" risco="#D5CBB8" janela={[-3.7, 5.2, -3.35]}>
    <Bl s={[4.6, 1.5, 1]} p={[3.6, 6.2, -2.9]} c="#E8573F" /><group position={[0, 0.25, -0.3]}><Pessoa a={a} pose="come" humor="feliz" t={t} pernas={false} /></group>
    <group position={[-0.4, 3.2, 0.66]} rotation={[0.3, 0.2, 0.5]}><Bl s={[0.44, 0.4, 0.34]} c="#A3174B" raio={0.1} rug={0.35} /><Bl s={[0.3, 0.26, 0.36]} c="#D43A74" raio={0.08} p={[0.02, 0.02, 0.01]} /></group>
    <Mesa /><Bl s={[2.1, 0.12, 1.5]} p={[0.2, 1.94, 1.6]} c="#FFFDF6" raio={0.05} /><group position={[1.9, 1.88, 1.5]} scale={0.62}><Planta3D tipo={planta} t={t} /></group>
    {[[-0.3, 1.5], [0.3, 1.8], [0.75, 1.4], [0.1, 1.25]].map(([x, z], i) => <Bl key={i} s={[0.4, 0.24, 0.36]} p={[x, 2.1, z]} c={i % 2 ? '#C2215C' : '#A3174B'} r={[0, i, 0]} raio={0.07} rug={0.35} />)}
  </Quarto>
);

const Cozinhar: React.FC<CtxCena> = ({ t, d }) => {
  const agua = d.modo === 'agua';
  return (
    <Quarto parede="#BFE3D0" chao="#E8E0D0" risco="#D5CBB8">
      <Bl s={[12, 1.8, 3]} p={[0, 0.9, 0]} c="#4C6FD1" /><Bl s={[12.4, 0.25, 3.3]} p={[0, 1.9, 0]} c="#FFF7EA" /><Bl s={[3, 0.12, 2.6]} p={[0, 2.05, 0]} c="#2A2E48" />
      <Bl s={[1.7, 0.1, 1.7]} p={[0, 2.13, 0]} c="#FF5A1F" brilho={1.2} />
      {[[0, 1.1, 2.4, 0.16], [0, -1.1, 2.4, 0.16], [1.2, 0, 0.16, 2.2], [-1.2, 0, 0.16, 2.2]].map(([x, z, w, p], i) => <Bl key={i} s={[w, 1.4, p]} p={[x, 2.88, z]} c="#C9D1DC" rug={0.2} />)}<Bl s={[2.4, 0.15, 2.2]} p={[0, 2.25, 0]} c="#A9B3C2" />
      {[-1, 1].map((s) => <Bl key={s} s={[0.5, 0.2, 0.7]} p={[s * 1.45, 3.2, 0]} c="#2A2E48" />)}
      {agua ? <Bl s={[2.2, 0.9, 2.0]} p={[0, 2.8 + Math.sin(t * 9) * 0.02, 0]} c="#C2215C" op={0.72} rug={0.1} /> : <Bl s={[2.2, 0.1, 2.0]} p={[0, 3.05, 0]} c="#8E98A8" />}
      {[[-0.5, 0.35], [0.45, 0.4], [0, -0.4]].map(([x, z], i) => <group key={i} position={[x, (agua ? 2.9 : 3.05) + (agua ? Math.sin(t * 5 + i) * 0.09 : 0), z]} rotation={[0, i, 0]} scale={0.5}><Bl s={[1.3, 1.1, 1.3]} p={[0, 0.5, 0]} c="#A3174B" raio={0.32} rug={0.35} /></group>)}
      {Array.from({ length: 12 }, (_, i) => { const c = (t * 0.4 + i / 12) % 1; return <Bl key={i} s={[0.4, 0.4, 0.4]} p={[Math.sin(i * 2.4) * 0.8, 3.7 + c * 3, Math.cos(i * 2.4) * 0.6]} c={agua ? '#F5A9C6' : '#FFFFFF'} op={0.55 * Math.sin(c * Math.PI)} raio={0.14} r={[c * 2, i, 0]} />; })}
      <group position={[3.6, 2.03, 0.2]} scale={0.8}><Planta3D tipo="raiz" t={t} /></group>
    </Quarto>
  );
};

const Seguir: React.FC<CtxCena> = ({ t, a, planta }) => (
  <group><Chao c="#F5C433" /><Bl s={[30, 20, 0.4]} p={[0, 8, -5]} c="#F9D65C" raio={0.01} rug={1} /><group position={[-0.9, 0, 0]}><Pessoa a={a} pose="aponta" humor="feliz" t={t} /></group><group position={[1.5, 0, 0.5]} scale={1.05}><Planta3D tipo={planta} t={t} cara /></group></group>
);

export const CENAS: Record<string, Def> = {
  heroi: { foco: [-0.1, 2.75, 0.7], dist: 7.0, ceu: ['#FFF3DC', '#8FD0C4'], C: Heroi },
  escritorio: { foco: [0.2, 3.25, 0.4], dist: 7.0, ceu: ['#DDE7FF', '#7388B8'], C: Escritorio },
  plantar: { foco: [-0.1, 2.9, 0.9], dist: 6.6, ceu: ['#FFF0D6', '#F4C68A'], C: Plantar },
  janela: { foco: [0, 3.5, -2.4], dist: 7.2, ceu: ['#FFF3E0', '#F2B8A2'], C: Janela },
  cerebro: { foco: [0, 2.9, 0], dist: 9.0, ceu: ['#8E9BE0', '#20243C'], escuro: true, C: Cerebro },
  coracao: { foco: [0, 3.4, 0], dist: 8.8, ceu: ['#C9A6E8', '#2B1F3D'], escuro: true, C: Coracao },
  'vaso-sanguineo': { foco: [0, 0, -4], dist: 8.0, ceu: ['#FFB3A0', '#5A0F1C'], escuro: true, C: VasoSangue },
  boca: { foco: [0, 0.9, -0.8], dist: 8.2, ceu: ['#FFD9DE', '#8E2741'], C: Boca },
  corpo: { foco: [0, 2.6, 0], dist: 6.4, ceu: ['#A9C4FF', '#23284A'], escuro: true, C: Corpo },
  comer: { foco: [0, 3.05, 0.5], dist: 6.3, ceu: ['#FFF6E6', '#BFE3D0'], C: Comer },
  cozinhar: { foco: [0, 3.1, 0], dist: 7.0, ceu: ['#FFF6E6', '#BFE3D0'], C: Cozinhar },
  seguir: { foco: [0.25, 2.3, 0], dist: 11, ceu: ['#FFFBE8', '#F9D65C'], C: Seguir },
};
