import { NextResponse } from 'next/server';
import { connectMongo } from '../../../../src/lib/mongodb';
import { Enquiry } from '../../../../src/lib/models/Enquiry';
import { requireAdmin } from '../../../../src/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const COLUMNS = [
  'reference', 'createdAt', 'kind', 'status', 'owner', 'name', 'email', 'company', 'jobTitle', 'phone',
  'location', 'region', 'teamSize', 'interests', 'message', 'source', 'slotBookedAt', 'notes', 'suspect',
] as const;

// Quote every cell, and stop spreadsheet programs from running a cell that starts like a formula.
function cell(value: unknown): string {
  let s = value instanceof Date ? value.toISOString() : Array.isArray(value) ? value.join('; ') : String(value ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

/** GET /api/admin/enquiries: the enquiries, newest first. Add ?format=csv to download them as a sheet. */
export async function GET(req: Request) {
  try {
    await requireAdmin();
  } catch (err) {
    const status = (err as Error & { status?: number }).status;
    if (status === 401) return NextResponse.json({ error: 'Unauthenticated' }, { status: 401 });
    if (status === 403) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    throw err;
  }
  await connectMongo();
  const docs = await Enquiry.find({}).sort({ createdAt: -1 }).limit(5000).lean();

  if (new URL(req.url).searchParams.get('format') === 'csv') {
    const rows = docs.map((d) => COLUMNS.map((c) => cell((d as Record<string, unknown>)[c])).join(','));
    const csv = '﻿' + [COLUMNS.join(','), ...rows].join('\r\n');
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="website-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  }
  return NextResponse.json({ enquiries: docs });
}
