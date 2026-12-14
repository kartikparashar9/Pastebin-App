import { Router } from "express";

import { createPaste, getPasteById } from "../controllers/paste.controller.js";

import validate from "../middlewares/validate.middleware.js";
import { createPasteSchema } from "../validators/paste.validator.js";

const router = Router();

router.post("/", validate(createPasteSchema), createPaste);

router.get("/:id", getPasteById);

export default router;
