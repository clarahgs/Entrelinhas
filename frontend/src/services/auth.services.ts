import { api } from "@/services/api";
import { Usuario } from "@/tipos/auth";

export const authService = {
  criarConta: (email: string, senha: string) =>
    api<Usuario>("/auth/create", { method: "POST", body: JSON.stringify({ email, senha }) }),

  login: (email: string, senha: string) =>
    api<{ success: boolean }>("/auth/login", { method: "POST", body: JSON.stringify({ email, senha }) }),

  logout: () => api<{ success: boolean }>("/auth/logout", { method: "POST" }),
};
