import express from "express";
import dotenv from "dotenv";
import healthRoutes from "./routes/health.routes";
import emailRoutes from "./routes/email.routes";
import logRoutes from "./routes/log.routes";
import smsRoutes from "./routes/sms.routes";
import webhookRoutes from "./routes/webhook.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import { serviceAuth } from "./middleware/serviceAuth";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health route
app.use("/health", healthRoutes);
app.use("/logs", logRoutes);
app.use("/notify/email", emailRoutes);
app.use("/notify/sms", smsRoutes);
app.use("/notify/webhook", webhookRoutes);
app.use("/dashboard", dashboardRoutes);


app.use("/internal/notify/email", serviceAuth, emailRoutes);
app.use("/internal/notify/sms", serviceAuth, smsRoutes);
app.use("/internal/notify/webhook", serviceAuth, webhookRoutes);

export default app;
