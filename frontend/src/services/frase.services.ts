import { api } from "@/services/api";
import { Frase, FraseInput } from "@/tipos/frase";

export const fraseService = {
  listar: (livroId: number) => api<Frase[]>(`/livros/${livroId}/frases`),

  criar: (livroId: number, dados: FraseInput) =>
    api<Frase>(`/livros/${livroId}/frases`, { method: "POST", body: JSON.stringify(dados) }),

  atualizar: (livroId: number, id: number, dados: Partial<FraseInput>) =>
    api(`/livros/${livroId}/frases/${id}`, { method: "PUT", body: JSON.stringify(dados) }),

  excluir: (livroId: number, id: number) =>
    api(`/livros/${livroId}/frases/${id}`, { method: "DELETE" }),
};
