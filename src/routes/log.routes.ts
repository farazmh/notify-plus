import { Router } from "express";
import LogController from "../controllers/log.controller";

const router = Router();

router.get("/", LogController.listLogs);

export default router;
