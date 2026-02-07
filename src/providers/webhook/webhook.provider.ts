export interface WebhookProvider {
  sendWebhook(url: string, payload: any): Promise<boolean>;
}
