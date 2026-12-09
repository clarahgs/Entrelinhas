"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createSchema, CreateDados } from "@/app/schemas/create.schema";
import { authService } from "@/services/auth.services";
import { mensagemErro } from "@/services/api";

export default function CreatePage() {
  const router = useRouter();
  const [erro, setErro] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateDados>({ resolver: zodResolver(createSchema) });

  async function onSubmit(dados: CreateDados) {
    setErro("");
    try {
      await authService.criarConta(dados.email, dados.senha);
      router.push("/login");
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  return (
    <div className="auth-box">
      <h1>Criar conta</h1>
      <p className="auth-sub">Comece seu diário de leitura.</p>

      {erro && <p className="erro-geral">{erro}</p>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="campo">
          <label htmlFor="email">E-mail</label>
          <input id="email" type="email" autoComplete="email" {...register("email")} />
          {errors.email && <span className="campo-erro">{errors.email.message}</span>}
        </div>

        <div className="campo">
          <label htmlFor="senha">Senha</label>
          <input id="senha" type="password" autoComplete="new-password" {...register("senha")} />
          {errors.senha && <span className="campo-erro">{errors.senha.message}</span>}
        </div>

        <div className="campo">
          <label htmlFor="confirmarSenha">Repita a senha</label>
          <input id="confirmarSenha" type="password" autoComplete="new-password" {...register("confirmarSenha")} />
          {errors.confirmarSenha && <span className="campo-erro">{errors.confirmarSenha.message}</span>}
        </div>

        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Criando..." : "Criar conta"}
        </button>
      </form>

      <p className="auth-troca">
        Já tem conta? <Link href="/login">Entrar</Link>
      </p>
    </div>
  );
}
