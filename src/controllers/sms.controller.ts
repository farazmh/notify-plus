import { Request, Response } from "express";
import NotificationService from "../services/notification.service";

export default class SmsController {
  static async sendSms(req: Request, res: Response) {
    const { to, message } = req.body;

    if (!to || !message) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const ok = await NotificationService.sendSms(to, message);

    return res.json({
      success: ok,
      message: ok ? "SMS sent" : "Failed"
    });
  }
}
