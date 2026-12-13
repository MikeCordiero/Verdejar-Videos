// Capas dos Reels dos artigos (a imagem que fica no perfil e aparece antes de o vídeo arrancar).
// Uma por estilo, para se distinguirem na grelha:
//   CapaClassico — fundo de cor forte e lisa, a frase em letra de cartaz e a planta (sem cara);
//   CapaCartoon  — a divisão da casa do vídeo, a frase em fitas amarelas e a planta-personagem.
// A frase é plano.capa.texto (com plano.capa.destaque a vermelho); sem capa, usa o título fixo.
// A grelha do perfil corta a 3:4 (de y=240 a y=1680): o que importa fica lá dentro.
import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { loadFont } from '@remotion/fonts';
import type { Props } from '../cartoon/tipos';
import { Fundo } from '../cartoon/fundos';
import { Planta } from '../cartoon/planta';

loadFont({ family: 'Bowlby', url: staticFile('fontes/bowlby-one-sc-latin-400-normal.woff2') });
loadFont({ family: 'Archivo', url: staticFile('fontes/archivo-black-latin-400-normal.woff2') });

const chave = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
const frase = (plano: Props['plano']) => {
  const capa = plano.capa ?? { texto: plano.titulo || plano.artigo.titulo };
  return { ws: capa.texto.split(/\s+/), dest: new Set((capa.destaque ?? '').split(/\s+/).filter(Boolean).map(chave)), n: capa.texto.length };
};
const LUGAR = ['classico', 'sala', 'cozinha', 'quarto', 'casa-de-banho', 'escritorio', 'janela', 'varanda'];
const CORES: Record<string, [string, string]> = { // fundo, círculo
  classico: ['#F2BE3A', '#FFF3D1'], sala: ['#F08A5D', '#FFE3D3'], cozinha: ['#7CC6A4', '#E8F8EF'], quarto: ['#6C7BD8', '#E4E7FF'],
  'casa-de-banho': ['#5CB8D6', '#E2F5FB'], escritorio: ['#E5A24A', '#FFF0D9'], janela: ['#8DC6E8', '#F0F9FF'], varanda: ['#E3735E', '#FFE6E0'],
};

export const CapaClassico: React.FC<Props> = ({ plano }) => {
  const { ws, dest, n } = frase(plano);
  const lugar = plano.lugar && LUGAR.includes(plano.lugar) ? plano.lugar : 'classico';
  const [fundo, circulo] = CORES[lugar];
  const tam = n > 30 ? 112 : n > 20 ? 130 : 150;
  return (
    <AbsoluteFill style={{ background: fundo }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <circle cx={540} cy={1250} r={420} fill={circulo} />
        <circle cx={540} cy={1250} r={460} fill="none" stroke="#1E1A16" strokeWidth={6} strokeDasharray="2 22" strokeLinecap="round" />
        <g transform="translate(540 1330) scale(0.95)"><Planta cfg={plano.planta} t={1.2} humor="feliz" murcha={0} nome={plano.artigo.planta} semCara /></g>
      </svg>
      <div style={{ position: 'absolute', top: 270, left: 50, right: 50, textAlign: 'center', fontFamily: 'Archivo', fontSize: tam, lineHeight: 1.02, textTransform: 'uppercase' }}>
        {ws.map((w, i) => (
          <span key={i} style={{ display: 'inline-block', margin: '0 14px', color: dest.has(chave(w)) ? '#D7372F' : '#fff', WebkitTextStroke: '16px #1E1A16', paintOrder: 'stroke fill' }}>{w}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const CapaCartoon: React.FC<Props> = ({ plano }) => {
  const { ws, dest, n } = frase(plano);
  const lugar = plano.lugar && LUGAR.includes(plano.lugar) ? plano.lugar : 'classico';
  const tam = n > 30 ? 96 : n > 20 ? 110 : 126;
  // a frase em 2–3 fitas, partida em linhas de ~14 caracteres
  const linhas: string[][] = [];
  ws.forEach((w) => { const l = linhas[linhas.length - 1]; if (l && [...l, w].join(' ').length <= 14) l.push(w); else linhas.push([w]); });
  return (
    <AbsoluteFill style={{ background: '#1E1A16' }}>
      <svg width={1080} height={1920} style={{ position: 'absolute' }}>
        <Fundo lugar={lugar} t={0.5} />
        <rect width={1080} height={900} fill="url(#escurece)" />
        <defs><linearGradient id="escurece" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity={0.45} /><stop offset="1" stopColor="#000" stopOpacity={0} /></linearGradient></defs>
        <g transform="translate(540 1250) scale(1.15)"><Planta cfg={plano.planta} t={1.2} humor="choque" murcha={0} nome={plano.artigo.planta} /></g>
      </svg>
      <div style={{ position: 'absolute', top: 270, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
        {linhas.map((l, i) => (
          <div key={i} style={{
            background: '#F6C343', fontFamily: 'Bowlby', fontSize: tam, lineHeight: 1.05, padding: `${tam * 0.12}px ${tam * 0.4}px`, rotate: `${i % 2 ? 1.5 : -1.5}deg`,
            boxShadow: '0 10px 0 rgba(0,0,0,.25)', clipPath: 'polygon(0 6%, 4% 0, 30% 5%, 60% 0, 96% 4%, 100% 0, 99% 50%, 100% 96%, 70% 100%, 40% 95%, 3% 100%, 0 94%, 1% 50%)',
          }}>
            {l.map((w, j) => <span key={j} style={{ color: dest.has(chave(w)) ? '#C8423B' : '#1E1A16', margin: '0 10px' }}>{w.toUpperCase()}</span>)}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
