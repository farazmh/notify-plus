import { EmailProvider } from "./email.provider";

export class MockEmailProvider implements EmailProvider {
  async sendEmail(to: string, subject: string, html: string): Promise<boolean> {
    console.log("📨 Mock email sent:");
    console.log({ to, subject, html });
    return true;
  }
}
