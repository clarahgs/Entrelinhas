
import { prisma } from "../prisma/client.js";

export class FraseService {

    private validarDados(dados: {texto?: string; pagina?: number | null;}) 
    {
        if (dados.texto !== undefined && !dados.texto.trim()) {
            throw new Error("O texto da frase não pode ser vazio");
        }

        if (dados.pagina !== undefined && dados.pagina !== null) {
            if (!Number.isInteger(dados.pagina) || dados.pagina <= 0) {
                throw new Error("A página deve ser um número inteiro positivo");
            }
        }
    }

    async create(dados: { texto: string; pagina?: number; comentario?: string; }, livroId: number, userId: number)
    {
        this.validarDados(dados);

        const livro = await prisma.livro.findFirst({
            where: {
                id: livroId,
                userId,
            },
        });

        if (!livro) {
            throw new Error("Livro não encontrado");
        }

        if (dados.pagina !== undefined && livro.totalPaginas !== null) {
            if (dados.pagina > livro.totalPaginas) {
                throw new Error("A página da frase não pode ultrapassar o total de páginas do livro");
            }
        }

        return await prisma.frase.create({
            data: {
                ...dados,
                livroId,
            },
        });
    }

    async findAll(livroId: number, userId: number)
    {
        const livro = await prisma.livro.findFirst({
            where: {
                id: livroId,
                userId,
            },
        });

        if (!livro) {
            throw new Error("Livro não encontrado");
        }

        return await prisma.frase.findMany({
            where: {
                livroId,
            },
        });
    }

    async update(id: number, livroId: number, userId: number, dados: Partial<{ texto: string; pagina: number | null; comentario: string | null; }>)
    {
        this.validarDados(dados);

        const livro = await prisma.livro.findFirst({
            where: {
                id: livroId,
                userId,
            },
        });

        if (!livro) {
            throw new Error("Livro não encontrado");
        }

        if (dados.pagina !== undefined && dados.pagina !== null && livro.totalPaginas !== null) 
        {
            if (dados.pagina > livro.totalPaginas) 
            {
                throw new Error("A página da frase não pode ultrapassar o total de páginas do livro");
            }
        }

        return await prisma.frase.updateMany({
            where: {
                id,
                livroId,
            },
            data: dados,
        });
    }

    async delete(id: number, livroId: number, userId: number)
    {
        const livro = await prisma.livro.findFirst({
            where: {
                id: livroId,
                userId,
            },
        });

        if (!livro) {
            throw new Error("Livro não encontrado");
        }

        return await prisma.frase.deleteMany({
            where: {
                id,
                livroId,
            },
        });
    }

}