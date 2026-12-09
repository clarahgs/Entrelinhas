"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/componentes/LogoutButton/LogoutButton";
import "@/componentes/Header/Header.css";

export default function Header() {
  const pathname = usePathname();
  const paginaDeAuth = pathname === "/login" || pathname === "/create";
  const ativo = (rota: string) => (pathname.startsWith(rota) ? "ativo" : "");

  return (
    <header className="header">
      <Link href="/" className="header-logo">
        Entre<span>linhas</span>
      </Link>

      <nav className="header-nav">
        {paginaDeAuth ? (
          <>
            <Link href="/login" className={ativo("/login")}>Entrar</Link>
            <Link href="/create" className={ativo("/create")}>Criar conta</Link>
          </>
        ) : (
          <>
            <Link href="/biblioteca" className={ativo("/biblioteca")}>Biblioteca</Link>
            <Link href="/frases" className={ativo("/frases")}>Frases</Link>
            <Link href="/livros/criar" className="header-novo">Novo livro</Link>
            <LogoutButton />
          </>
        )}
      </nav>
    </header>
  );
}
