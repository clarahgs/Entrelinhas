import Link from "next/link";
import { Frase } from "@/tipos/frase";
import "@/componentes/FraseCard/FraseCard.css";

interface FraseCardProps {
  frase: Frase;
  livroTitulo?: string; // usado na página de frases, que mistura vários livros
  onDelete: (id: number) => void;
  onEditar?: (frase: Frase) => void;
}

export default function FraseCard({ frase, livroTitulo, onDelete, onEditar }: FraseCardProps) {
  return (
    <figure className="frase-card">
      <blockquote>
        <span className="frase-texto">{frase.texto}</span>
      </blockquote>

      {frase.comentario && <p className="frase-comentario">{frase.comentario}</p>}

      <figcaption className="frase-info">
        {livroTitulo && <Link href={`/biblioteca/${frase.livroId}`}>{livroTitulo}</Link>}
        {frase.pagina && <span>página {frase.pagina}</span>}
      </figcaption>

      <div className="frase-acoes">
        {onEditar && <button onClick={() => onEditar(frase)}>Editar</button>}
        <button className="frase-excluir" onClick={() => onDelete(frase.id)}>Excluir</button>
      </div>
    </figure>
  );
}
