"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Livro, STATUS_LABEL, StatusLeitura } from "@/tipos/livro";
import { livroService } from "@/services/livro.services";
import { ehNaoAutenticado, mensagemErro } from "@/services/api";
import LivroGrid from "@/componentes/LivroGrid/LivroGrid";

export default function BibliotecaPage() {
  const router = useRouter();
  const [livros, setLivros] = useState<Livro[] | null>(null);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState<"" | StatusLeitura>("");
  const [genero, setGenero] = useState("");
  const [ordem, setOrdem] = useState("recentes");

  const carregar = useCallback(async () => {
    try {
      setLivros(await livroService.listar());
    } catch (e) {
      if (ehNaoAutenticado(e)) router.replace("/login");
      else setErro(mensagemErro(e));
    }
  }, [router]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function excluir(id: number) {
    if (!window.confirm("Excluir este livro e todas as frases dele?")) return;
    try {
      await livroService.excluir(id);
      await carregar();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  const generos = useMemo(
    () => Array.from(new Set((livros ?? []).map((l) => l.genero).filter(Boolean))) as string[],
    [livros]
  );

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    const lista = (livros ?? []).filter(
      (l) =>
        (!termo || l.titulo.toLowerCase().includes(termo) || l.autor.toLowerCase().includes(termo)) &&
        (!status || l.status === status) &&
        (!genero || l.genero === genero)
    );

    if (ordem === "titulo") lista.sort((a, b) => a.titulo.localeCompare(b.titulo));
    else if (ordem === "avaliacao") lista.sort((a, b) => (b.avaliacao ?? 0) - (a.avaliacao ?? 0));
    else lista.sort((a, b) => b.id - a.id);

    return lista;
  }, [livros, busca, status, genero, ordem]);

  return (
    <div className="pagina">
      <div className="pagina-topo">
        <h1>Biblioteca</h1>
        <Link href="/livros/criar" className="btn">Adicionar livro</Link>
      </div>

      {erro && <p className="erro-geral">{erro}</p>}

      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar por título ou autor"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          aria-label="Buscar livro"
        />

        <select value={status} onChange={(e) => setStatus(e.target.value as "" | StatusLeitura)} aria-label="Filtrar por status">
          <option value="">Todos os status</option>
          {(Object.keys(STATUS_LABEL) as StatusLeitura[]).map((s) => (
            <option key={s} value={s}>{STATUS_LABEL[s]}</option>
          ))}
        </select>

        <select value={genero} onChange={(e) => setGenero(e.target.value)} aria-label="Filtrar por gênero">
          <option value="">Todos os gêneros</option>
          {generos.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>

        <select value={ordem} onChange={(e) => setOrdem(e.target.value)} aria-label="Ordenar">
          <option value="recentes">Mais recentes</option>
          <option value="titulo">Título (A-Z)</option>
          <option value="avaliacao">Melhor avaliados</option>
        </select>
      </div>

      {livros === null && !erro ? (
        <p className="estado">Carregando...</p>
      ) : (
        <LivroGrid
          livros={filtrados}
          onDelete={excluir}
          vazio={
            livros && livros.length > 0
              ? "Nenhum livro bate com esses filtros."
              : "Sua biblioteca está vazia. Adicione o primeiro livro."
          }
        />
      )}
    </div>
  );
}
