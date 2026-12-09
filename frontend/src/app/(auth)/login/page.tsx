"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { authService } from "@/services/auth.services";
import { mensagemErro } from "@/services/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [erroEmail, setErroEmail] = useState("");
  const [erroSenha, setErroSenha] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");

    const emailLimpo = email.trim();
    const emailInvalido = !emailLimpo
      ? "Informe seu e-mail"
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)
        ? "E-mail inválido"
        : "";
    const senhaInvalida = senha ? "" : "Informe sua senha";

    setErroEmail(emailInvalido);
    setErroSenha(senhaInvalida);
    if (emailInvalido || senhaInvalida) return;

    setEnviando(true);
    try {
      await authService.login(emailLimpo, senha);
      router.push("/biblioteca");
    } catch (e) {
      setErro(mensagemErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="auth-box">
      <h1>Entrar</h1>
      <p className="auth-sub">Continue de onde você parou na leitura.</p>

      {erro && <p className="erro-geral">{erro}</p>}

      <form onSubmit={onSubmit} noValidate>
        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          {erroEmail && <span className="campo-erro">{erroEmail}</span>}
        </div>

        <div className="campo">
          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            autoComplete="current-password"
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
          />
          {erroSenha && <span className="campo-erro">{erroSenha}</span>}
        </div>

        <button className="btn" type="submit" disabled={enviando}>
          {enviando ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <p className="auth-troca">
        Ainda não tem conta? <Link href="/create">Criar conta</Link>
      </p>
    </div>
  );
}
