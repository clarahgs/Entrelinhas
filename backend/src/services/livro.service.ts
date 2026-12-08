import { prisma } from "../prisma/client.js";

export class LivroService {

    private validarDados(dados: {titulo?: string; autor?: string; capa?: string; totalPaginas?: number | null; paginaAtual?: number; status?: string; avaliacao?: number | null;})
    {
        if (dados.titulo !== undefined && !dados.titulo.trim()) {
            throw new Error("O título não pode ser vazio");
        }

        if (dados.autor !== undefined && !dados.autor.trim()) {
            throw new Error("O autor não pode ser vazio");
        }

        if (dados.capa !== undefined) {
            try {
                const url = new URL(dados.capa);

                if (url.protocol !== "http:" && url.protocol !== "https:") {
                    throw new Error();
                }
            } catch {
                throw new Error("URL da capa inválida");
            }
        }

        if (dados.totalPaginas !== undefined && dados.totalPaginas !== null) {
            if (!Number.isInteger(dados.totalPaginas) || dados.totalPaginas <= 0) {
                throw new Error("O total de páginas deve ser um número inteiro positivo");
            }
        }

        if (dados.paginaAtual !== undefined) {
            if (!Number.isInteger(dados.paginaAtual) || dados.paginaAtual < 0) {
                throw new Error("A página atual deve ser um número inteiro não negativo");
            }
        }

        if (dados.avaliacao !== undefined && dados.avaliacao !== null) {
            if (!Number.isInteger(dados.avaliacao) || dados.avaliacao < 0 || dados.avaliacao > 5) {
                throw new Error("A avaliação deve ser um número inteiro entre 0 e 5");
            }
        }

        const statusPermitidos = ["QUERO_LER", "LENDO", "CONCLUIDO", "PAUSADO"];

        if (dados.status !== undefined && !statusPermitidos.includes(dados.status)) {
            throw new Error("Status de leitura inválido");
        }
    }


    async create(dados: {titulo: string; autor: string; capa: string; genero?: string; sinopse?: string; totalPaginas?: number; paginaAtual?: number;}, userId: number)
    {
        if (!dados.titulo?.trim() || !dados.autor?.trim() || !dados.capa?.trim()) 
        {
            throw new Error("Título, autor e capa são obrigatórios");
        }
        this.validarDados(dados);

        if (dados.totalPaginas !== undefined && dados.paginaAtual !== undefined) 
        {
            if (dados.paginaAtual > dados.totalPaginas) 
                {
                    throw new Error("A página atual não pode ser maior que o total de páginas");
                }
        }
        
        return await prisma.livro.create({
            data: {
                ...dados,
                userId,
            },
        });
    }

    async delete(id: number, userId: number) 
    {
        return await prisma.livro.deleteMany({
            where: {
                id,
                userId,
            },
        });
    }

    async findAll(userId: number)
    {
        return await prisma.livro.findMany({
            where: {
                userId
            }
        });
    }

    async findById(id: number, userId: number)
    {
        return await prisma.livro.findFirst({
            where: {
                id,
                userId
            },
            include: {
                frases: true
            }
        });
    }
        
    async update(id: number, userId: number, dados: Partial<{titulo: string; autor: string; capa: string; genero: string | null; sinopse: string | null; totalPaginas: number | null; paginaAtual: number; status: string; avaliacao: number | null; opiniao: string | null;}>) 
    {
        this.validarDados(dados);

        const livro = await prisma.livro.findFirst({
            where: {
                id,
                userId,
            },
        });

        if (!livro) {
            return { count: 0 };
        }

        const totalPaginas = dados.totalPaginas !== undefined
            ? dados.totalPaginas
            : livro.totalPaginas;

        const paginaAtual = dados.paginaAtual !== undefined
            ? dados.paginaAtual
            : livro.paginaAtual;

        if (totalPaginas !== null && paginaAtual > totalPaginas) {
            throw new Error("A página atual não pode ser maior que o total de páginas");
        }

        return await prisma.livro.updateMany({
            where: {
                id,
                userId,
            },
            data: dados,
        });
    }
    
}