import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { z } from 'zod';
import { connectMongo } from '../../../../../src/lib/mongodb';
import { Enquiry } from '../../../../../src/lib/models/Enquiry';
import { requireAdmin } from '../../../../../src/lib/auth';
import { ENQUIRY_REGIONS, ENQUIRY_STATUSES } from '../../../../../src/lib/enquiryFields';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const Patch = z
  .object({
    status: z.enum(ENQUIRY_STATUSES).optional(),
    region: z.enum(ENQUIRY_REGIONS).optional(),
    owner: z.string().trim().max(120).optional(),
    notes: z.string().trim().max(5000).optional(),
  })
  .refine((v) => Object.values(v).some((x) => x !== undefined), 'Nothing to change.');

/** PATCH /api/admin/enquiries/:id: change the status, the sales region, the owner or the notes. Each change is kept in the history. */
export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  let user;
  try {
    user = await requireAdmin();
  } catch (err) {
    const status = (err as Error & { status?: number }).status;
    if (status === 401) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    throw err;
  }
  const { id } = await ctx.params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const parsed = Patch.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });

  await connectMongo();
  const doc = await Enquiry.findById(id);
  if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const changes: string[] = [];
  const { status, region, owner, notes } = parsed.data;
  if (region !== undefined && region !== doc.region) {
    changes.push(`Region: ${doc.region} to ${region}.`);
    doc.region = region;
  }
  if (status !== undefined && status !== doc.status) {
    changes.push(`Status: ${doc.status} to ${status}.`);
    doc.status = status;
  }
  if (owner !== undefined && owner !== doc.owner) {
    changes.push(owner ? `Owner: ${owner}.` : 'Owner cleared.');
    doc.owner = owner;
  }
  if (notes !== undefined && notes !== doc.notes) {
    changes.push('Notes updated.');
    doc.notes = notes;
  }
  if (changes.length) {
    doc.history.push({ at: new Date(), by: user.email, text: changes.join(' ') });
    await doc.save();
  }
  return NextResponse.json({
    enquiry: {
      _id: String(doc._id),
      status: doc.status,
      region: doc.region,
      owner: doc.owner,
      notes: doc.notes,
      history: doc.history.map((h) => ({ at: h.at ? new Date(h.at).toISOString() : '', by: h.by, text: h.text })),
    },
  });
}
