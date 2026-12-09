"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Livro, STATUS_LABEL } from "@/tipos/livro";
import ProgressoLeitura from "@/componentes/ProgressoLeitura/ProgressoLeitura";
import "@/componentes/LivroCard/LivroCard.css";

interface LivroCardProps {
  livro: Livro;
  onDelete: (id: number) => void;
}

export default function LivroCard({ livro, onDelete }: LivroCardProps) {
  const [capaQuebrada, setCapaQuebrada] = useState(false);

  return (
    <div className="card">
      <Link href={`/biblioteca/${livro.id}`} className="card-capa">
        {capaQuebrada ? (
          <div className="card-img card-sem-capa">Sem capa</div>
        ) : (
          <Image
            src={livro.capa}
            alt={livro.titulo}
            width={300}
            height={450}
            className="card-img"
            onError={() => setCapaQuebrada(true)}
          />
        )}
        <span className={`selo selo-${livro.status}`}>{STATUS_LABEL[livro.status]}</span>
      </Link>

      <h2>{livro.titulo}</h2>
      <p>{livro.autor}</p>

      <div className="card-progresso">
        <ProgressoLeitura paginaAtual={livro.paginaAtual} totalPaginas={livro.totalPaginas} />
      </div>

      <div className="btn-acoes">
        <Link href={`/livros/${livro.id}/editar`}>Editar</Link>

        <button onClick={() => onDelete?.(livro.id)}>Excluir</button>
      </div>
    </div>
  );
}
