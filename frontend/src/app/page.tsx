"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Livro } from "@/tipos/livro";
import { livroService } from "@/services/livro.services";
import { mensagemErro } from "@/services/api";
import LivroGrid from "@/componentes/LivroGrid/LivroGrid";

export default function Home() {
  const [livros, setLivros] = useState<Livro[] | null>(null);
  const [logado, setLogado] = useState<boolean | null>(null);
  const [erro, setErro] = useState("");

  const carregar = useCallback(() => {
    livroService
      .listar()
      .then((lista) => {
        setLivros(lista);
        setLogado(true);
      })
      .catch(() => setLogado(false)); // sem cookie válido, a API responde erro e mostramos a apresentação
  }, []);

  useEffect(carregar, [carregar]);

  async function excluir(id: number) {
    if (!window.confirm("Excluir este livro e todas as frases dele?")) return;
    try {
      await livroService.excluir(id);
      carregar();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  if (logado === null) return <p className="estado">Carregando...</p>;

  if (!logado) {
    return (
      <section className="hero">
        <h1>
          Guarde o que você lê e o que <mark>ficou entre as linhas</mark>.
        </h1>
        <p>
          Registre seus livros, acompanhe em que página você parou e salve as frases que
          merecem ser lembradas.
        </p>
        <div className="hero-botoes">
          <Link href="/create" className="btn">Criar minha conta</Link>
          <Link href="/login" className="btn btn-sec">Já tenho conta</Link>
        </div>
      </section>
    );
  }

  const lista = livros ?? [];
  const lendo = lista.filter((l) => l.status === "LENDO");
  const concluidos = lista.filter((l) => l.status === "CONCLUIDO").length;
  const paginasLidas = lista.reduce((soma, l) => soma + l.paginaAtual, 0);
  const avaliados = lista.filter((l) => l.avaliacao);
  const media = avaliados.length
    ? (avaliados.reduce((soma, l) => soma + (l.avaliacao ?? 0), 0) / avaliados.length).toFixed(1)
    : "-";

  return (
    <div className="pagina">
      <div className="pagina-topo">
        <h1>Seu painel</h1>
        <Link href="/livros/criar" className="btn">Adicionar livro</Link>
      </div>

      {erro && <p className="erro-geral">{erro}</p>}

      <div className="stats">
        <div className="stat"><strong>{lista.length}</strong><span>livros na biblioteca</span></div>
        <div className="stat"><strong>{lendo.length}</strong><span>lendo agora</span></div>
        <div className="stat"><strong>{concluidos}</strong><span>concluídos</span></div>
        <div className="stat"><strong>{paginasLidas}</strong><span>páginas lidas</span></div>
        <div className="stat"><strong>{media}</strong><span>avaliação média</span></div>
      </div>

      <h2 className="secao-titulo">Lendo agora</h2>
      <LivroGrid
        livros={lendo}
        onDelete={excluir}
        vazio="Você não está lendo nenhum livro. Abra a biblioteca e mude o status de um deles para Lendo."
      />

      <p style={{ marginTop: "2rem" }}>
        <Link href="/biblioteca">Ver biblioteca completa</Link>
      </p>
    </div>
  );
}
