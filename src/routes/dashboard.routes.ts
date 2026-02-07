import { Router } from "express";
import DashboardController from "../controllers/dashboard.controller";

const router = Router();

router.get("/", DashboardController.home);
router.get("/logs", DashboardController.logs);
router.get("/retries", DashboardController.retries);
router.get("/test", DashboardController.testPage);
router.post("/test", DashboardController.sendTest);

export default router;
