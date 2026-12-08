
import { prisma } from "../prisma/client.js";

export class FraseService {

    async create(dados: { texto: string; pagina?: number; comentario?: string; }, livroId: number, userId: number)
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
        const livro = await prisma.livro.findFirst({
            where: {
                id: livroId,
                userId,
            },
        });

        if (!livro) {
            throw new Error("Livro não encontrado");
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