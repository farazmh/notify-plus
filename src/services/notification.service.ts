import { EmailProvider } from "../providers/email/email.provider";
import { MockEmailProvider } from "../providers/email/mock.provider";
// import { SmtpEmailProvider } from "../providers/email/smtp.provider";

import { SmsProvider } from "../providers/sms/sms.provider";
import { MockSmsProvider } from "../providers/sms/mock.provider";
// import { TwilioSmsProvider } from "../providers/sms/twilio.provider";

import { WebhookProvider } from "../providers/webhook/webhook.provider";
import { HttpWebhookProvider } from "../providers/webhook/webhook.provider.impl";

import { renderTemplate } from "../utils/template";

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

class NotificationService {
  private emailProvider: EmailProvider;
  private smsProvider: SmsProvider;
  private webhookProvider: WebhookProvider;

  constructor() {
    // Switch provider based on ENV
    const provider = process.env.EMAIL_PROVIDER || "mock";
    this.webhookProvider = new HttpWebhookProvider();

    if (provider === "smtp") {
      // this.emailProvider = new SmtpEmailProvider();
      throw new Error("SMTP provider not configured yet");
    } else {
      this.emailProvider = new MockEmailProvider();
    }

    const smsProvider = process.env.SMS_PROVIDER || "mock";

    if (smsProvider === "twilio") {
      // this.smsProvider = new TwilioSmsProvider();
      throw new Error("Twilio not configured yet");
    } else {
      this.smsProvider = new MockSmsProvider();
    }
  }

  async sendEmail(to: string, subject: string, html: string) {
    try {
      const ok = await this.emailProvider.sendEmail(to, subject, html);

      // 🔥 If provider returns false → treat as failure
      if (!ok) {
        throw new Error("Provider returned failure");
      }

      await prisma.notificationLog.create({
        data: {
          type: "email",
          to,
          subject,
          provider: this.emailProvider.constructor.name,
          status: ok ? "success" : "failed",
          html
        }
      });

      return ok;

    } catch (err: any) {
      await prisma.notificationLog.create({
        data: {
          type: "email",
          to,
          subject,
          provider: this.emailProvider.constructor.name,
          status: "error",
          error: err.message,
          html
        }
      });

      // 🔥 Add retry queue entry
      await prisma.notificationRetry.create({
        data: {
          type: "email",
          to,
          subject,
          html,
          provider: this.emailProvider.constructor.name,
          attempts: 0,
          nextRetryAt: new Date(Date.now() + 60 * 1000) // retry after 1 min
        }
      });

      return false;
    }
  }

  async sendTemplate(to: string, templateName: string, data: any) {
    const html = renderTemplate(templateName, data);
    const subject = data.subject || "Notification";

    // ⬇️ VERY IMPORTANT: Use sendEmail() so logs are created
    return this.sendEmail(to, subject, html);
  }

  async sendSms(to: string, message: string) {
    try {
      const ok = await this.smsProvider.sendSms(to, message);

      if (!ok) {
        throw new Error("SMS provider returned failure");
      }

      await prisma.notificationLog.create({
        data: {
          type: "sms",
          to,
          provider: this.smsProvider.constructor.name,
          status: "success",
          html: message
        }
      });

      return true;

    } catch (err: any) {
      await prisma.notificationLog.create({
        data: {
          type: "sms",
          to,
          provider: this.smsProvider.constructor.name,
          status: "error",
          error: err.message,
          html: message
        }
      });

      await prisma.notificationRetry.create({
        data: {
          type: "sms",
          to,
          provider: this.smsProvider.constructor.name,
          html: message,
          attempts: 0,
          nextRetryAt: new Date(Date.now() + 60 * 1000)
        }
      });

      return false;
    }
  }

  async sendWebhook(url: string, payload: any) {
    try {
      const ok = await this.webhookProvider.sendWebhook(url, payload);

      // if provider returns false → treat as failure
      if (!ok) throw new Error("Webhook provider returned failure");

      await prisma.notificationLog.create({
        data: {
          type: "webhook",
          to: url,
          provider: this.webhookProvider.constructor.name,
          status: "success",
          html: JSON.stringify(payload)
        }
      });

      return true;

    } catch (err: any) {
      await prisma.notificationLog.create({
        data: {
          type: "webhook",
          to: url,
          provider: this.webhookProvider.constructor.name,
          status: "error",
          error: err.message,
          html: JSON.stringify(payload)
        }
      });

      await prisma.notificationRetry.create({
        data: {
          type: "webhook",
          to: url,
          provider: this.webhookProvider.constructor.name,
          html: JSON.stringify(payload),
          attempts: 0,
          nextRetryAt: new Date(Date.now() + 60_000)
        }
      });

      return false;
    }
  }
}

export default new NotificationService();
