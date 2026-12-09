"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Livro, LivroInput } from "@/tipos/livro";
import { livroService } from "@/services/livro.services";
import { ehNaoAutenticado, mensagemErro } from "@/services/api";
import LivroForm from "@/componentes/LivroForm/LivroForm";

export default function EditarLivroPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const livroId = Number(id);

  const [livro, setLivro] = useState<Livro | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    livroService
      .buscar(livroId)
      .then(setLivro)
      .catch((e) => {
        if (ehNaoAutenticado(e)) router.replace("/login");
        else setErro(mensagemErro(e));
      });
  }, [livroId, router]);

  async function salvar(dados: LivroInput) {
    await livroService.atualizar(livroId, dados);
    router.push(`/biblioteca/${livroId}`);
  }

  if (erro) return <p className="erro-geral" style={{ margin: "2rem" }}>{erro}</p>;
  if (!livro) return <p className="estado">Carregando...</p>;

  return (
    <div className="pagina pagina-estreita">
      <h1 style={{ marginBottom: "1.5rem" }}>Editar livro</h1>
      <LivroForm livroInicial={livro} textoBotao="Salvar alterações" onSubmit={salvar} />
    </div>
  );
}
