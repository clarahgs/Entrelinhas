import { api } from "@/services/api";
import { Livro, LivroInput } from "@/tipos/livro";

export const livroService = {
  listar: () => api<Livro[]>("/livros"),

  buscar: (id: number) => api<Livro>(`/livros/${id}`),

  criar: (dados: LivroInput) => api("/livros", { method: "POST", body: JSON.stringify(dados) }),

  atualizar: (id: number, dados: Partial<LivroInput>) =>
    api(`/livros/${id}`, { method: "PUT", body: JSON.stringify(dados) }),

  excluir: (id: number) => api(`/livros/${id}`, { method: "DELETE" }),
};
