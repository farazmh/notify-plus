import { Request, Response } from "express";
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

export default class DashboardController {
  static async home(req:Request, res:Response) {
    res.send(`
      <h1>Notify Plus Dashboard</h1>
      <ul>
        <li><a href="/dashboard/logs">View Logs</a></li>
        <li><a href="/dashboard/retries">Retry Queue</a></li>
        <li><a href="/dashboard/test">Send Test Notification</a></li>
      </ul>
    `);
  }

  static async logs(req:Request, res:Response) {
    const logs = await prisma.notificationLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 50
    });

    let html = "<h1>Logs</h1><a href='/dashboard'>Home</a><br/><br/>";
    html += "<table border='1' cellpadding='5'><tr><th>Type</th><th>To</th><th>Status</th><th>Provider</th><th>Error</th><th>Date</th></tr>";

    logs.forEach(l => {
      html += `<tr>
        <td>${l.type}</td>
        <td>${l.to}</td>
        <td>${l.status}</td>
        <td>${l.provider}</td>
        <td>${l.error || ""}</td>
        <td>${l.createdAt}</td>
      </tr>`;
    });

    html += "</table>";
    res.send(html);
  }

  static async retries(req:Request, res:Response) {
    const retries = await prisma.notificationRetry.findMany({
      orderBy: { createdAt: "desc" }
    });

    let html = "<h1>Retry Queue</h1><a href='/dashboard'>Home</a><br/><br/>";
    html += "<table border='1' cellpadding='5'><tr><th>Type</th><th>To</th><th>Attempts</th><th>Status</th><th>Next Retry</th></tr>";

    retries.forEach(r => {
      html += `<tr>
        <td>${r.type}</td>
        <td>${r.to}</td>
        <td>${r.attempts}</td>
        <td>${r.status}</td>
        <td>${r.nextRetryAt}</td>
      </tr>`;
    });

    html += "</table>";
    res.send(html);
  }

  static async testPage(req:Request, res:Response) {
    res.send(`
      <h1>Send Test Notification</h1>
      <a href="/dashboard">Home</a>
      <br/><br/>
      <form method="POST" action="/dashboard/test">
        <label>Type:</label>
        <select name="type">
          <option value="email">Email</option>
          <option value="sms">SMS</option>
          <option value="webhook">Webhook</option>
        </select>
        <br/><br/>

        <label>To:</label>
        <input name="to" />
        <br/><br/>

        <label>Message:</label>
        <input name="message" />
        <br/><br/>

        <label>Webhook payload (JSON):</label>
        <input name="payload" />
        <br/><br/>

        <button type="submit">Send</button>
      </form>
    `)
  }

  static async sendTest(req:Request, res:Response) {
    console.log("Test notification payload:", req.body);
    const { type, to, message, payload } = req.body;

    let ok = false;

    if (type === "email") {
      ok = await NotificationService.sendEmail(to, "Test Email", message);
    } else if (type === "sms") {
      ok = await NotificationService.sendSms(to, message);
    } else if (type === "webhook") {
      ok = await NotificationService.sendWebhook(to, JSON.parse(payload || "{}"));
    }

    res.send(`<p>Result: ${ok ? "Success" : "Failed"}</p><a href="/dashboard/test">Back</a>`);
  }
}