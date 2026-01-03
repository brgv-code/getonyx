import type { EmailClient } from "./client";

export interface SendEmailOptions {
  to: string | string[];
  from: string;
  subject: string;
  html?: string;
  text?: string;
  react?: React.ReactElement;
  replyTo?: string;
  cc?: string | string[];
  bcc?: string | string[];
}

export async function sendEmail(
  client: EmailClient,
  options: SendEmailOptions
): Promise<{ id: string }> {
  const result = await client.emails.send({
    to: options.to,
    from: options.from,
    subject: options.subject,
    html: options.html,
    text: options.text,
    react: options.react,
    reply_to: options.replyTo,
    cc: options.cc,
    bcc: options.bcc,
  });

  if (result.error) {
    throw new Error(`Failed to send email: ${result.error.message}`);
  }

  return { id: result.data?.id || "" };
}

