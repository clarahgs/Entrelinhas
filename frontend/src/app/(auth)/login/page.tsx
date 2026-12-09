"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginDados } from "@/app/schemas/login.schema";
import { authService } from "@/services/auth.services";
import { mensagemErro } from "@/services/api";

export default function LoginPage() {
  const router = useRouter();
  const [erro, setErro] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDados>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(dados: LoginDados) {
    setErro("");
    try {
      await authService.login(dados.email, dados.senha);
      router.push("/biblioteca");
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  return (
    <div className="auth-box">
      <h1>Entrar</h1>
      <p className="auth-sub">Continue de onde você parou na leitura.</p>

      {erro && <p className="erro-geral">{erro}</p>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input id="email" type="email" autoComplete="email" {...register("email")} />
          {errors.email && <span className="campo-erro">{errors.email.message}</span>}
        </div>

        <div className="campo">
          <label htmlFor="senha">Senha</label>
          <input id="senha" type="password" autoComplete="current-password" {...register("senha")} />
          {errors.senha && <span className="campo-erro">{errors.senha.message}</span>}
        </div>

        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <p className="auth-troca">
        Ainda não tem conta? <Link href="/create">Criar conta</Link>
      </p>
    </div>
  );
}
