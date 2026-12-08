import { Request, Response } from "express";
import { LivroService } from "../services/livro.service.js";
import { AuthPayload } from "../tipos/auth-payload.js";

const livroService = new LivroService();
function validarId(id: number)
{
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("ID inválido");
    }
}

export class LivroController {

    async create(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload;

        const dados = req.body;
        await livroService.create(dados, user.id);
        res.status(200).send();
    }

    async delete(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload;
        const id = Number(req.params.id);
        validarId(id);
        const resultado = await livroService.delete(id, user.id);

        if (resultado.count === 0) {
            res.status(404).json({ message: "Livro não encontrado" });
            return;
        }

        res.status(200).send();
    }

    async update(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload;
        const id = Number(req.params.id);
        validarId(id);
        const dados = req.body;
        const resultado = await livroService.update(id, user.id, dados);

        if (resultado.count === 0) {
            res.status(404).json({ message: "Livro não encontrado" });
            return;
        }

        res.status(200).send();
    }

    async findAll(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload;

        const livros = await livroService.findAll(user.id);
        res.status(200).json(livros);
    }

    async findById(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload;
        const id = Number(req.params.id);
        validarId(id);
        const livro = await livroService.findById(id, user.id);

        if (!livro) {
            res.status(404).json({ message: "Livro não encontrado" });
            return;
        }

        res.status(200).json(livro);
    }
}