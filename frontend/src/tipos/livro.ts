import { Frase } from "@/tipos/frase";

export type StatusLeitura = "QUERO_LER" | "LENDO" | "CONCLUIDO" | "PAUSADO";

export const STATUS_LABEL: Record<StatusLeitura, string> = {
  QUERO_LER: "Quero ler",
  LENDO: "Lendo",
  CONCLUIDO: "Concluído",
  PAUSADO: "Pausado",
};

export interface Livro {
  id: number;
  titulo: string;
  autor: string;
  capa: string;
  genero: string | null;
  sinopse: string | null;
  totalPaginas: number | null;
  paginaAtual: number;
  status: StatusLeitura;
  avaliacao: number | null;
  opiniao: string | null;
  userId: number;
  createdAt: string;
  frases?: Frase[]; // só vem em GET /livros/:id
}

export interface LivroInput {
  titulo: string;
  autor: string;
  capa: string;
  genero?: string | null;
  sinopse?: string | null;
  totalPaginas?: number | null;
  paginaAtual?: number;
  status?: StatusLeitura;
  avaliacao?: number | null;
  opiniao?: string | null;
}
