// O estilo «mundo»: vídeos em 3D, feitos de blocos, com a câmara a mudar de ângulo a cada plano.
// O plano (educativos/<endereco>.json com "estilo": "mundo") traz as falas; cada fala tem 1 a 3
// "planos" de câmara, que repartem entre si o tempo dela. Ver docs/estilo-mundo.md.
export type Plano3D = {
  cena: string; camara?: string;
  estado?: string;            // cerebro: alarme | calmo · pessoa: stress | calmo | feliz
  de?: number; ate?: number;  // vaso-sanguineo: abertura (0 fechado, 1 aberto), do início ao fim do plano
  particulas?: string;        // vaso-sanguineo e boca: stress | nitrato | gas | nenhuma
  percurso?: string;          // corpo: desce | sobe
  elixir?: boolean;           // boca: a onda de elixir varre as bactérias
  planta?: string;            // folhas | flor | raiz (por omissão, a do vídeo)
  local?: string;             // comer: cozinha | sala
  modo?: string;              // cozinhar: vapor | agua
};
export type Beat3D = { texto: string; enfase?: string[]; planos: Plano3D[]; t0: number; t1: number; palavras: [string, number][] };
export type PlanoMundo = { titulo: string; capa: { texto: string; destaque?: string; cena?: string }; planta: string; pessoa?: { pele?: string; cabelo?: string; camisola?: string }; beats: Beat3D[]; duracao: number };
export type PropsMundo = { plano: PlanoMundo; audio: string | null };
