import { Livro } from "@/tipos/livro";
import LivroCard from "@/componentes/LivroCard/LivroCard";
import "@/componentes/LivroGrid/LivroGrid.css";

interface LivroGridProps {
  livros: Livro[];
  onDelete: (id: number) => void;
  vazio?: string;
}

export default function LivroGrid({ livros, onDelete, vazio = "Nenhum livro por aqui ainda." }: LivroGridProps) {
  if (livros.length === 0) {
    return <p className="estado">{vazio}</p>;
  }

  return (
    <div className="livro-grid">
      {livros.map((livro) => (
        <LivroCard key={livro.id} livro={livro} onDelete={onDelete} />
      ))}
    </div>
  );
}
