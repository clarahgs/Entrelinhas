"use client";

import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Livro, STATUS_LABEL } from "@/tipos/livro";
import { Frase, FraseInput } from "@/tipos/frase";
import { livroService } from "@/services/livro.services";
import { fraseService } from "@/services/frase.services";
import { ehNaoAutenticado, mensagemErro } from "@/services/api";
import ProgressoLeitura from "@/componentes/ProgressoLeitura/ProgressoLeitura";
import FraseCard from "@/componentes/FraseCard/FraseCard";
import FraseForm from "@/componentes/FraseForm/FraseForm";

export default function DetalheLivroPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const livroId = Number(id);

  const [livro, setLivro] = useState<Livro | null>(null);
  const [erro, setErro] = useState("");
  const [editandoFrase, setEditandoFrase] = useState<Frase | null>(null);

  const carregar = useCallback(async () => {
    try {
      setLivro(await livroService.buscar(livroId));
    } catch (e) {
      if (ehNaoAutenticado(e)) router.replace("/login");
      else setErro(mensagemErro(e));
    }
  }, [livroId, router]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function atualizarProgresso(pagina: number) {
    if (!livro) return;
    setErro("");

    const dados: { paginaAtual: number; status?: Livro["status"] } = { paginaAtual: pagina };
    if (livro.totalPaginas && pagina >= livro.totalPaginas) dados.status = "CONCLUIDO";
    else if (pagina > 0 && livro.status === "QUERO_LER") dados.status = "LENDO";

    try {
      await livroService.atualizar(livro.id, dados);
      await carregar();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  async function excluirLivro() {
    if (!window.confirm("Excluir este livro e todas as frases dele?")) return;
    try {
      await livroService.excluir(livroId);
      router.push("/biblioteca");
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  async function adicionarFrase(dados: FraseInput) {
    await fraseService.criar(livroId, dados);
    await carregar();
  }

  async function salvarFrase(dados: FraseInput) {
    if (!editandoFrase) return;
    await fraseService.atualizar(livroId, editandoFrase.id, dados);
    setEditandoFrase(null);
    await carregar();
  }

  async function excluirFrase(fraseId: number) {
    if (!window.confirm("Excluir esta frase?")) return;
    try {
      await fraseService.excluir(livroId, fraseId);
      await carregar();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  if (erro && !livro) {
    return (
      <div className="pagina">
        <p className="erro-geral">{erro}</p>
        <Link href="/biblioteca">Voltar para a biblioteca</Link>
      </div>
    );
  }

  if (!livro) return <p className="estado">Carregando...</p>;

  const frases = livro.frases ?? [];

  return (
    <div className="pagina">
      <p style={{ marginBottom: "1rem" }}>
        <Link href="/biblioteca">Voltar para a biblioteca</Link>
      </p>

      {erro && <p className="erro-geral">{erro}</p>}

      <div className="detalhe">
        <Image src={livro.capa} alt={livro.titulo} width={300} height={450} className="detalhe-capa" />

        <div className="detalhe-info">
          <h1>{livro.titulo}</h1>
          <p className="detalhe-autor">{livro.autor}</p>

          <div className="detalhe-meta">
            <span className={`selo selo-${livro.status}`}>{STATUS_LABEL[livro.status]}</span>
            {livro.genero && <span>{livro.genero}</span>}
            {livro.avaliacao ? (
              <span className="estrelas" aria-label={`${livro.avaliacao} de 5 estrelas`}>
                {"★".repeat(livro.avaliacao)}{"☆".repeat(5 - livro.avaliacao)}
              </span>
            ) : null}
          </div>

          <div className="detalhe-bloco">
            <h2>Progresso</h2>
            <ProgressoLeitura
              paginaAtual={livro.paginaAtual}
              totalPaginas={livro.totalPaginas}
              onAtualizar={atualizarProgresso}
            />
          </div>

          {livro.sinopse && (
            <div className="detalhe-bloco">
              <h2>Sinopse</h2>
              <p>{livro.sinopse}</p>
            </div>
          )}

          {livro.opiniao && (
            <div className="detalhe-bloco">
              <h2>Minha opinião</h2>
              <p>{livro.opiniao}</p>
            </div>
          )}

          <div className="detalhe-acoes">
            <Link href={`/livros/${livro.id}/editar`} className="btn">Editar livro</Link>
            <button className="btn btn-perigo" onClick={excluirLivro}>Excluir livro</button>
          </div>
        </div>
      </div>

      <h2 className="secao-titulo">Frases favoritas deste livro</h2>

      {editandoFrase ? (
        <FraseForm
          key={editandoFrase.id}
          fraseInicial={editandoFrase}
          onSubmit={salvarFrase}
          onCancelar={() => setEditandoFrase(null)}
        />
      ) : (
        <FraseForm onSubmit={adicionarFrase} />
      )}

      <div className="lista-frases">
        {frases.length === 0 ? (
          <p className="estado">Nenhuma frase salva neste livro ainda.</p>
        ) : (
          frases.map((frase) => (
            <FraseCard key={frase.id} frase={frase} onEditar={setEditandoFrase} onDelete={excluirFrase} />
          ))
        )}
      </div>
    </div>
  );
}
