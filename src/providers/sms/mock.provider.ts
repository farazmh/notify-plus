import { SmsProvider } from "./sms.provider";

export class MockSmsProvider implements SmsProvider {
  async sendSms(to: string, message: string): Promise<boolean> {
    console.log("📱 Mock SMS sent:", { to, message });
    return true;
  }
}
