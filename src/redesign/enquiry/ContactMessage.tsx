'use client';

/* The message form on the contact page, with its two honest endings:
   "it is with our team" (saved or forwarded) or "it did not reach us, here is the email". */

import { useState } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import EnquiryForm, { type EnquiryOutcome } from './EnquiryForm';
import { openBookDemo } from './bookDemo';
import { supportEmail } from '../data/offices';

export default function ContactMessage() {
  const [outcome, setOutcome] = useState<EnquiryOutcome | null>(null);

  if (outcome?.ok) {
    return (
      <div className="text-center py-6" role="status">
        <CheckCircle2 className="w-9 h-9 mx-auto text-emerald-600" />
        <h3 className="mt-4 font-display text-2xl text-ink-900">Thank you, {outcome.name.split(' ')[0]}.</h3>
        <p className="mt-2 text-[15px] text-ink-500 leading-relaxed max-w-md mx-auto">
          Your message is with our team. Your reference is{' '}
          <b className="font-semibold text-ink-900">{outcome.reference}</b>. We reply to {outcome.email} the same
          working day.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" className="btn-primary" onClick={() => openBookDemo({ source: 'contact, after message' })}>
            Book a demo slot
          </button>
          <button type="button" className="btn-ghost" onClick={() => setOutcome(null)}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {outcome && !outcome.ok && (
        <div className="mb-5 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-900" role="alert">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>
            Your message did not reach us: the site could not record it just now. Please{' '}
            <a href={outcome.mailto} className="font-semibold underline underline-offset-2">
              send it by email
            </a>{' '}
            (your details are already filled in), or write to {supportEmail}.
          </span>
        </div>
      )}
      <EnquiryForm kind="contact" source="contact page" submitLabel="Send message" onDone={setOutcome} />
    </>
  );
}
