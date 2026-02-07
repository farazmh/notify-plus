import { Router } from "express";
import WebhookController from "../controllers/webhook.controller";

const router = Router();

router.post("/", WebhookController.sendWebhook);

export default router;
