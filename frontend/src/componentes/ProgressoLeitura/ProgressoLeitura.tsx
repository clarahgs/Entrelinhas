"use client";

import { useState } from "react";
import "@/componentes/ProgressoLeitura/ProgressoLeitura.css";

interface ProgressoLeituraProps {
  paginaAtual: number;
  totalPaginas: number | null;
  onAtualizar?: (pagina: number) => Promise<void> | void;
}

export default function ProgressoLeitura({ paginaAtual, totalPaginas, onAtualizar }: ProgressoLeituraProps) {
  const [novaPagina, setNovaPagina] = useState(String(paginaAtual));
  const [salvando, setSalvando] = useState(false);

  const percentual = totalPaginas ? Math.min(100, Math.round((paginaAtual / totalPaginas) * 100)) : null;

  async function atualizar(e: React.FormEvent) {
    e.preventDefault();
    if (!onAtualizar || novaPagina.trim() === "") return;
    setSalvando(true);
    try {
      await onAtualizar(Number(novaPagina));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="progresso">
      {percentual !== null && (
        <div className="progresso-barra" role="progressbar" aria-valuenow={percentual} aria-valuemin={0} aria-valuemax={100}>
          <div className="progresso-preenchido" style={{ width: `${percentual}%` }} />
        </div>
      )}

      <p className="progresso-texto">
        {totalPaginas ? `Página ${paginaAtual} de ${totalPaginas} (${percentual}%)` : `Página ${paginaAtual}`}
      </p>

      {onAtualizar && (
        <form className="progresso-form" onSubmit={atualizar}>
          <input
            type="number"
            min={0}
            max={totalPaginas ?? undefined}
            value={novaPagina}
            onChange={(e) => setNovaPagina(e.target.value)}
            aria-label="Página em que você parou"
          />
          <button type="submit" disabled={salvando}>
            {salvando ? "Salvando..." : "Atualizar página"}
          </button>
        </form>
      )}
    </div>
  );
}
