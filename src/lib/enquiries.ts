/* Server side of the enquiry flow: keep the enquiry, tell the team, and say honestly whether either worked.
   Used by app/api/enquiries. Never import this from a client component. */

import { createHmac, randomInt, timingSafeEqual } from 'crypto';
import { connectMongo } from './mongodb';
import { Enquiry } from './models/Enquiry';
import { regionFor, type EnquiryInputData } from './enquiryFields';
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

/* ---------- telling the team ---------- */
type Saved = EnquiryInputData & { reference: string; region: string; suspect: boolean };

// What a visitor typed goes into a chat channel. Take out the characters chat tools read as
// links or mentions (<url|label>, [label](url), @channel), so a message cannot dress up a link.
const plain = (s: string) =>
  s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/</g, '‹').replace(/>/g, '›').replace(/\]\(/g, '] (').replace(/@(?=channel|here|everyone)/gi, '@ ');

function summary(e: Saved): string {
  const lines = [
    `${e.suspect ? 'Possible spam. ' : ''}New ${e.kind === 'demo' ? 'demo request' : 'message'} from the website: ${e.reference}`,
    `${plain(e.name)}${e.jobTitle ? `, ${plain(e.jobTitle)}` : ''} at ${plain(e.company)}`,
    `Email: ${plain(e.email)}${e.phone ? `   Phone: ${plain(e.phone)}` : ''}`,
    `Based in: ${e.location}   Sales region: ${e.region}${e.teamSize ? `   Team size: ${e.teamSize}` : ''}`,
  ];
  if (e.interests.length) lines.push(`Interested in: ${e.interests.join(', ')}`);
  if (e.message) lines.push(`Message: ${plain(e.message)}`);
  if (e.source) lines.push(`Asked from: ${plain(e.source)}`);
  if (process.env.MONGODB_URI) lines.push(`Open: ${SITE_URL}/admin/enquiries`);
  return lines.join('\n');
}

/**
 * Posts the enquiry to ENQUIRY_WEBHOOK_URL, if one is set.
 * ENQUIRY_WEBHOOK_FORMAT: "text" (default; Slack, Google Chat and classic Teams connectors),
 * "teams" (Teams Workflows, as an Adaptive Card) or "json" (the enquiry itself, for an automation tool or a CRM).
 */
export async function notifyTeam(e: Saved): Promise<{ sent: boolean; error?: string }> {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return { sent: false, error: 'no webhook configured' };
  const format = (process.env.ENQUIRY_WEBHOOK_FORMAT || 'text').toLowerCase();
  const text = summary(e);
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

/* ---------- keeping the enquiry ---------- */
export type EnquiryResult = { reference: string; stored: boolean; notified: boolean; token: string | null };

/**
 * Saves the enquiry and notifies the team. Each can fail on its own; the result says which worked.
 * The caller must not tell the visitor "we have it" unless at least one did.
 *
 * `suspect` marks an enquiry that looked like a script. It is still saved, marked, so that a person
 * whose browser tripped the check is not lost; the team's channel is only told about it when it
 * could not be saved.
 */
export async function recordEnquiry(input: EnquiryInputData, suspect = false): Promise<EnquiryResult> {
  const reference = newReference();
  const region = regionFor(input.location);
  const saved: Saved = { ...input, reference, region, suspect };
  const { website: _website, elapsedMs: _elapsedMs, ...fields } = input;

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
  let note: { sent: boolean; error?: string } = { sent: false };
  if (suspect) {
    stored = await save(false);
    if (!stored) note = await notifyTeam(saved);
  } else {
    note = await notifyTeam(saved);
    stored = await save(note.sent);
  }
  if (!note.sent && process.env.ENQUIRY_WEBHOOK_URL && !(suspect && stored)) {
    console.error('[enquiries] could not notify', reference, note.error);
  }
  return { reference, stored, notified: note.sent, token: stored ? bookingToken(reference) : null };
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
