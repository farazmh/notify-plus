import axios from "axios";
import { WebhookProvider } from "./webhook.provider";

export class HttpWebhookProvider implements WebhookProvider {
  async sendWebhook(url: string, payload: any): Promise<boolean> {
    await axios.post(url, payload, {
      headers: { "Content-Type": "application/json" }
    });
    return true;
  }
}
