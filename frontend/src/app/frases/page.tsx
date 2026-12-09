"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Frase } from "@/tipos/frase";
import { livroService } from "@/services/livro.services";
import { fraseService } from "@/services/frase.services";
import { ehNaoAutenticado, mensagemErro } from "@/services/api";
import FraseCard from "@/componentes/FraseCard/FraseCard";

interface FraseComLivro extends Frase {
  livroTitulo: string;
}

export default function FrasesPage() {
  const router = useRouter();
  const [frases, setFrases] = useState<FraseComLivro[] | null>(null);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [livroFiltro, setLivroFiltro] = useState("");

  // A API não tem uma rota que lista todas as frases: buscamos cada livro (GET /livros/:id já traz as frases).
  const carregar = useCallback(async () => {
    try {
      const livros = await livroService.listar();
      const completos = await Promise.all(livros.map((l) => livroService.buscar(l.id)));
      setFrases(
        completos.flatMap((l) => (l.frases ?? []).map((f) => ({ ...f, livroTitulo: l.titulo })))
      );
    } catch (e) {
      if (ehNaoAutenticado(e)) router.replace("/login");
      else setErro(mensagemErro(e));
    }
  }, [router]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function excluir(frase: FraseComLivro) {
    if (!window.confirm("Excluir esta frase?")) return;
    try {
      await fraseService.excluir(frase.livroId, frase.id);
      await carregar();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  const livrosComFrases = useMemo(() => {
    const mapa = new Map<number, string>();
    (frases ?? []).forEach((f) => mapa.set(f.livroId, f.livroTitulo));
    return Array.from(mapa.entries());
  }, [frases]);

  const filtradas = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return (frases ?? [])
      .filter(
        (f) =>
          (!termo || f.texto.toLowerCase().includes(termo) || f.comentario?.toLowerCase().includes(termo)) &&
          (!livroFiltro || String(f.livroId) === livroFiltro)
      )
      .sort((a, b) => b.id - a.id);
  }, [frases, busca, livroFiltro]);

  return (
    <div className="pagina pagina-estreita">
      <div className="pagina-topo">
        <h1>Frases favoritas</h1>
      </div>

      {erro && <p className="erro-geral">{erro}</p>}

      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar nas frases"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          aria-label="Buscar frase"
        />
        <select value={livroFiltro} onChange={(e) => setLivroFiltro(e.target.value)} aria-label="Filtrar por livro">
          <option value="">Todos os livros</option>
          {livrosComFrases.map(([livroId, titulo]) => (
            <option key={livroId} value={livroId}>{titulo}</option>
          ))}
        </select>
      </div>

      {frases === null && !erro ? (
        <p className="estado">Carregando...</p>
      ) : filtradas.length === 0 ? (
        <p className="estado">
          {frases && frases.length > 0 ? (
            "Nenhuma frase bate com esses filtros."
          ) : (
            <>Você ainda não salvou frases. Abra um livro na <Link href="/biblioteca">biblioteca</Link> para adicionar a primeira.</>
          )}
        </p>
      ) : (
        <div className="lista-frases">
          {filtradas.map((frase) => (
            <FraseCard key={frase.id} frase={frase} livroTitulo={frase.livroTitulo} onDelete={() => excluir(frase)} />
          ))}
        </div>
      )}
    </div>
  );
}
