import { SmsProvider } from "./sms.provider";
import twilio from "twilio";

export class TwilioSmsProvider implements SmsProvider {
  private client;

  constructor() {
    this.client = twilio(
      process.env.TWILIO_SID,
      process.env.TWILIO_TOKEN
    );
  }

  async sendSms(to: string, message: string): Promise<boolean> {
    await this.client.messages.create({
      to,
      from: process.env.TWILIO_FROM,
      body: message,
    });

    return true;
  }
}
