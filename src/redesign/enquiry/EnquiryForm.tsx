'use client';

/* The enquiry form, used in the "Book a demo" dialog and on the contact page.

   It asks for the least a person can give and still get a useful reply: who it is for
   (my company or myself), a name, an email, the company when it is for a company, and an
   optional message. The rest (application, technologies, team size) is asked by a person
   on the first reply.

   It posts to /api/enquiries. If the site could neither save nor forward the enquiry, the
   form says so and hands the visitor an email with their details already written: it never
   shows "received" for something that reached nobody. */

import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import {
  BUYERS, BUYER_LABEL, EnquiryInputChecked, fieldErrors, type Buyer, type EnquiryKind,
} from '../../lib/enquiryFields';
import { supportEmail } from '../data/offices';

export type EnquiryOutcome =
  | { ok: true; reference: string; token: string | null; name: string; email: string }
  | { ok: false; mailto: string; name: string; email: string };

type Props = {
  kind: EnquiryKind;
  /** Where on the site the form is shown, kept with the enquiry. */
  source: string;
  /** Starting choice for "Who is it for?". */
  buyer?: Buyer;
  /** Starting text for the message box, for example the package built on the pricing page. */
  interest?: string;
  submitLabel: string;
  onDone: (outcome: EnquiryOutcome) => void;
  footer?: ReactNode;
};

const input =
  'mt-1.5 w-full h-11 px-3.5 rounded-xl border border-ink-900/10 bg-white text-[14.5px] text-ink-900 placeholder:text-ink-400 ' +
  'focus:outline-none focus:border-[var(--enq-accent,#B91D2D)] focus:ring-2 focus:ring-[var(--enq-accent,#B91D2D)]/15 aria-[invalid=true]:border-brand-500';
const label = 'block text-[12.5px] font-medium text-ink-700';
const optional = <span className="font-normal text-ink-400">(optional)</span>;

export default function EnquiryForm({ kind, source, buyer: startBuyer = 'company', interest = '', submitLabel, onDone, footer }: Props) {
  const [buyer, setBuyer] = useState<Buyer>(startBuyer);
  const [v, setV] = useState({ name: '', email: '', company: '', phone: '', message: interest, website: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const openedAt = useRef(Date.now());

  const set = (key: keyof typeof v) => (e: { target: { value: string } }) => setV((cur) => ({ ...cur, [key]: e.target.value }));

  // The visitor's own details as an email, for when the site cannot take the enquiry.
  const mailto = () => {
    const lines = [
      `Name: ${v.name}`,
      buyer === 'company' ? `Company: ${v.company}` : 'Licence for: myself (individual)',
      `Email: ${v.email}`,
      v.phone && `Phone: ${v.phone}`,
      v.message && `\n${v.message}`,
    ].filter(Boolean);
    const from = buyer === 'company' ? v.company || v.name : v.name;
    const subject = kind === 'demo' ? `Demo request from ${from}` : `Message from ${from}`;
    return `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    const params = new URLSearchParams(window.location.search);
    let timezone = '';
    try {
      timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch {
      /* older browsers: the team sets the region by hand */
    }
    const payload = {
      kind,
      buyer,
      name: v.name,
      email: v.email,
      company: buyer === 'company' ? v.company : '',
      phone: v.phone,
      message: v.message,
      website: v.website,
      timezone,
      source,
      pageUrl: window.location.href.slice(0, 500),
      referrer: document.referrer.slice(0, 500),
      utm: {
        source: params.get('utm_source') || '', medium: params.get('utm_medium') || '', campaign: params.get('utm_campaign') || '',
      },
      elapsedMs: Date.now() - openedAt.current,
    };
    const checked = EnquiryInputChecked.safeParse(payload);
    if (!checked.success) {
      setErrors(fieldErrors(checked.error));
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(checked.data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.status === 201 && body.ok) {
        onDone({ ok: true, reference: body.reference, token: body.token ?? null, name: v.name, email: v.email });
      } else if (res.status === 400 && body.errors) {
        setErrors(body.errors);
      } else if (res.status === 429) {
        setErrors({ form: 'Too many requests from this network. Please try again in a few minutes.' });
      } else {
        onDone({ ok: false, mailto: mailto(), name: v.name, email: v.email });
      }
    } catch {
      onDone({ ok: false, mailto: mailto(), name: v.name, email: v.email });
    } finally {
      setBusy(false);
    }
  }

  const err = (key: string) =>
    errors[key] ? (
      <span className="mt-1 block text-[12px] text-brand-700" role="alert">
        {errors[key]}
      </span>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-4">
      <fieldset>
        <legend className={label}>Who is it for?</legend>
        <div className="mt-1.5 inline-flex p-1 rounded-full border border-ink-900/10 bg-white" role="radiogroup" aria-label="Who is it for?">
          {BUYERS.map((b) => (
            <button
              key={b}
              type="button"
              role="radio"
              aria-checked={buyer === b}
              onClick={() => setBuyer(b)}
              className={`h-9 px-4 rounded-full text-[13.5px] font-medium transition-colors ${
                buyer === b ? 'text-white bg-ink-900' : 'text-ink-600 hover:text-ink-900'
              }`}
            >
              {BUYER_LABEL[b]}
            </button>
          ))}
        </div>
        <p className="mt-1.5 text-[12px] text-ink-400">
          {buyer === 'company'
            ? 'An enterprise licence for your team or company.'
            : 'An individual licence, for your own work.'}
        </p>
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-4">
        <label className={label}>
          Full name
          <input className={input} value={v.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} />
          {err('name')}
        </label>
        <label className={label}>
          {buyer === 'company' ? 'Work email' : 'Email'}
          <input
            className={input}
            type="email"
            value={v.email}
            onChange={set('email')}
            autoComplete="email"
            placeholder={buyer === 'company' ? 'you@company.com' : 'you@example.com'}
            aria-invalid={!!errors.email}
          />
          {err('email')}
        </label>
        {buyer === 'company' && (
          <label className={label}>
            Company
            <input className={input} value={v.company} onChange={set('company')} autoComplete="organization" aria-invalid={!!errors.company} />
            {err('company')}
          </label>
        )}
        <label className={label}>
          Phone {optional}
          <input className={input} type="tel" value={v.phone} onChange={set('phone')} autoComplete="tel" aria-invalid={!!errors.phone} />
          {err('phone')}
        </label>
      </div>

      <label className={label}>
        {kind === 'demo' ? <>What would you like to see? {optional}</> : 'Your message'}
        <textarea
          className={`${input} h-auto py-2.5 resize-y`}
          rows={kind === 'demo' ? 3 : 5}
          maxLength={2000}
          value={v.message}
          onChange={set('message')}
          placeholder={kind === 'demo' ? 'The application you test and what you would like us to show.' : ''}
          aria-invalid={!!errors.message}
        />
        {err('message')}
      </label>

      {/* Not for people: left empty by a visitor, filled by a script. */}
      <div aria-hidden className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} />
        </label>
      </div>

      {err('form')}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full text-[14.5px] font-medium text-white disabled:opacity-70 bg-[var(--enq-accent,#B91D2D)] hover:brightness-110 transition"
        >
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          {busy ? 'Sending' : submitLabel}
          {!busy && <ArrowRight className="w-4 h-4" />}
        </button>
        {footer}
      </div>
      <p className="text-[12px] leading-relaxed text-ink-400">
        We reply the same working day. We use these details only to answer you. See our{' '}
        <a href="/privacy" className="underline underline-offset-2 hover:text-ink-700">
          privacy notice
        </a>
        .
      </p>
    </form>
  );
}
