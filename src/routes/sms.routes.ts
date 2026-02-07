import { Router } from "express";
import SmsController from "../controllers/sms.controller";

const router = Router();

router.post("/", SmsController.sendSms);

export default router;
