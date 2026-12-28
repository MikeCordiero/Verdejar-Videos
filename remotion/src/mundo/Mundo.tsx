// O vídeo do estilo «mundo» (3D de blocos): ver docs/estilo-mundo.md.
import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Audio } from '@remotion/media';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { loadFont } from '@remotion/fonts';
import * as THREE from 'three';
import { CENAS } from './cenas';
import type { V3 } from './pecas';
import type { Plano3D, PlanoMundo, PropsMundo } from './tipos';

loadFont({ family: 'Archivo', url: staticFile('fontes/archivo-black-latin-400-normal.woff2') });
const chave = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
const limpa = (w: string) => w.replace(/[?!]*\?[?!]*$/, '?').replace(/[.,;:…]+$/, '');
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/* os movimentos de câmara: ângulo à volta (graus), altura (graus) e distância (×), do início ao fim do plano */
const CAMARAS: Record<string, [[number, number, number], [number, number, number]]> = {
  frente: [[-6, 8, 1.0], [6, 8, 0.93]],
  orbita: [[-42, 14, 1.0], [34, 12, 0.95]],
  'orbita-larga': [[60, 20, 1.15], [-25, 14, 1.0]],
  aproxima: [[-14, 12, 1.25], [4, 5, 0.6]],
  afasta: [[10, 4, 0.55], [-16, 16, 1.18]],
  baixo: [[-24, -7, 0.9], [-8, -4, 0.78]],
  cima: [[20, 58, 1.1], [-10, 36, 0.9]],
  lado: [[74, 7, 0.95], [48, 9, 0.88]],
  perto: [[16, 6, 0.55], [-8, 4, 0.47]],
  dentro: [[0, 0, 1.0], [5, 2, 0.78]],
};
export const pose = (d: Plano3D, k: number) => {
  const [a, b] = CAMARAS[d.camara ?? 'frente'] ?? CAMARAS.frente, e = Easing.inOut(Easing.sin)(Math.max(0, Math.min(1, k))), c = CENAS[d.cena];
  const g = ((a[0] + (b[0] - a[0]) * e) * Math.PI) / 180, h = ((a[1] + (b[1] - a[1]) * e) * Math.PI) / 180, r = c.dist * (a[2] + (b[2] - a[2]) * e);
  return { pos: [c.foco[0] + Math.sin(g) * Math.cos(h) * r, c.foco[1] + Math.sin(h) * r, c.foco[2] + Math.cos(g) * Math.cos(h) * r] as V3, alvo: c.foco };
};
const Camara: React.FC<{ pos: V3; alvo: V3; treme: number; sobe: number }> = ({ pos, alvo, treme, sobe }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  // a cena sobe um pouco no ecrã, para as legendas não ficarem por cima das caras
  camera.position.set(pos[0] + treme, pos[1], pos[2]); camera.lookAt(...alvo); camera.setViewOffset(1080, 1920, 0, sobe, 1080, 1920); camera.updateMatrixWorld();
  return null;
};

/* os planos todos, com o tempo de cada um (repartem a fala pelas palavras) */
type Corte = { d: Plano3D; t0: number; t1: number };
function cortes(p: PlanoMundo): Corte[] {
  const out: Corte[] = [];
  p.beats.forEach((b, i) => {
    const ini = i === 0 ? 0 : b.t0 - 0.12, fim = p.beats[i + 1] ? p.beats[i + 1].t0 - 0.12 : p.duracao, n = b.planos.length;
    const marcas = b.planos.map((_, j) => (j === 0 ? ini : b.palavras[Math.round((j * b.palavras.length) / n)][1] - 0.05));
    b.planos.forEach((d, j) => out.push({ d, t0: marcas[j], t1: marcas[j + 1] ?? fim }));
  });
  return out;
}

const Palco: React.FC<{ plano: PlanoMundo; d: Plano3D; t: number; u: number; k: number; cam: { pos: V3; alvo: V3 }; treme?: number; sobe?: number }> = ({ plano, d, t, u, k, cam, treme = 0, sobe = 120 }) => {
  const c = CENAS[d.cena], C = c.C, { width, height } = useVideoConfig();
  const a = { pele: '#F2C08E', cabelo: '#5A3420', camisola: '#E8573F', ...plano.pessoa };
  return (
    <ThreeCanvas width={width} height={height} shadows camera={{ fov: 46, near: 0.1, far: 80, position: [0, 3, 9] }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.12 }}>
      <color attach="background" args={[c.ceu[1]]} />
      <hemisphereLight args={[c.ceu[0], c.ceu[1], c.escuro ? 1.0 : 1.5]} />
      <directionalLight position={[5, 11, 9]} intensity={c.escuro ? 1.7 : 2.5} color="#FFF1DC" castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0006} shadow-normalBias={0.03} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={8} shadow-camera-bottom={-6} shadow-camera-far={34} />
      <directionalLight position={[-7, 5, 3]} intensity={0.6} color="#BFD4FF" />
      <Camara {...cam} treme={treme} sobe={sobe} />
      <C key={d.cena} t={t} u={u} k={k} d={d} a={a} planta={d.planta ?? plano.planta} />
    </ThreeCanvas>
  );
};

/* legendas: 2 a 4 palavras de cada vez, grandes, com contorno; a palavra forte a amarelo */
type Grupo = { ws: string[]; enf: boolean[]; t: number; fim: number };
function grupos(p: PlanoMundo) {
  const out: Grupo[] = [];
  p.beats.forEach((b, i) => {
    const enf = new Set((b.enfase ?? []).map(chave)), ini = out.length;
    let ped: [string, number][] = [];
    const fecha = () => { const n = Math.ceil(ped.length / 4), m = Math.ceil(ped.length / n); for (let j = 0; j < ped.length; j += m) { const x = ped.slice(j, j + m); out.push({ ws: x.map(([w]) => limpa(w)), enf: x.map(([w]) => enf.has(chave(w))), t: x[0][1], fim: 0 }); } ped = []; };
    b.palavras.forEach((x, k) => { ped.push(x); if (/[.!?;:,…]$/.test(x[0]) || k === b.palavras.length - 1) fecha(); });
    for (let j = ini; j < out.length; j++) out[j].fim = out[j + 1]?.t ?? (p.beats[i + 1]?.t0 ?? p.duracao) - 0.05;
  });
  return out;
}
const contorno = (px: number) => ({ WebkitTextStroke: `${px}px #14121C`, paintOrder: 'stroke fill' as const });
const Legenda: React.FC<{ g: Grupo; t: number }> = ({ g, t }) => {
  const k = interpolate(t, [g.t, g.t + 0.13], [0.86, 1], { ...clamp, easing: Easing.bezier(0.2, 1.6, 0.4, 1) });
  return (
    <div style={{ position: 'absolute', top: 1330, height: 240, left: 70, right: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', scale: `${k}` }}>
      <div style={{ textAlign: 'center', fontFamily: 'Archivo', fontSize: 86, lineHeight: 1.12, letterSpacing: -1 }}>{g.ws.map((w, i) => <span key={i} style={{ display: 'inline-block', margin: '0 12px', color: g.enf[i] ? '#FFD83D' : '#fff', ...contorno(16) }}>{w}</span>)}</div>
    </div>
  );
};

export const Mundo: React.FC<PropsMundo> = ({ plano, audio }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), t = frame / fps, B = plano.beats;
  const cs = useMemo(() => cortes(plano), [plano]), gs = useMemo(() => grupos(plano), [plano]);
  let i = 0; cs.forEach((c, j) => { if (t >= c.t0) i = j; });
  const c = cs[i], k = (t - c.t0) / Math.max(0.1, c.t1 - c.t0), ultimo = i === cs.length - 1;
  // loop: o último plano é a cena do primeiro, com o relógio a acabar em zero e a câmara a chegar
  // exatamente à posição em que o vídeo começa. Recomeça sem se notar o corte.
  let cam = pose(c.d, k), d = c.d, tt = t, u = t - c.t0, kk = k;
  if (ultimo) {
    const fim = pose(cs[0].d, 0), e = Easing.inOut(Easing.sin)(Math.min(1, k)), ini = pose({ ...cs[0].d, camara: c.d.camara }, 0);
    cam = { alvo: fim.alvo, pos: [0, 1, 2].map((j) => ini.pos[j] + (fim.pos[j] - ini.pos[j]) * e) as V3 };
    d = cs[0].d; tt = t - plano.duracao; u = tt; kk = 0;
  }
  const g = gs.find((x) => t >= x.t - 0.03 && t < x.fim), b = [...B].reverse().find((x) => t >= x.t0 - 0.12) ?? B[0];
  const tSeg = b.palavras.find(([w]) => /^follow/i.test(w))?.[1], on = tSeg !== undefined && t > tSeg + 0.35;
  // um golpe de zoom muito curto em cada corte
  const golpe = i === 0 ? 1 : interpolate(t, [c.t0, c.t0 + 0.2], [1.07, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: '#14121C' }}>
      <AbsoluteFill style={{ scale: `${golpe}` }}><Palco plano={plano} d={d} t={tt} u={u} k={kk} cam={cam} treme={d.estado === 'alarme' || d.estado === 'stress' ? Math.sin(t * 31) * 0.025 : 0} /></AbsoluteFill>
      {d.cena === 'seguir' && tSeg !== undefined && (
        <div style={{ position: 'absolute', top: 190, left: 0, right: 0, display: 'flex', justifyContent: 'center', scale: `${on ? interpolate(t, [tSeg + 0.35, tSeg + 0.45, tSeg + 0.6], [0.9, 1.08, 1], clamp) : 1}` }}>
          <div style={{ fontFamily: 'Archivo', fontSize: 76, color: '#fff', background: on ? '#2FA35B' : '#3D6BFF', padding: '30px 90px', borderRadius: 34, boxShadow: `0 14px 0 ${on ? '#1E7A41' : '#2747B8'}` }}>{on ? 'Following ✓' : 'Follow'}</div>
        </div>
      )}
      {g && <Legenda g={g} t={t} />}
      {audio && <Audio src={staticFile(audio)} />}
    </AbsoluteFill>
  );
};

/* a capa: um fotograma 3D com a frase em letra enorme (a grelha do perfil corta de y=240 a y=1680) */
export const CapaMundo: React.FC<PropsMundo> = ({ plano }) => {
  const d = { ...plano.beats[0].planos[0], cena: plano.capa.cena ?? plano.beats[0].planos[0].cena, camara: 'frente' };
  const cam = pose(d, 0.8), dest = new Set((plano.capa.destaque ?? '').split(/\s+/).map(chave));
  return (
    <AbsoluteFill>
      <AbsoluteFill><Palco plano={plano} d={d} t={0.6} u={1.2} k={0.8} cam={cam} sobe={-250} /></AbsoluteFill>
      <div style={{ position: 'absolute', top: 285, left: 50, right: 50, textAlign: 'center', fontFamily: 'Archivo', fontSize: plano.capa.texto.length > 22 ? 132 : 156, lineHeight: 1.02, letterSpacing: -3 }}>
        {plano.capa.texto.split(/\s+/).map((w, i) => <span key={i} style={{ display: 'inline-block', margin: '0 16px', color: dest.has(chave(w)) ? '#FFD83D' : '#fff', ...contorno(26) }}>{w}</span>)}
      </div>
    </AbsoluteFill>
  );
};
