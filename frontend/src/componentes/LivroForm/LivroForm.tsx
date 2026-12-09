"use client";

import { useState } from "react";
import { Livro, LivroInput, STATUS_LABEL, StatusLeitura } from "@/tipos/livro";
import { mensagemErro } from "@/services/api";
import "@/componentes/LivroForm/LivroForm.css";

interface LivroFormProps {
  livroInicial?: Livro; // se vier preenchido, o formulário está em modo de edição
  textoBotao: string;
  onSubmit: (dados: LivroInput) => Promise<void>;
}

export default function LivroForm({ livroInicial, textoBotao, onSubmit }: LivroFormProps) {
  const [f, setF] = useState({
    titulo: livroInicial?.titulo ?? "",
    autor: livroInicial?.autor ?? "",
    capa: livroInicial?.capa ?? "",
    genero: livroInicial?.genero ?? "",
    sinopse: livroInicial?.sinopse ?? "",
    totalPaginas: livroInicial?.totalPaginas?.toString() ?? "",
    paginaAtual: String(livroInicial?.paginaAtual ?? 0),
    status: (livroInicial?.status ?? "QUERO_LER") as StatusLeitura,
    avaliacao: livroInicial?.avaliacao?.toString() ?? "",
    opiniao: livroInicial?.opiniao ?? "",
  });
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const campo =
    (nome: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setF({ ...f, [nome]: e.target.value });

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);

    // Ao editar, campo vazio vira null (limpa no banco). Ao criar, o campo é omitido.
    const vazio = livroInicial ? null : undefined;
    const texto = (v: string) => (v.trim() ? v.trim() : vazio);
    const numero = (v: string) => (v.trim() ? Number(v) : vazio);

    try {
      await onSubmit({
        titulo: f.titulo.trim(),
        autor: f.autor.trim(),
        capa: f.capa.trim(),
        genero: texto(f.genero),
        sinopse: texto(f.sinopse),
        totalPaginas: numero(f.totalPaginas),
        paginaAtual: f.paginaAtual.trim() ? Number(f.paginaAtual) : 0,
        status: f.status,
        avaliacao: numero(f.avaliacao),
        opiniao: texto(f.opiniao),
      });
    } catch (e) {
      setErro(mensagemErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="livro-form" onSubmit={enviar}>
      {erro && <p className="erro-geral">{erro}</p>}

      <div className="campo">
        <label htmlFor="titulo">Título</label>
        <input id="titulo" value={f.titulo} onChange={campo("titulo")} required />
      </div>

      <div className="campo">
        <label htmlFor="autor">Autor</label>
        <input id="autor" value={f.autor} onChange={campo("autor")} required />
      </div>

      <div className="campo">
        <label htmlFor="capa">Link da capa</label>
        <input id="capa" type="url" placeholder="https://..." value={f.capa} onChange={campo("capa")} required />
      </div>

      <div className="campo">
        <label htmlFor="genero">Gênero</label>
        <input id="genero" value={f.genero} onChange={campo("genero")} />
      </div>

      <div className="campo">
        <label htmlFor="sinopse">Sinopse</label>
        <textarea id="sinopse" rows={3} value={f.sinopse} onChange={campo("sinopse")} />
      </div>

      <div className="livro-form-linha">
        <div className="campo">
          <label htmlFor="totalPaginas">Total de páginas</label>
          <input id="totalPaginas" type="number" min={1} value={f.totalPaginas} onChange={campo("totalPaginas")} />
        </div>

        <div className="campo">
          <label htmlFor="paginaAtual">Página atual</label>
          <input id="paginaAtual" type="number" min={0} value={f.paginaAtual} onChange={campo("paginaAtual")} />
        </div>
      </div>

      <div className="livro-form-linha">
        <div className="campo">
          <label htmlFor="status">Status</label>
          <select id="status" value={f.status} onChange={campo("status")}>
            {(Object.keys(STATUS_LABEL) as StatusLeitura[]).map((s) => (
              <option key={s} value={s}>{STATUS_LABEL[s]}</option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="avaliacao">Avaliação</label>
          <select id="avaliacao" value={f.avaliacao} onChange={campo("avaliacao")}>
            <option value="">Sem avaliação</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{"★".repeat(n)}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="campo">
        <label htmlFor="opiniao">Sua opinião</label>
        <textarea id="opiniao" rows={4} value={f.opiniao} onChange={campo("opiniao")} />
      </div>

      <button className="btn" type="submit" disabled={enviando}>
        {enviando ? "Salvando..." : textoBotao}
      </button>
    </form>
  );
}
