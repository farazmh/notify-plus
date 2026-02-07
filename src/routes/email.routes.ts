import { Router } from "express";
import EmailController from "../controllers/email.controller";

const router = Router();

router.post("/", EmailController.sendEmail);
router.post("/template", EmailController.sendTemplateEmail);

export default router;
