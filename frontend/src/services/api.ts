const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

// O token fica num cookie httpOnly, então o navegador precisa enviá-lo (credentials: "include").
export async function api<T = void>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    credentials: "include",
    ...opcoes,
    headers: opcoes.body ? { "Content-Type": "application/json" } : undefined,
  });

  if (!resposta.ok) {
    const corpo = await resposta.json().catch(() => null);
    throw new ApiError(corpo?.message ?? "Não foi possível falar com o servidor", resposta.status);
  }

  const texto = await resposta.text();
  return (texto ? JSON.parse(texto) : undefined) as T;
}

export function ehNaoAutenticado(erro: unknown): boolean {
  return erro instanceof ApiError && erro.status === 401;
}

export function mensagemErro(erro: unknown): string {
  return erro instanceof Error ? erro.message : "Algo deu errado. Tente de novo.";
}
