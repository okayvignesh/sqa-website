/* Email for enquiries, over the company's SMTP service. Server only.

   Settings (all in the environment; nothing is sent until SMTP_HOST is set):
     SMTP_HOST, SMTP_PORT (default 587), SMTP_USER, SMTP_PASS, SMTP_SECURE ("true" for port 465)
     ENQUIRY_FROM        the address mail is sent from, e.g. "SimplifyQA <no-reply@your-domain>"
     ENQUIRY_NOTIFY_TO   who receives each new enquiry; one address or several, comma-separated.
                         Left empty, enquiries go to the four people in DEFAULT_NOTIFY_TO below.
     ENQUIRY_ACK         "0" stops the acknowledgement that goes to the visitor */

import nodemailer, { type Transporter } from 'nodemailer';

let transport: Transporter | null = null;

/**
 * Who receives each new enquiry when ENQUIRY_NOTIFY_TO is not set.
 * The product owner's decision for now (December 2026), until there is a shared sales mailbox:
 * the product owner, marketing, the platform head and the website's developer.
 * To change the list without a code change, set ENQUIRY_NOTIFY_TO.
 */
export const DEFAULT_NOTIFY_TO = [
  'naveenkumar.rs@simplify3x.com',
  'ankita.d@simplify3x.com',
  'shreya.g@simplify3x.com',
  'vignesh.v@simplify3x.com',
];

export function mailConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST);
}

/** The team addresses that receive each new enquiry. */
export function notifyRecipients(): string[] {
  const fromSettings = (process.env.ENQUIRY_NOTIFY_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return fromSettings.length ? fromSettings : DEFAULT_NOTIFY_TO;
}

function sender(): string {
  return process.env.ENQUIRY_FROM || process.env.SMTP_USER || '';
}

function getTransport(): Transporter {
  if (transport) return transport;
  const port = Number(process.env.SMTP_PORT || 587);
  transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE === 'true' || port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS || '' } : undefined,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });
  return transport;
}

export type Mail = { to: string | string[]; subject: string; text: string; replyTo?: string | string[] };

/** Sends one plain-text email. Never throws: the result says whether it went. */
export async function sendMail(mail: Mail): Promise<{ sent: boolean; error?: string }> {
  if (!mailConfigured()) return { sent: false, error: 'email is not configured' };
  const from = sender();
  if (!from) return { sent: false, error: 'ENQUIRY_FROM is not set' };
  try {
    await getTransport().sendMail({ from, to: mail.to, subject: mail.subject, text: mail.text, replyTo: mail.replyTo });
    return { sent: true };
  } catch (err) {
    return { sent: false, error: (err as Error).message };
  }
}
