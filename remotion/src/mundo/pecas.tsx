// As peças do mundo: blocos de cantos redondos, a pessoa, as plantas e as formas de cubinhos.
import React, { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type V3 = [number, number, number];
const geos = new Map<string, THREE.BufferGeometry>();
const caixa = (s: V3, r: number) => { const k = s.join() + r; let g = geos.get(k); if (!g) { g = new RoundedBoxGeometry(s[0], s[1], s[2], 3, Math.min(r, Math.min(...s) / 2.01)); geos.set(k, g); } return g; };

export const Bl: React.FC<{ s: V3; p?: V3; c: string; r?: V3; raio?: number; brilho?: number; op?: number; rug?: number; children?: React.ReactNode }> = ({ s, p = [0, 0, 0], c, r = [0, 0, 0], raio = 0.06, brilho = 0, op = 1, rug = 0.55, children }) => (
  <mesh geometry={caixa(s, raio)} position={p} rotation={r} castShadow={op === 1} receiveShadow={brilho === 0}>
    <meshStandardMaterial color={c} roughness={rug} emissive={c} emissiveIntensity={brilho} transparent={op < 1} opacity={op} depthWrite={op === 1} />
    {children}
  </mesh>
);

/* muitos cubos iguais de uma vez (cérebro, coração, paredes do vaso sanguíneo) */
export const Cubos: React.FC<{ pontos: { p: V3; c: string; s?: number }[]; tam: number; brilho?: number; cor?: string }> = ({ pontos, tam, brilho = 0, cor }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current; if (!m) return;
    const o = new THREE.Object3D(), k = new THREE.Color();
    pontos.forEach((x, i) => { o.position.set(...x.p); o.scale.setScalar(x.s ?? 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, k.set(x.c)); });
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.computeBoundingSphere();
  });
  return (
    <instancedMesh ref={ref} args={[caixa([tam, tam, tam], tam * 0.16), undefined, pontos.length]} castShadow receiveShadow frustumCulled={false}>
      <meshStandardMaterial roughness={0.5} emissive={cor ?? '#000'} emissiveIntensity={brilho} />
    </instancedMesh>
  );
};

export const Olhos: React.FC<{ y?: number; z: number; d?: number; e?: number; t: number; boca?: 'sorri' | 'triste' | 'aberta' | 'nenhuma'; sobr?: number }> = ({ y = 0, z, d = 0.24, e = 1, t, boca = 'sorri', sobr = 0 }) => {
  const pisca = Math.abs(t % 3.3) > 3.18 ? 0.12 : 1;
  return (
    <group position={[0, y, z]}>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * d, 0, 0]}>
          <Bl s={[0.17 * e, 0.27 * e, 0.05]} c="#1B1A22" raio={0.03} r={[0, 0, 0]} p={[0, 0, 0]} rug={0.2} />
          {pisca === 1 && <Bl s={[0.06 * e, 0.08 * e, 0.03]} c="#ffffff" raio={0.02} p={[0.03 * e, 0.06 * e, 0.03]} brilho={0.5} />}
          {sobr !== 0 && <Bl s={[0.26 * e, 0.06 * e, 0.05]} c="#3A2418" raio={0.02} p={[0, 0.24 * e, 0]} r={[0, 0, s * sobr]} />}
        </group>
      ))}
      {boca === 'aberta' ? <Bl s={[0.26 * e, (0.12 + 0.1 * Math.abs(Math.sin(t * 9))) * e, 0.05]} c="#7A1F2B" p={[0, -0.34 * e, 0]} raio={0.05} />
        : boca !== 'nenhuma' && [-1, 0, 1].map((k) => <Bl key={k} s={[0.13 * e, 0.06 * e, 0.05]} c="#1B1A22" raio={0.02} p={[k * 0.11 * e, (-0.34 + (boca === 'sorri' ? 1 : -1) * Math.abs(k) * 0.045) * e, 0]} r={[0, 0, (boca === 'sorri' ? 1 : -1) * k * 0.5]} />)}
    </group>
  );
};

export type Pose = 'parado' | 'mostra' | 'teclado' | 'planta' | 'come' | 'aponta';
export type Aparencia = { pele: string; cabelo: string; camisola: string };
export const Pessoa: React.FC<{ a: Aparencia; pose: Pose; humor: 'stress' | 'calmo' | 'feliz'; t: number; vidro?: boolean; pernas?: boolean }> = ({ a, pose, humor, t, vidro, pernas = true }) => {
  const resp = Math.sin(t * (humor === 'stress' ? 6 : 2)) * 0.025, treme = humor === 'stress' ? Math.sin(t * 38) * 0.018 : 0;
  const op = vidro ? 0.4 : 1;
  const bracos: Record<Pose, [V3, V3]> = {
    parado: [[0.05, 0, -0.08], [0.05, 0, 0.08]], mostra: [[-1.25, 0.32, 0], [-1.25, -0.32, 0]],
    teclado: [[-1.2 + Math.sin(t * 17) * 0.09, 0.1, 0], [-1.2 + Math.cos(t * 19) * 0.09, -0.1, 0]],
    planta: [[-1.0 + Math.sin(t * 3) * 0.22, 0.38, 0], [-1.0 + Math.sin(t * 3 + 1.4) * 0.22, -0.38, 0]],
    come: [[-1.95 + Math.sin(t * 4) * 0.12, 0.45, 0], [0, 0, 0.08]], aponta: [[0, 0, -0.08], [-1.4, -0.2, 0.25 + Math.sin(t * 5) * 0.08]],
  };
  return (
    <group position={[treme, 0, 0]}>
      {pernas && [-1, 1].map((s) => <Bl key={s} s={[0.56, 1.3, 0.6]} p={[s * 0.31, 0.65, 0]} c="#34466B" op={op} />)}
      <Bl s={[1.24, 1.42 + resp, 0.72]} p={[0, 2.02, 0]} c={a.camisola} op={op} />
      {[0, 1].map((k) => <group key={k} position={[(k ? 1 : -1) * 0.9, 2.62, 0]} rotation={bracos[pose][k]}><Bl s={[0.5, 0.75, 0.56]} p={[0, -0.28, 0]} c={a.camisola} op={op} /><Bl s={[0.46, 0.8, 0.5]} p={[0, -0.95, 0]} c={a.pele} op={op} /></group>)}
      <group position={[0, 2.78 + resp, 0]} rotation={[humor === 'stress' ? 0.12 : Math.sin(t * 1.1) * 0.04, Math.sin(t * 0.8) * 0.09, humor === 'feliz' ? Math.sin(t * 2.4) * 0.05 : 0]}>
        <Bl s={[1.2, 1.14, 1.12]} p={[0, 0.58, 0]} c={a.pele} raio={0.16} op={op} />
        {!vidro && <><Bl s={[1.32, 0.34, 1.24]} p={[0, 1.1, -0.02]} c={a.cabelo} raio={0.12} /><Bl s={[1.3, 0.82, 0.32]} p={[0, 0.78, -0.5]} c={a.cabelo} raio={0.12} /><Bl s={[0.5, 0.22, 0.2]} p={[-0.32, 0.98, 0.54]} c={a.cabelo} raio={0.08} r={[0, 0, 0.12]} /></>}
        <Olhos y={0.62} z={0.57} t={t} boca={pose === 'come' ? 'aberta' : humor === 'stress' ? 'triste' : 'sorri'} sobr={humor === 'stress' ? -0.35 : 0} />
      </group>
    </group>
  );
};

const VERDE = ['#3FA34D', '#58B85E', '#2F8A45', '#74C96B'];
/* plantas de blocos; origem na base. raiz = beterraba (sem vaso) */
export const Planta3D: React.FC<{ tipo: string; t: number; k?: number; vaso?: string; cara?: boolean }> = ({ tipo, t, k = 1, vaso = '#D9734A', cara }) => {
  const folha = (i: number, a: number, inc: number, L: number, cor: string, nerv?: string) => (
    <group key={i} rotation={[0, a, 0]}><group rotation={[inc + Math.sin(t * 1.4 + i) * 0.035, 0, 0]} scale={k}>
      <Bl s={[0.09, L, 0.09]} p={[0, L / 2, 0]} c={nerv ?? '#2F8A45'} raio={0.03} />
      <Bl s={[0.5, 0.72, 0.1]} p={[0, L + 0.2, 0]} c={cor} raio={0.05} r={[0.22, 0, 0]} /><Bl s={[0.3, 0.3, 0.09]} p={[0, L + 0.62, 0.12]} c={cor} raio={0.05} r={[0.42, 0, 0]} />
      {nerv && <Bl s={[0.07, 0.8, 0.13]} p={[0, L + 0.22, 0]} c={nerv} raio={0.02} r={[0.22, 0, 0]} />}
    </group></group>
  );
  if (tipo === 'raiz') return (
    <group>
      <Bl s={[1.5, 1.3, 1.5]} p={[0, 0.95, 0]} c="#A3174B" raio={0.36} rug={0.35} /><Bl s={[0.95, 0.4, 0.95]} p={[0, 0.27, 0]} c="#8C1240" raio={0.16} rug={0.35} /><Bl s={[0.3, 0.4, 0.3]} p={[0, 0, 0]} c="#7A0F38" raio={0.1} />
      <Bl s={[0.75, 0.24, 0.75]} p={[0, 1.66, 0]} c="#8C1240" raio={0.1} />
      {Array.from({ length: 7 }, (_, i) => folha(i, i * 0.9, 0.22 + (i % 3) * 0.17, 0.75 + (i % 3) * 0.22, VERDE[i % 4], '#C2215C')).map((f, i) => <group key={i} position={[0, 1.65, 0]}>{f}</group>)}
      {cara && <Olhos y={1.05} z={0.75} t={t} e={1.1} d={0.28} />}
    </group>
  );
  return (
    <group>
      <Bl s={[1.12, 0.86, 1.12]} p={[0, 0.43, 0]} c={vaso} raio={0.12} /><Bl s={[1.32, 0.28, 1.32]} p={[0, 0.9, 0]} c={vaso} raio={0.08} /><Bl s={[1.08, 0.1, 1.08]} p={[0, 1.02, 0]} c="#4A2F22" raio={0.03} />
      <group position={[0, 1.02, 0]}>
        {Array.from({ length: 9 }, (_, i) => folha(i, i * 0.72, 0.2 + (i % 3) * 0.24, 0.55 + ((i * 2) % 3) * 0.25, VERDE[i % 4]))}
        {tipo === 'flor' && [0.4, 2.5, 4.6].map((a, i) => (
          <group key={a} rotation={[0, a, 0]}><group rotation={[0.16, 0, 0]} scale={k}><Bl s={[0.09, 1.6 + i * 0.18, 0.09]} p={[0, 0.8 + i * 0.09, 0]} c="#58B85E" raio={0.03} /><Bl s={[0.56, 0.8, 0.1]} p={[0, 1.95 + i * 0.18, 0]} c="#FFFDF4" raio={0.05} r={[-0.12, 0, 0]} /><Bl s={[0.13, 0.52, 0.13]} p={[0, 1.88 + i * 0.18, 0.14]} c="#F5C433" raio={0.05} /></group></group>
        ))}
      </group>
      {cara && <Olhos y={0.52} z={0.57} t={t} e={0.8} d={0.22} />}
    </group>
  );
};

const ruido = (x: number, y: number, z: number) => { const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453; return n - Math.floor(n); };
/* formas de cubinhos, só a casca */
export function usarForma(dentro: (x: number, y: number, z: number) => boolean, lim: number, passo: number, cor: (x: number, y: number, z: number, r: number) => string) {
  return useMemo(() => {
    const out: { p: V3; c: string }[] = [];
    for (let x = -lim; x <= lim; x += passo) for (let y = -lim; y <= lim; y += passo) for (let z = -lim; z <= lim; z += passo) {
      if (!dentro(x, y, z)) continue;
      if (dentro(x + passo, y, z) && dentro(x - passo, y, z) && dentro(x, y + passo, z) && dentro(x, y - passo, z) && dentro(x, y, z + passo) && dentro(x, y, z - passo)) continue;
      out.push({ p: [x, y, z], c: cor(x, y, z, ruido(x, y, z)) });
    }
    return out;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
