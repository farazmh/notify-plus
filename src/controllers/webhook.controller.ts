import { Request, Response } from "express";
import NotificationService from "../services/notification.service";

export default class WebhookController {
  static async sendWebhook(req: Request, res: Response) {
    const { url, payload } = req.body;

    if (!url || !payload) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const ok = await NotificationService.sendWebhook(url, payload);

    return res.json({
      success: ok,
      message: ok ? "Webhook sent" : "Failed"
    });
  }
}
