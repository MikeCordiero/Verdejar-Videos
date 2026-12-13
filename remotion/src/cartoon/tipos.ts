// O plano é o mesmo do estilo de sempre (planos/<endereco>.json), já com os tempos da voz
// (tempos.json, feito por scripts/voz.py). Campos só deste estilo, todos opcionais:
//   beat.etiqueta — a ideia-chave da fala, numa fita colorida no topo (até 4 palavras)
//   beat.carimbo  — um carimbo que cai em cima da cena («NATURAL REPELLENT»)
//   beat.secao    — o título da faixa amarela a partir desta fala (por omissão: o nome da
//                   planta do item, ou o título fixo do plano)
export type Forma = 'folhagem' | 'flor' | 'cato' | 'espada' | 'palmeira' | 'arvore';
export type PlantaCfg = { forma: Forma; vaso?: string; corFlor?: string; bracteas?: boolean; nome?: string };
export type Beat = {
  texto: string; cena: string; enfase?: string[]; choque?: boolean; lugar?: string; seco?: boolean;
  item?: PlantaCfg; etiqueta?: string; carimbo?: string; secao?: string;
  t0: number; t1: number; palavras: [string, number][];
};
export type Plano = {
  artigo: { endereco: string; titulo: string; planta: string };
  titulo?: string; capa?: { texto: string; destaque?: string }; lugar?: string; natal?: boolean; planta: PlantaCfg; beats: Beat[]; duracao: number;
};
export type Props = { plano: Plano; audio: string | null };
