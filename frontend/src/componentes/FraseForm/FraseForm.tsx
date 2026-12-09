"use client";

import { useState } from "react";
import { Frase, FraseInput } from "@/tipos/frase";
import { mensagemErro } from "@/services/api";
import "@/componentes/FraseForm/FraseForm.css";

interface FraseFormProps {
  fraseInicial?: Frase;
  onSubmit: (dados: FraseInput) => Promise<void>;
  onCancelar?: () => void;
}

export default function FraseForm({ fraseInicial, onSubmit, onCancelar }: FraseFormProps) {
  const [texto, setTexto] = useState(fraseInicial?.texto ?? "");
  const [pagina, setPagina] = useState(fraseInicial?.pagina?.toString() ?? "");
  const [comentario, setComentario] = useState(fraseInicial?.comentario ?? "");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    setEnviando(true);

    const vazio = fraseInicial ? null : undefined;

    try {
      await onSubmit({
        texto: texto.trim(),
        pagina: pagina.trim() ? Number(pagina) : vazio,
        comentario: comentario.trim() ? comentario.trim() : vazio,
      });
      if (!fraseInicial) {
        setTexto("");
        setPagina("");
        setComentario("");
      }
    } catch (e) {
      setErro(mensagemErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="frase-form" onSubmit={enviar}>
      {erro && <p className="erro-geral">{erro}</p>}

      <div className="campo">
        <label htmlFor="frase-texto">Frase</label>
        <textarea id="frase-texto" rows={3} value={texto} onChange={(e) => setTexto(e.target.value)} required />
      </div>

      <div className="frase-form-linha">
        <div className="campo">
          <label htmlFor="frase-pagina">Página</label>
          <input id="frase-pagina" type="number" min={1} value={pagina} onChange={(e) => setPagina(e.target.value)} />
        </div>

        <div className="campo">
          <label htmlFor="frase-comentario">Comentário</label>
          <input id="frase-comentario" value={comentario} onChange={(e) => setComentario(e.target.value)} />
        </div>
      </div>

      <div className="frase-form-botoes">
        <button className="btn" type="submit" disabled={enviando}>
          {fraseInicial ? "Salvar frase" : "Adicionar frase"}
        </button>
        {onCancelar && (
          <button className="btn btn-sec" type="button" onClick={onCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  );
}
