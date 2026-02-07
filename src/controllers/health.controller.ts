import { Request, Response } from "express";

export default class HealthController {
  static health(req: Request, res: Response) {
    return res.json({ status: "ok", service: "notify-plus" });
  }
}
