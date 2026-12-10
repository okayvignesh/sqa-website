'use client';

/* /admin/enquiries: every demo request and message from the website, newest first.
   The team sets the owner, moves the status along and keeps notes here. */

import { useEffect, useMemo, useState } from 'react';
import { CalendarCheck, ChevronDown, Download, Loader2, Mail, Search, User } from 'lucide-react';
import { ENQUIRY_REGIONS, ENQUIRY_STATUSES, type Buyer, type EnquiryStatus } from '../../../../src/lib/enquiryFields';

export type EnquiryRow = {
  _id: string;
  reference: string;
  kind: 'demo' | 'contact';
  name: string;
  email: string;
  /** Who the licence is for: a company (enterprise) or one person (individual). */
  buyer: Buyer;
  company: string;
  phone: string;
  timezone: string;
  region: string;
  message: string;
  source: string;
  status: EnquiryStatus;
  owner: string;
  notes: string;
  notified: boolean;
  /** Looked like a script when it arrived; hidden until asked for. */
  suspect: boolean;
  slotBookedAt: string;
  createdAt: string;
  history: Array<{ at: string; by: string; text: string }>;
};

const STATUS_STYLE: Record<EnquiryStatus, string> = {
  New: 'bg-brand-50 text-brand-700 border-brand-200',
  Contacted: 'bg-amber-50 text-amber-800 border-amber-200',
  'Demo booked': 'bg-sky-50 text-sky-800 border-sky-200',
  'Demo done': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Pilot: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Closed: 'bg-ink-100 text-ink-600 border-ink-200',
};

/**
 * A date and time in the reader's own time zone. The server cannot know that zone, so the first
 * paint shows the time in UTC and the browser swaps in the local time once the page is live.
 */
function When({ iso }: { iso: string }) {
  const [local, setLocal] = useState('');
  useEffect(() => {
    setLocal(
      new Date(iso).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
    );
  }, [iso]);
  if (!iso) return null;
  return <time dateTime={iso}>{local || `${iso.slice(0, 16).replace('T', ' ')} UTC`}</time>;
}

export default function EnquiriesList({ initial, loadError }: { initial: EnquiryRow[]; loadError: boolean }) {
  const [rows, setRows] = useState(initial);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<'All' | EnquiryStatus>('All');
  const [region, setRegion] = useState('All regions');
  const [showSuspect, setShowSuspect] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [saving, setSaving] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);

  const suspects = useMemo(() => rows.filter((r) => r.suspect).length, [rows]);
  const counts = useMemo(() => {
    const real = rows.filter((r) => showSuspect || !r.suspect);
    const c: Record<string, number> = { All: real.length };
    for (const s of ENQUIRY_STATUSES) c[s] = 0;
    for (const r of real) c[r.status] = (c[r.status] || 0) + 1;
    return c;
  }, [rows, showSuspect]);

  const shown = useMemo(() => {
    const query = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (r.suspect && !showSuspect) return false;
      if (status !== 'All' && r.status !== status) return false;
      if (region !== 'All regions' && r.region !== region) return false;
      if (!query) return true;
      return [r.name, r.email, r.company, r.reference, r.owner].some((v) => (v || '').toLowerCase().includes(query));
    });
  }, [rows, q, status, region, showSuspect]);

  async function save(id: string, change: Partial<Pick<EnquiryRow, 'status' | 'region' | 'owner' | 'notes'>>) {
    setSaving(id);
    setFailed(null);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(change),
      });
      if (!res.ok) throw new Error(String(res.status));
      const { enquiry } = await res.json();
      setRows((prev) => prev.map((r) => (r._id === id ? { ...r, ...enquiry } : r)));
    } catch {
      setFailed(id);
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl tracking-tight">Enquiries</h1>
          <p className="mt-1 text-[14px] text-ink-500">
            Demo requests and messages from the website. Set the owner, move the status along, keep notes.
          </p>
        </div>
        <a
          href="/api/admin/enquiries?format=csv"
          className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-ink-900 text-white text-[13px] font-medium hover:bg-ink-800 transition-colors"
        >
          <Download className="w-4 h-4" /> Download as CSV
        </a>
      </div>

      {loadError && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-900">
          The enquiries could not be read. Check that MONGODB_URI is set and the database is reachable.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        {(['All', ...ENQUIRY_STATUSES] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            className={`h-9 px-3.5 rounded-full border text-[13px] font-medium transition-colors ${
              status === s ? 'bg-ink-900 text-white border-ink-900' : 'bg-white text-ink-600 border-ink-200 hover:border-ink-300'
            }`}
          >
            {s} <span className={status === s ? 'text-white/70' : 'text-ink-400'}>{counts[s] ?? 0}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <label className="relative flex-1">
          <Search className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, email, company, reference or owner"
            className="w-full h-10 pl-10 pr-3 rounded-xl border border-ink-200 bg-white text-[13.5px] focus:outline-none focus:border-brand-400"
          />
        </label>
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          aria-label="Sales region"
          className="h-10 px-3 rounded-xl border border-ink-200 bg-white text-[13.5px]"
        >
          {['All regions', ...ENQUIRY_REGIONS].map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>

      {suspects > 0 && (
        <label className="flex items-center gap-2 text-[13px] text-ink-500">
          <input type="checkbox" checked={showSuspect} onChange={(e) => setShowSuspect(e.target.checked)} className="accent-brand-600" />
          Show {suspects} possible spam {suspects === 1 ? 'entry' : 'entries'} (sent by what looked like a script)
        </label>
      )}

      <div className="rounded-2xl border border-ink-200/70 bg-white overflow-hidden">
        {shown.length === 0 ? (
          <div className="px-6 py-14 text-center text-[14px] text-ink-500">
            {rows.length === 0 ? 'No enquiries yet. They appear here as soon as someone sends the form on the website.' : 'Nothing matches these filters.'}
          </div>
        ) : (
          <ul className="divide-y divide-ink-100">
            {shown.map((r) => {
              const isOpen = open === r._id;
              return (
                <li key={r._id}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : r._id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-4 sm:px-6 py-4 flex items-center gap-4 hover:bg-ink-50/60"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="text-[14.5px] font-semibold text-ink-900 truncate">{r.name}</span>
                        <span className="text-[13.5px] text-ink-500 truncate">{r.buyer === 'individual' ? 'Individual' : r.company}</span>
                        {r.buyer === 'individual' && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-violet-800 border border-violet-200 bg-violet-50 rounded-full px-2 py-0.5">
                            <User className="w-3 h-3" /> Individual licence
                          </span>
                        )}
                        {r.suspect && (
                          <span className="text-[11px] text-amber-800 border border-amber-200 bg-amber-50 rounded-full px-2 py-0.5">
                            Possible spam
                          </span>
                        )}
                        {r.kind === 'contact' && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-ink-500 border border-ink-200 rounded-full px-2 py-0.5">
                            <Mail className="w-3 h-3" /> Message
                          </span>
                        )}
                        {r.slotBookedAt && (
                          <span className="inline-flex items-center gap-1 text-[11px] text-sky-800 border border-sky-200 bg-sky-50 rounded-full px-2 py-0.5">
                            <CalendarCheck className="w-3 h-3" /> Slot booked
                          </span>
                        )}
                      </div>
                      <div className="mt-1 text-[12.5px] text-ink-400">
                        {r.reference} · <When iso={r.createdAt} /> · {r.region}
                        {r.owner ? ` · ${r.owner}` : ' · no owner yet'}
                      </div>
                    </div>
                    <span className={`shrink-0 text-[12px] font-medium border rounded-full px-2.5 py-1 ${STATUS_STYLE[r.status]}`}>
                      {r.status}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-ink-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-6 pb-6 grid lg:grid-cols-2 gap-6 bg-ink-50/40">
                      <dl className="grid grid-cols-[120px_1fr] gap-x-3 gap-y-2 text-[13.5px] pt-4">
                        <Field label="Email" value={<a className="text-brand-700 underline underline-offset-2" href={`mailto:${r.email}`}>{r.email}</a>} />
                        <Field label="Phone" value={r.phone} />
                        <Field label="Licence for" value={r.buyer === 'individual' ? 'An individual' : `A company: ${r.company}`} />
                        <Field label="Time zone" value={r.timezone} />
                        <Field label="Message" value={r.message} />
                        <Field label="Asked from" value={r.source} />
                        <Field label="Slot booked" value={r.slotBookedAt ? <When iso={r.slotBookedAt} /> : ''} />
                        <Field label="Team notified" value={r.notified ? 'Yes' : 'No (saved only)'} />
                      </dl>

                      <div className="pt-4 space-y-3">
                        <label className="block text-[12.5px] font-medium text-ink-600">
                          Sales region <span className="font-normal text-ink-400">(guessed from the visitor's time zone; correct it if needed)</span>
                          <select
                            value={r.region}
                            onChange={(e) => save(r._id, { region: e.target.value })}
                            className="mt-1 w-full h-10 px-3 rounded-xl border border-ink-200 bg-white text-[13.5px]"
                          >
                            {ENQUIRY_REGIONS.map((x) => (
                              <option key={x}>{x}</option>
                            ))}
                          </select>
                        </label>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <label className="block text-[12.5px] font-medium text-ink-600">
                            Status
                            <select
                              value={r.status}
                              onChange={(e) => save(r._id, { status: e.target.value as EnquiryStatus })}
                              className="mt-1 w-full h-10 px-3 rounded-xl border border-ink-200 bg-white text-[13.5px]"
                            >
                              {ENQUIRY_STATUSES.map((s) => (
                                <option key={s}>{s}</option>
                              ))}
                            </select>
                          </label>
                          <label className="block text-[12.5px] font-medium text-ink-600">
                            Owner
                            <input
                              defaultValue={r.owner}
                              onBlur={(e) => e.target.value.trim() !== r.owner && save(r._id, { owner: e.target.value })}
                              placeholder="Who is handling this"
                              className="mt-1 w-full h-10 px-3 rounded-xl border border-ink-200 bg-white text-[13.5px]"
                            />
                          </label>
                        </div>
                        <label className="block text-[12.5px] font-medium text-ink-600">
                          Notes
                          <textarea
                            defaultValue={r.notes}
                            onBlur={(e) => e.target.value.trim() !== r.notes && save(r._id, { notes: e.target.value })}
                            rows={3}
                            placeholder="What was agreed, next step, when to follow up"
                            className="mt-1 w-full px-3 py-2 rounded-xl border border-ink-200 bg-white text-[13.5px]"
                          />
                        </label>
                        <div className="text-[12px] text-ink-400 flex items-center gap-2 min-h-[18px]">
                          {saving === r._id && (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving
                            </>
                          )}
                          {failed === r._id && <span className="text-brand-700">Could not save. Try again.</span>}
                          {saving !== r._id && failed !== r._id && 'Changes save when you leave a field.'}
                        </div>
                        <ol className="space-y-1.5 border-t border-ink-200/70 pt-3">
                          {r.history
                            .slice()
                            .reverse()
                            .map((h, i) => (
                              <li key={i} className="text-[12.5px] text-ink-500">
                                <span className="text-ink-400"><When iso={h.at} /></span> · {h.by} · {h.text}
                              </li>
                            ))}
                        </ol>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  if (!value) return null;
  return (
    <>
      <dt className="text-ink-400">{label}</dt>
      <dd className="text-ink-800 whitespace-pre-wrap break-words">{value}</dd>
    </>
  );
}
