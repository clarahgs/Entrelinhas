import { LivroController } from "../controller/livro.controller.js";
import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();
const livroController = new LivroController();

// Antes de acessar qualquer rota de livros, o middleware verifica a autenticação.
router.use(authMiddleware);

router.post('/', livroController.create);
router.delete('/:id', livroController.delete);
router.get('/', livroController.findAll);
router.get('/:id', livroController.findById);
router.put('/:id', livroController.update);

export { router as livroRoutes };
