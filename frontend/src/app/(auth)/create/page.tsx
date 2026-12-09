"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { createSchema, CreateDados } from "@/app/schemas/create.schema";
import { authService } from "@/services/auth.services";
import { mensagemErro } from "@/services/api";

export default function CreatePage() {
  const router = useRouter();
  const [dados, setDados] = useState<CreateDados>({ email: "", senha: "", confirmarSenha: "" });
  const [erro, setErro] = useState("");
  const [erros, setErros] = useState<Partial<Record<keyof CreateDados, string>>>({});
  const [enviando, setEnviando] = useState(false);

  function atualizarCampo(campo: keyof CreateDados, valor: string) {
    setDados((atuais) => ({ ...atuais, [campo]: valor }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");

    const resultado = createSchema.safeParse(dados);
    if (!resultado.success) {
      const novosErros: Partial<Record<keyof CreateDados, string>> = {};
      for (const problema of resultado.error.issues) {
        const campo = problema.path[0] as keyof CreateDados;
        if (!novosErros[campo]) novosErros[campo] = problema.message;
      }
      setErros(novosErros);
      return;
    }

    setErros({});
    setEnviando(true);
    try {
      await authService.criarConta(resultado.data.email, resultado.data.senha);
      router.push("/login");
    } catch (e) {
      setErro(mensagemErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="auth-box">
      <h1>Criar conta</h1>
      <p className="auth-sub">Comece seu diário de leitura.</p>

      {erro && <p className="erro-geral">{erro}</p>}

      <form onSubmit={onSubmit} noValidate>
        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={dados.email}
            onChange={(event) => atualizarCampo("email", event.target.value)}
          />
          {erros.email && <span className="campo-erro">{erros.email}</span>}
        </div>

        <div className="campo">
          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            autoComplete="new-password"
            value={dados.senha}
            onChange={(event) => atualizarCampo("senha", event.target.value)}
          />
          {erros.senha && <span className="campo-erro">{erros.senha}</span>}
        </div>

        <div className="campo">
          <label htmlFor="confirmarSenha">Repita a senha</label>
          <input
            id="confirmarSenha"
            type="password"
            autoComplete="new-password"
            value={dados.confirmarSenha}
            onChange={(event) => atualizarCampo("confirmarSenha", event.target.value)}
          />
          {erros.confirmarSenha && <span className="campo-erro">{erros.confirmarSenha}</span>}
        </div>

        <button className="btn" type="submit" disabled={enviando}>
          {enviando ? "Criando..." : "Criar conta"}
        </button>
      </form>

      <p className="auth-troca">
        Já tem conta? <Link href="/login">Entrar</Link>
      </p>
    </div>
  );
}
