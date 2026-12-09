import { z } from "zod";

export const createSchema = z
  .object({
    email: z.string().min(1, "Informe seu e-mail").email("E-mail inválido"),
    senha: z.string().min(6, "A senha precisa ter pelo menos 6 caracteres"),
    confirmarSenha: z.string().min(1, "Repita a senha"),
  })
  .refine((d) => d.senha === d.confirmarSenha, {
    message: "As senhas não são iguais",
    path: ["confirmarSenha"],
  });

export type CreateDados = z.infer<typeof createSchema>;
