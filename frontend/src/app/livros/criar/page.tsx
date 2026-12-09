"use client";

import { useRouter } from "next/navigation";
import { LivroInput } from "@/tipos/livro";
import { livroService } from "@/services/livro.services";
import LivroForm from "@/componentes/LivroForm/LivroForm";

export default function CriarLivroPage() {
  const router = useRouter();

  async function criar(dados: LivroInput) {
    await livroService.criar(dados);
    router.push("/biblioteca");
  }

  return (
    <div className="pagina pagina-estreita">
      <h1 style={{ marginBottom: "1.5rem" }}>Adicionar livro</h1>
      <LivroForm textoBotao="Salvar livro" onSubmit={criar} />
    </div>
  );
}
