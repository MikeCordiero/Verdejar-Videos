// Fundos planos, tipo cartoon, um por lugar. 1080×1920; o chão castanho começa em CHAO
// (as legendas grandes ficam por cima dele, como no reel de referência).
import React from 'react';

export const CHAO = 1390;
const W = 1080;

const Chao: React.FC<{ cor?: string; tabuas?: boolean }> = ({ cor = '#7A4A2A', tabuas = true }) => (
  <g>
    <rect x={0} y={CHAO} width={W} height={1920 - CHAO} fill={cor} />
    <rect x={0} y={CHAO} width={W} height={18} fill="#000" opacity={0.18} />
    {tabuas && [0, 1, 2, 3].map((k) => <rect key={k} x={0} y={CHAO + 120 + k * 130} width={W} height={6} fill="#000" opacity={0.08} />)}
  </g>
);

const Janela: React.FC<{ x: number; y: number; w: number; h: number; ceu: string; noite?: boolean }> = ({ x, y, w, h, ceu, noite }) => (
  <g>
    <rect x={x - 16} y={y - 16} width={w + 32} height={h + 32} fill="#F4EEDD" rx={6} />
    <rect x={x} y={y} width={w} height={h} fill={ceu} />
    {noite ? (
      <g>
        <circle cx={x + w * 0.72} cy={y + h * 0.3} r={34} fill="#F6E7A8" />
        <circle cx={x + w * 0.72 + 16} cy={y + h * 0.3 - 10} r={30} fill={ceu} />
        {[[0.2, 0.25], [0.4, 0.6], [0.15, 0.7], [0.55, 0.2], [0.85, 0.75]].map(([a, b], i) => (
          <circle key={i} cx={x + w * a} cy={y + h * b} r={5} fill="#F6E7A8" />
        ))}
      </g>
    ) : (
      <g>
        <ellipse cx={x + w * 0.3} cy={y + h * 0.35} rx={70} ry={26} fill="#fff" opacity={0.9} />
        <ellipse cx={x + w * 0.75} cy={y + h * 0.62} rx={54} ry={20} fill="#fff" opacity={0.9} />
      </g>
    )}
    <rect x={x + w / 2 - 7} y={y} width={14} height={h} fill="#F4EEDD" />
    <rect x={x} y={y + h / 2 - 7} width={w} height={14} fill="#F4EEDD" />
    <rect x={x - 30} y={y + h + 16} width={w + 60} height={22} fill="#E3D8C0" rx={4} />
  </g>
);

const Riscas: React.FC<{ a: string; b: string; larg?: number }> = ({ a, b, larg = 60 }) => (
  <g>
    <rect x={0} y={0} width={W} height={CHAO} fill={a} />
    {Array.from({ length: Math.ceil(W / (larg * 2)) }, (_, i) => (
      <rect key={i} x={i * larg * 2} y={0} width={larg} height={CHAO} fill={b} />
    ))}
  </g>
);

const Azulejos: React.FC<{ base: string; linha: string; y0?: number; lado?: number }> = ({ base, linha, y0 = 0, lado = 90 }) => (
  <g>
    <rect x={0} y={y0} width={W} height={CHAO - y0} fill={base} />
    {Array.from({ length: Math.ceil((CHAO - y0) / lado) }, (_, r) =>
      Array.from({ length: Math.ceil(W / lado) + 1 }, (_, c) =>
        (r + c) % 2 ? <rect key={`${r}-${c}`} x={c * lado} y={y0 + r * lado} width={lado} height={lado} fill={linha} opacity={0.35} /> : null,
      ),
    )}
  </g>
);

export const NOMES_LUGAR: Record<string, string> = {
  sala: 'The living room', cozinha: 'The kitchen', quarto: 'The bedroom', 'casa-de-banho': 'The bathroom',
  escritorio: 'The desk', janela: 'The windowsill', varanda: 'The balcony', classico: '',
};

export const Fundo: React.FC<{ lugar: string; t: number }> = ({ lugar, t }) => {
  switch (lugar) {
    case 'quarto':
      return (
        <g>
          <rect x={0} y={0} width={W} height={CHAO} fill="#2F3570" />
          <Janela x={600} y={430} w={360} h={300} ceu="#1E2350" noite />
          {/* cama à direita */}
          <rect x={560} y={1080} width={560} height={260} rx={30} fill="#6B5BB5" />
          <rect x={560} y={1050} width={560} height={70} rx={30} fill="#F1ECF7" />
          <rect x={600} y={990} width={190} height={80} rx={34} fill="#fff" />
          <rect x={560} y={1340} width={30} height={50} fill="#4A2F1E" />
          <rect x={1040} y={1340} width={30} height={50} fill="#4A2F1E" />
          <g opacity={0.6 + 0.4 * Math.sin(t * 2)}>
            <text x={880} y={960} fontFamily="Bowlby" fontSize={52} fill="#C9C3F0">z</text>
            <text x={930} y={900} fontFamily="Bowlby" fontSize={40} fill="#C9C3F0">z</text>
          </g>
          <Chao cor="#6B4127" />
        </g>
      );
    case 'casa-de-banho':
      return (
        <g>
          <Azulejos base="#BFE4E8" linha="#8FC9D0" />
          <g opacity={0.5}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${700 + i * 90} ${980 - ((t * 60 + i * 50) % 200)} q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" />
            ))}
          </g>
          <path d="M600 1130 L1100 1130 L1080 1330 Q1060 1370 1000 1370 L700 1370 Q640 1370 620 1330 Z" fill="#fff" />
          <rect x={590} y={1110} width={520} height={34} rx={17} fill="#F2F6F7" />
          <rect x={660} y={1370} width={22} height={24} fill="#C7A24B" />
          <rect x={1010} y={1370} width={22} height={24} fill="#C7A24B" />
          <Chao cor="#B7B0A3" />
        </g>
      );
    case 'cozinha':
      return (
        <g>
          <rect x={0} y={0} width={W} height={CHAO} fill="#EFD9A6" />
          <Azulejos base="#F3E6C2" linha="#E3CC94" y0={880} lado={70} />
          <Janela x={300} y={430} w={480} h={340} ceu="#A9DCEB" />
          <rect x={0} y={1180} width={W} height={40} fill="#E8E1D2" />
          <rect x={0} y={1220} width={W} height={170} fill="#5E8C6A" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={20 + i * 270} y={1240} width={240} height={130} rx={10} fill="#6E9C79" />)}
          <path d="M120 1180 L250 1180 L238 1080 Q185 1050 132 1080 Z" fill="#D9534F" />
          <Chao />
        </g>
      );
    case 'sala':
      return (
        <g>
          <rect x={0} y={0} width={W} height={CHAO} fill="#CFE3C4" />
          <Janela x={80} y={440} w={380} h={330} ceu="#A9DCEB" />
          {/* sofá laranja à esquerda */}
          <rect x={-60} y={1060} width={440} height={200} rx={40} fill="#D8743E" />
          <rect x={-80} y={1200} width={490} height={130} rx={34} fill="#C4622F" />
          <rect x={-40} y={1330} width={24} height={60} fill="#4A2F1E" />
          <rect x={340} y={1330} width={24} height={60} fill="#4A2F1E" />
          <rect x={20} y={1110} width={120} height={100} rx={26} fill="#F2C14E" />
          <Chao />
        </g>
      );
    case 'escritorio':
      return (
        <g>
          <Riscas a="#EAD9B6" b="#E2CDA2" />
          <rect x={-40} y={1080} width={480} height={30} fill="#7A4E2B" />
          <rect x={-20} y={1110} width={24} height={280} fill="#5C3A1F" />
          <rect x={400} y={1110} width={24} height={280} fill="#5C3A1F" />
          <rect x={40} y={860} width={290} height={190} rx={14} fill="#2B2620" />
          <rect x={56} y={876} width={258} height={158} rx={6} fill="#9ED3E6" />
          <rect x={165} y={1050} width={40} height={32} fill="#2B2620" />
          <Chao />
        </g>
      );
    case 'janela':
      return (
        <g>
          <Riscas a="#EBD8A5" b="#E3CB8E" />
          <Janela x={170} y={380} w={740} h={760} ceu="#A9DCEB" />
          <Chao />
        </g>
      );
    case 'varanda':
      return (
        <g>
          <rect x={0} y={0} width={W} height={CHAO} fill="#A9DCEB" />
          <circle cx={880} cy={520} r={90} fill="#F6C343" />
          {[[60, 900, 160], [250, 960, 130], [760, 940, 170], [930, 1000, 150]].map(([x, y, w], i) => (
            <rect key={i} x={x} y={y} width={w} height={CHAO - y} fill="#86B8CC" />
          ))}
          <rect x={0} y={1080} width={W} height={20} fill="#3E4A55" />
          {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 70} y={1100} width={12} height={CHAO - 1100} fill="#3E4A55" />)}
          <Chao cor="#C9744A" />
        </g>
      );
    default: // classico: ao ar livre, céu, nuvens, colinas
      return (
        <g>
          <rect x={0} y={0} width={W} height={CHAO} fill="#BFE0E4" />
          <circle cx={860} cy={560} r={80} fill="#F6C343" />
          <ellipse cx={(t * 20) % 1300 - 120} cy={500} rx={110} ry={36} fill="#fff" />
          <ellipse cx={((t * 14 + 600) % 1300) - 120} cy={640} rx={80} ry={28} fill="#fff" />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M0 ${1150 + k * 80} ${Array.from({ length: 13 }, (_, i) => `Q ${i * 90 + 45} ${1110 + k * 80} ${(i + 1) * 90} ${1150 + k * 80}`).join(' ')} L1080 ${CHAO} L0 ${CHAO} Z`} fill={['#9C8AD0', '#8673C2', '#7461B0'][k]} />
          ))}
          <Chao />
        </g>
      );
  }
};
