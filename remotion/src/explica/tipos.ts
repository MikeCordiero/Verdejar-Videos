// Vídeos educativos (estilo «explicativo»): o plano em planos/edu-<endereco>.json, já com os
// tempos da voz (tempos.json, de scripts/voz.py). Sem app, sem marca: só a lição.
export type Fala = 'narrador' | 'planta';
export type PlantaEdu = { nome: string; forma?: 'espiga' | 'folhas' | 'erva' | 'suculenta' | 'flor'; cor?: string };
export type Barra = { rotulo: string; valor: number };
export type BeatEdu = {
  texto: string; cena: string; enfase?: string[]; choque?: boolean;
  rotulo?: string;            // molecula / numero: o nome por baixo
  orgao?: string;             // corpo: cerebro | pulmoes | coracao | pele | estomago | intestino
  barras?: Barra[]; eixo?: string;  // grafico
  antes?: string; depois?: string;  // antes-depois
  itens?: string[];           // prato / lista
  local?: string;             // exemplo: secretaria | cama | cozinha | janela | banho | rua | sala
  secao?: string;             // a etiqueta da secção, a partir desta fala («Why it works»)
  frase?: string;             // frase: o texto grande (por omissão, a própria fala)
  mito?: string; facto?: string;    // mito
  numero?: string;          // numero: «20 min», «2x»
  planta?: PlantaEdu;       // troca a planta a partir desta fala
  t0: number; t1: number; palavras: [string, number][];
};
export type PlanoEdu = {
  titulo: string; endereco?: string; capa?: { texto: string; destaque?: string }; tema?: string; fala?: Fala; planta: PlantaEdu; beats: BeatEdu[]; duracao: number;
};
export type PropsEdu = { plano: PlanoEdu; audio: string | null };
