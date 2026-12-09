export interface Frase {
  id: number;
  texto: string;
  pagina: number | null;
  comentario: string | null;
  livroId: number;
  createdAt: string;
}

export interface FraseInput {
  texto: string;
  pagina?: number | null;
  comentario?: string | null;
}
