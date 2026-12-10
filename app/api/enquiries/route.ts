import { NextResponse } from 'next/server';
import { EnquiryInputChecked, fieldErrors } from '../../../src/lib/enquiryFields';
import { allowed, clientKey, recordEnquiry } from '../../../src/lib/enquiries';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY = 20_000;

/**
 * POST /api/enquiries: a demo request or a message from the website.
 *
 * 201 { ok: true, reference, stored, notified, token }  the enquiry reached the team: saved in the list,
 *                                                        sent to the team by email or channel, or both
 * 400 { ok: false, errors }                              a field is missing or wrong
 * 413 { ok: false }                                      far larger than the form can produce
 * 429 { ok: false }                                      too many from one address in ten minutes
 * 503 { ok: false }                                      it could be neither saved nor sent; the page then
 *                                                        offers email and the calendar and does not say "received"
 */
export async function POST(req: Request) {
  if (!allowed(`enq:${clientKey(req)}`, 5)) {
    return NextResponse.json({ ok: false, error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
  }

  // The form is a few hundred characters; refuse anything far beyond it before reading it.
  if (Number(req.headers.get('content-length') || 0) > MAX_BODY) {
    return NextResponse.json({ ok: false, error: 'Request too large.' }, { status: 413 });
  }
  let json: unknown;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return NextResponse.json({ ok: false, error: 'Request too large.' }, { status: 413 });
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }
  const parsed = EnquiryInputChecked.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: fieldErrors(parsed.error) }, { status: 400 });
  }
  const input = parsed.data;

  // A filled hidden field or a form sent within two seconds is almost always a script. It is kept
  // all the same, marked as possible spam, because a form-filling browser add-on can trip either
  // check for a real person, and that person was told their request is with us.
  const suspect = input.website !== '' || input.elapsedMs < 2000;

  const result = await recordEnquiry(input, suspect);
  if (!result.stored && !result.notified) {
    return NextResponse.json(
      { ok: false, error: 'We could not record your request just now.' },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true, ...result }, { status: 201 });
}
