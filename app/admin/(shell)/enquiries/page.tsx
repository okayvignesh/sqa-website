import EnquiriesList, { type EnquiryRow } from './EnquiriesList';
import { connectMongo } from '../../../../src/lib/mongodb';
import { Enquiry } from '../../../../src/lib/models/Enquiry';

export const dynamic = 'force-dynamic';

const iso = (d: unknown) => (d ? new Date(d as string | Date).toISOString() : '');

async function listAll(): Promise<{ rows: EnquiryRow[]; error: boolean }> {
  try {
    await connectMongo();
    const docs = await Enquiry.find({}).sort({ createdAt: -1 }).limit(1000).lean();
    return {
      error: false,
      rows: docs.map((d: any) => ({
        _id: String(d._id),
        reference: d.reference,
        kind: d.kind,
        name: d.name,
        email: d.email,
        company: d.company,
        jobTitle: d.jobTitle || '',
        phone: d.phone || '',
        location: d.location || '',
        region: d.region || 'Other',
        teamSize: d.teamSize || '',
        interests: d.interests || [],
        message: d.message || '',
        source: d.source || '',
        status: d.status,
        owner: d.owner || '',
        notes: d.notes || '',
        notified: !!d.notified,
        suspect: !!d.suspect,
        slotBookedAt: iso(d.slotBookedAt),
        createdAt: iso(d.createdAt),
        history: (d.history || []).map((h: any) => ({ at: iso(h.at), by: h.by || '', text: h.text || '' })),
      })),
    };
  } catch {
    return { rows: [], error: true };
  }
}

export default async function Page() {
  const { rows, error } = await listAll();
  return <EnquiriesList initial={rows} loadError={error} />;
}
