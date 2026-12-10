import { NextResponse } from 'next/server';
import { z } from 'zod';
import { allowed, bookingTokenValid, clientKey, markSlotBooked } from '../../../../src/lib/enquiries';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const Body = z.object({ reference: z.string().regex(/^ENQ-\d{6}-[A-Z0-9]{4}$/), token: z.string().min(20).max(100) });

/** POST /api/enquiries/booked: the visitor picked a slot after sending the form; moves the enquiry to "Demo booked". */
export async function POST(req: Request) {
  if (!allowed(`booked:${clientKey(req)}`, 10)) return NextResponse.json({ ok: false }, { status: 429 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !bookingTokenValid(parsed.data.reference, parsed.data.token)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  try {
    const ok = await markSlotBooked(parsed.data.reference);
    return NextResponse.json({ ok }, { status: ok ? 200 : 404 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
