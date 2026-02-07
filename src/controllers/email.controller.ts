import { Request, Response } from "express";
import NotificationService from "../services/notification.service";

export default class EmailController {
  static async sendEmail(req: Request, res: Response) {
    const { to, subject, html } = req.body;

    if (!to || !subject || !html) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const ok = await NotificationService.sendEmail(to, subject, html);

    return res.json({
      success: ok,
      message: ok ? "Email sent" : "Failed"
    });
  }

  static async sendTemplateEmail(req: Request, res: Response) {
    const { to, template, data } = req.body;

    if (!to || !template) {
      return res.status(400).json({ error: "Missing fields" });
    }

    const ok = await NotificationService.sendTemplate(to, template, data || {});

    return res.json({
      success: ok,
      message: ok ? "Template email sent" : "Failed"
    });
  }
}
