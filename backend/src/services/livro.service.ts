import { prisma } from "../prisma/client.js";

export class LivroService {

    private validarDados(dados: {titulo?: string; autor?: string; capa?: string; totalPaginas?: number;}) 
    {
        if (!dados.titulo || !dados.autor || !dados.capa) {
            throw new Error("Título, autor e capa são obrigatórios");
        }

        if (dados.totalPaginas !== undefined && dados.totalPaginas <= 0) {
            throw new Error("O total de páginas deve ser positivo");
        }

        try {
            new URL(dados.capa);
        } catch {
            throw new Error("URL da capa inválida");
        }
    }

    async create(dados: {titulo: string; autor: string; capa: string; genero?: string; sinopse?: string; totalPaginas?: number;}, userId: number) 
    {
        this.validarDados(dados);
        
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

    async update(id:number, userId: number, dados: Partial<{titulo: string; autor: string; capa: string; genero: string | null; sinopse: string | null; totalPaginas: number | null; paginaAtual: number; status: string; avaliacao: number | null; opiniao: string | null; }>)
    {
        return await prisma.livro.updateMany({
            where:{
                id,
                userId,
            },
            data: dados,
        });
    }

}