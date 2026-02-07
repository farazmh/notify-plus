import { Request, Response, NextFunction } from "express";

export function serviceAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers["x-service-token"];

  if (!token || token !== process.env.SERVICE_TOKEN) {
    return res.status(401).json({ error: "Unauthorized service" });
  }

  next();
}
