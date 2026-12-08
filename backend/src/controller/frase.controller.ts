
import { Request, Response } from "express";
import { FraseService } from "../services/frase.service.js";
import { AuthPayload } from "../tipos/auth-payload.js";

const fraseService = new FraseService();
function validarId(id: number)
{
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("ID inválido");
    }
}

export class FraseController {
    async create(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload;
        const livroId = Number(req.params.livroId);
        validarId(livroId);
        const dados = req.body;
        const frase = await fraseService.create(dados, livroId, user.id);

        res.status(201).json(frase);
    }

    async findAll(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload;
        const livroId = Number(req.params.livroId);
        validarId(livroId);
        const frases = await fraseService.findAll(livroId, user.id);
        res.status(200).json(frases);
    }

    async update(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload;
        const livroId = Number(req.params.livroId);
        validarId(livroId);
        const id = Number(req.params.id);
        validarId(id);
        const dados = req.body;
        const resultado = await fraseService.update(id, livroId, user.id, dados);

        if (resultado.count === 0) {
            res.status(404).json({ message: "Frase não encontrada" });
            return;
        }

        res.status(200).send();
    }

    async delete(req: Request, res: Response)
    {
        const user = res.locals.user as AuthPayload;
        const livroId = Number(req.params.livroId);
        validarId(livroId);
        const id = Number(req.params.id);
        validarId(id);
        const resultado = await fraseService.delete(id, livroId, user.id);

        if (resultado.count === 0) {
            res.status(404).json({ message: "Frase não encontrada" });
            return;
        }

        res.status(200).send();
    }

}