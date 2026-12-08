import { FraseController } from "../controller/frase.controller.js";
import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();
const fraseController = new FraseController();

router.use(authMiddleware);

router.post('/:livroId/frases', fraseController.create);
router.get('/:livroId/frases', fraseController.findAll);
router.put('/:livroId/frases/:id', fraseController.update);
router.delete('/:livroId/frases/:id', fraseController.delete);

export { router as fraseRoutes };
