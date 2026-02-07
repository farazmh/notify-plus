import NotificationService from "../services/notification.service";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from '@prisma/adapter-pg';
import dotenv from "dotenv";

dotenv.config();

// Ensure your DATABASE_URL environment variable is loaded (e.g., using dotenv)
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not set');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export async function processRetries() {
  const now = new Date();

  const tasks = await prisma.notificationRetry.findMany({
    where: {
      nextRetryAt: { lte: now },
      attempts: { lt: 5 },
      status: "pending"
    }
  });

  for (const task of tasks) {
    console.log("🔁 Retrying notification:", task.id);

    const ok = await NotificationService.sendEmail(task.to, task.subject || "Notification", task.html || "");

    if (ok) {
      await prisma.notificationRetry.update({
        where: { id: task.id },
        data: { status: "success" }
      });
    } else {
      await prisma.notificationRetry.update({
        where: { id: task.id },
        data: {
          attempts: task.attempts + 1,
          nextRetryAt: new Date(Date.now() + (task.attempts + 1) * 60 * 1000) // exponential-ish backoff
        }
      });
    }
  }
}
