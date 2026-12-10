/* Server side of the enquiry flow: keep the enquiry, tell the team, acknowledge the visitor,
   and say honestly whether any of it worked. Used by app/api/enquiries.
   Never import this from a client component.

   Where an enquiry goes:
     1. MongoDB (MONGODB_URI)            the list at /admin/enquiries
     2. Email (SMTP_*)                    the people who receive enquiries (see mailer.ts)
     3. Webhook (ENQUIRY_WEBHOOK_URL)     a Teams, Slack or Google Chat channel, or an automation tool
   Any one of the three counts as delivered. The visitor also gets an acknowledgement by email. */

import { createHmac, randomInt, timingSafeEqual } from 'crypto';
import { connectMongo } from './mongodb';
import { Enquiry } from './models/Enquiry';
import { regionFromTimezone, type EnquiryInputData } from './enquiryFields';
import { mailConfigured, notifyRecipients, sendMail } from './mailer';
import { SITE_URL } from './site';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O or 1/I, so a reference can be read out on a call

export function newReference(now = new Date()): string {
  const d = now.toISOString().slice(2, 10).replace(/-/g, '');
  let tail = '';
  for (let i = 0; i < 4; i++) tail += ALPHABET[randomInt(ALPHABET.length)];
  return `ENQ-${d}-${tail}`;
}

/* ---------- a token that lets the browser that made an enquiry report its booked slot ---------- */
function secret(): string | null {
  const s = process.env.AUTH_SECRET;
  return s && s.length >= 24 ? s : null;
}
export function bookingToken(reference: string): string | null {
  const s = secret();
  return s ? createHmac('sha256', s).update(`enquiry:${reference}`).digest('base64url') : null;
}
export function bookingTokenValid(reference: string, token: string): boolean {
  const expected = bookingToken(reference);
  if (!expected || typeof token !== 'string') return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

/* ---------- a light brake on repeated posts from one address (per server instance) ---------- */
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
export function allowed(key: string, limit: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return true;
}
export function clientKey(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd ? fwd.split(',')[0] : req.headers.get('x-real-ip') || 'unknown').trim();
}

/* ---------- what the team is told ---------- */
type Saved = EnquiryInputData & { reference: string; region: string; suspect: boolean };

// What a visitor typed goes into a chat channel. Take out the characters chat tools read as
// links or mentions (<url|label>, [label](url), @channel), so a message cannot dress up a link.
const plain = (s: string) =>
  s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/</g, '‹').replace(/>/g, '›').replace(/\]\(/g, '] (').replace(/@(?=channel|here|everyone)/gi, '@ ');

const what = (e: Saved) => (e.kind === 'demo' ? 'demo request' : 'message');
const who = (e: Saved) => (e.buyer === 'individual' ? `${e.name} (individual)` : `${e.name} at ${e.company}`);

function lines(e: Saved, clean: (s: string) => string): string[] {
  const out = [
    `${e.suspect ? 'Possible spam. ' : ''}New ${what(e)} from the website: ${e.reference}`,
    clean(who(e)),
    `Licence for: ${e.buyer === 'individual' ? 'an individual' : 'a company (enterprise)'}`,
    `Email: ${clean(e.email)}${e.phone ? `   Phone: ${clean(e.phone)}` : ''}`,
    `Sales region: ${e.region}${e.timezone ? ` (time zone ${clean(e.timezone)})` : ''}`,
  ];
  if (e.message) out.push(`Message: ${clean(e.message)}`);
  if (e.source) out.push(`Asked from: ${clean(e.source)}`);
  if (process.env.MONGODB_URI) out.push(`Open: ${SITE_URL}/admin/enquiries`);
  return out;
}

/**
 * Posts the enquiry to ENQUIRY_WEBHOOK_URL, if one is set.
 * ENQUIRY_WEBHOOK_FORMAT: "text" (default; Slack, Google Chat and classic Teams connectors),
 * "teams" (Teams Workflows, as an Adaptive Card) or "json" (the enquiry itself, for an automation tool or a CRM).
 */
export async function notifyChannel(e: Saved): Promise<{ sent: boolean; error?: string }> {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return { sent: false, error: 'no webhook configured' };
  const format = (process.env.ENQUIRY_WEBHOOK_FORMAT || 'text').toLowerCase();
  const text = lines(e, plain).join('\n');
  let body: unknown;
  if (format === 'json') {
    const { website: _website, elapsedMs: _elapsedMs, ...fields } = e;
    body = { event: 'website.enquiry', ...fields, ...(process.env.MONGODB_URI ? { adminUrl: `${SITE_URL}/admin/enquiries` } : {}) };
  } else if (format === 'teams') {
    body = {
      type: 'message',
      attachments: [
        {
          contentType: 'application/vnd.microsoft.card.adaptive',
          content: {
            $schema: 'http://adaptivecards.io/schemas/adaptive-card.json',
            type: 'AdaptiveCard',
            version: '1.4',
            body: text.split('\n').map((line, i) => ({
              type: 'TextBlock', text: line, wrap: true, ...(i === 0 ? { weight: 'Bolder', size: 'Medium' } : {}),
            })),
          },
        },
      ],
    };
  } else {
    body = { text };
  }
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok ? { sent: true } : { sent: false, error: `webhook answered ${res.status}` };
  } catch (err) {
    return { sent: false, error: (err as Error).message };
  }
}

/** Emails the enquiry to the team (ENQUIRY_NOTIFY_TO). Replying to it replies to the visitor. */
export async function notifyByEmail(e: Saved): Promise<{ sent: boolean; error?: string }> {
  const to = notifyRecipients();
  if (!mailConfigured() || !to.length) return { sent: false, error: 'team email is not configured' };
  return sendMail({
    to,
    replyTo: e.email,
    subject: `${e.suspect ? '[Possible spam] ' : ''}New ${what(e)}: ${who(e)} [${e.reference}]`,
    text: lines(e, (s) => s).join('\n') + '\n\nReply to this email to answer the visitor directly.\n',
  });
}

/** Tells the visitor, by email, that the enquiry arrived and what happens next. */
export async function acknowledge(e: Saved): Promise<{ sent: boolean; error?: string }> {
  if (!mailConfigured() || process.env.ENQUIRY_ACK === '0') return { sent: false, error: 'acknowledgement is off' };
  const first = e.name.split(/\s+/)[0];
  return sendMail({
    to: e.email,
    // a reply from the visitor reaches everyone who received the enquiry
    replyTo: notifyRecipients(),
    subject: `We have your ${what(e)} (${e.reference})`,
    text: [
      `Hi ${first},`,
      '',
      `Thank you for contacting SimplifyQA. Your ${what(e)} is with our team, and someone will reply the same working day.`,
      '',
      `Your reference: ${e.reference}`,
      ...(e.kind === 'demo' ? ['', 'If you picked a time in the calendar, the invite arrives in a separate email.'] : []),
      '',
      'You can reply to this email if you want to add anything.',
      '',
      'The SimplifyQA team',
      'SimplifyQA is a product of Simplify3x Software Private Limited',
      SITE_URL,
    ].join('\n'),
  });
}

/* ---------- keeping the enquiry ---------- */
export type EnquiryResult = {
  reference: string;
  /** Saved in the enquiries list. */
  stored: boolean;
  /** Reached the team by email or by the channel. */
  notified: boolean;
  token: string | null;
};

/**
 * Saves the enquiry, notifies the team and acknowledges the visitor. Each step can fail on its
 * own; the result says which worked. The caller must not tell the visitor "we have it" unless
 * the enquiry was stored or reached the team.
 *
 * `suspect` marks an enquiry that looked like a script. It is still saved, marked, so that a
 * person whose browser tripped the check is not lost; the team is only told about it when it
 * could not be saved, and no acknowledgement goes out.
 */
export async function recordEnquiry(input: EnquiryInputData, suspect = false): Promise<EnquiryResult> {
  const reference = newReference();
  const region = regionFromTimezone(input.timezone);
  const saved: Saved = { ...input, reference, region, suspect };
  const { website: _website, elapsedMs: _elapsedMs, ...fields } = input;

  const tellTeam = async () => {
    const [mail, channel] = await Promise.all([notifyByEmail(saved), notifyChannel(saved)]);
    if (!mail.sent && mailConfigured() && notifyRecipients().length) console.error('[enquiries] team email failed', reference, mail.error);
    if (!channel.sent && process.env.ENQUIRY_WEBHOOK_URL) console.error('[enquiries] channel post failed', reference, channel.error);
    return mail.sent || channel.sent;
  };
  const save = async (notified: boolean) => {
    if (!process.env.MONGODB_URI) return false;
    try {
      await connectMongo();
      await Enquiry.create({
        ...fields,
        reference,
        region,
        notified,
        suspect,
        history: [{ by: 'website', text: `Received from ${input.source || 'the website'}.${suspect ? ' Marked as possible spam.' : ''}` }],
      });
      return true;
    } catch (err) {
      console.error('[enquiries] could not save', reference, (err as Error).message);
      return false;
    }
  };

  let stored = false;
  let notified = false;
  if (suspect) {
    stored = await save(false);
    if (!stored) notified = await tellTeam();
  } else {
    notified = await tellTeam();
    stored = await save(notified);
    if (stored || notified) {
      const ack = await acknowledge(saved);
      if (!ack.sent && mailConfigured() && process.env.ENQUIRY_ACK !== '0') console.error('[enquiries] acknowledgement failed', reference, ack.error);
    }
  }
  return { reference, stored, notified, token: stored ? bookingToken(reference) : null };
}

/** Called when the visitor picks a slot in the calendar after sending the form. */
export async function markSlotBooked(reference: string): Promise<boolean> {
  if (!process.env.MONGODB_URI) return false;
  await connectMongo();
  const doc = await Enquiry.findOne({ reference });
  if (!doc) return false;
  if (!doc.slotBookedAt) {
    doc.slotBookedAt = new Date();
    if (doc.status === 'New' || doc.status === 'Contacted') doc.status = 'Demo booked';
    doc.history.push({ at: new Date(), by: 'website', text: 'Visitor booked a slot in the calendar.' });
    await doc.save();
  }
  return true;
}
