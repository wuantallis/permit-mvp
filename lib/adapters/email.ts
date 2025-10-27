export type EmailPayload = {
  to: string[];
  subject: string;
  html: string;
  attachments?: Array<{ filename: string; content: string }>;
};

export type EmailResult = {
  messageId: string;
  status: "queued" | "delivered";
};

export interface EmailAdapter {
  send(payload: EmailPayload): Promise<EmailResult>;
}

class MockEmailAdapter implements EmailAdapter {
  async send(payload: EmailPayload): Promise<EmailResult> {
    console.log("[MockEmailAdapter] send", payload.subject, payload.to.length, "recipient(s)");
    return {
      messageId: `mock-${Date.now()}`,
      status: "delivered"
    };
  }
}

const providers: Record<string, EmailAdapter> = {
  mock: new MockEmailAdapter()
};

const providerName = process.env.EMAIL_PROVIDER ?? "mock";

export const emailAdapter: EmailAdapter = providers[providerName] ?? providers.mock;
