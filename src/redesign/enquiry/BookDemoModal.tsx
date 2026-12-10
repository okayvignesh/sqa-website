'use client';

/**
 * The site-wide "Book a demo" dialog. Mounted once by MarketingChrome.
 *
 * Open it from anywhere with openBookDemo() (./bookDemo); the older
 * BookDemoButton / useBookDemo in ../CalendlyModal fire the same event.
 *
 * Two steps:
 *   1. A short form. It is saved as an enquiry and the team is notified (see /api/enquiries),
 *      so the request is with us even if the visitor never picks a slot.
 *   2. The booking calendar, pre-filled with the visitor's name and email.
 *
 * If the enquiry could not be saved or forwarded, the dialog says so, offers the same
 * details as an email, and still shows the calendar: a booking made there reaches the
 * team through the calendar itself.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CalendarClock, CheckCircle2, Mail, X } from 'lucide-react';
import EnquiryForm, { type EnquiryOutcome } from './EnquiryForm';
import { BOOK_DEMO_EVENT, type BookDemoDetail } from './bookDemo';
import { supportEmail } from '../data/offices';

/** Where slots are booked. Set NEXT_PUBLIC_DEMO_CALENDAR_URL to change it without a code change. */
const CALENDAR_URL = process.env.NEXT_PUBLIC_DEMO_CALENDAR_URL || 'https://calendly.com/ankita-simplify3x/new-meeting';
const IS_CALENDLY = /^https:\/\/calendly\.com\//.test(CALENDAR_URL);
const SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js';
const CSS_HREF = 'https://assets.calendly.com/assets/external/widget.css';

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: { url: string; parentElement: HTMLElement; prefill?: object; utm?: object }) => void;
    };
  }
}

let calendly: Promise<void> | null = null;
function loadCalendly(): Promise<void> {
  if (calendly) return calendly;
  calendly = new Promise<void>((resolve, reject) => {
    if (!document.querySelector(`link[href="${CSS_HREF}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CSS_HREF;
      document.head.appendChild(link);
    }
    if (window.Calendly) return resolve();
    const s = document.createElement('script');
    s.src = SCRIPT_SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      calendly = null; // let the next opening try again
      reject(new Error('calendar script did not load'));
    };
    document.head.appendChild(s);
  });
  return calendly;
}

const NEXT_STEPS: Array<[title: string, text: string]> = [
  ['You tell us who you are', 'A name, an email, and whether it is for your company or for yourself.'],
  ['We reply the same working day', 'A person from our team, by email. You also get a reference at once.'],
  ['A solutions engineer shows it', 'A live demo on a flow like yours.'],
  ['You try it', 'A 14-day pilot, then a quote for the licence that fits.'],
];

export default function BookDemoModal() {
  const [open, setOpen] = useState(false);
  const [detail, setDetail] = useState<BookDemoDetail>({});
  const [outcome, setOutcome] = useState<EnquiryOutcome | null>(null);
  const [skipped, setSkipped] = useState(false);
  const [accent, setAccent] = useState('#B91D2D');
  const [calendar, setCalendar] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [booked, setBooked] = useState(false);
  const widget = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  const onCalendar = !!outcome || skipped;
  const close = useCallback(() => setOpen(false), []);

  // open on the site-wide event
  useEffect(() => {
    const onOpen = (e: Event) => {
      opener.current = document.activeElement;
      setDetail((e as CustomEvent<BookDemoDetail>).detail || {});
      // the /scroll pages are blue; everything else uses the brand red
      const themed = document.querySelector<HTMLElement>('[data-theme]')?.dataset.theme;
      setAccent(themed === 'scroll' ? '#2563EB' : '#B91D2D');
      setOpen(true);
    };
    window.addEventListener(BOOK_DEMO_EVENT, onOpen);
    return () => window.removeEventListener(BOOK_DEMO_EVENT, onOpen);
  }, []);

  // while open: no page scroll behind, Escape closes, focus moves in and returns on close
  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    panel.current?.focus();
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener('keydown', onKey);
      if (opener.current instanceof HTMLElement) opener.current.focus();
    };
  }, [open, close]);

  // step 2: draw the calendar
  useEffect(() => {
    if (!open || !onCalendar || !IS_CALENDLY) return;
    let cancelled = false;
    setCalendar('loading');
    loadCalendly()
      .then(() => {
        if (cancelled || !widget.current) return;
        widget.current.innerHTML = '';
        window.Calendly?.initInlineWidget({
          url: `${CALENDAR_URL}?hide_gdpr_banner=1&primary_color=${accent.slice(1)}`,
          parentElement: widget.current,
          prefill: outcome ? { name: outcome.name, email: outcome.email } : undefined,
          utm: { utmSource: 'website', utmContent: outcome?.ok ? outcome.reference : 'no-enquiry' },
        });
        setCalendar('ready');
      })
      .catch(() => {
        if (!cancelled) setCalendar('error');
      });
    return () => {
      cancelled = true;
    };
  }, [open, onCalendar, outcome, accent]);

  // the calendar says a slot was booked: move the enquiry to "Demo booked"
  useEffect(() => {
    if (!open || !IS_CALENDLY) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://calendly.com' || e.data?.event !== 'calendly.event_scheduled') return;
      setBooked(true);
      if (outcome?.ok && outcome.token) {
        fetch('/api/enquiries/booked', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reference: outcome.reference, token: outcome.token }),
        }).catch(() => {});
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [open, outcome]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={close} aria-hidden />

          <motion.div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-demo-title"
            className="relative w-full max-w-[1080px] max-h-[96vh] rounded-[24px] overflow-hidden flex flex-col bg-white text-ink-900 border border-ink-900/[0.08] shadow-[0_40px_100px_-20px_rgba(15,19,34,0.35)] outline-none"
            style={{ ['--enq-accent' as string]: accent }}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 shrink-0 border-b border-ink-900/[0.08]">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="grid place-items-center w-9 h-9 rounded-xl shrink-0 border border-ink-900/[0.08]"
                  style={{ color: accent, background: `${accent}14` }}
                >
                  <CalendarClock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div id="book-demo-title" className="text-[15px] sm:text-[16px] font-semibold leading-tight truncate">
                    Book a demo
                  </div>
                  <div className="text-[12px] leading-tight truncate text-ink-500">
                    {onCalendar ? 'Step 2 of 2 · Pick a time' : 'Step 1 of 2 · Your details'}
                  </div>
                </div>
              </div>
              <button
                onClick={close}
                aria-label="Close"
                className="grid place-items-center w-9 h-9 rounded-full shrink-0 border border-ink-900/[0.08] hover:bg-ink-50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto grid md:grid-cols-[minmax(250px,320px)_1fr]">
              {/* what happens next */}
              <aside className="hidden md:flex flex-col gap-5 p-6 border-r border-ink-900/[0.08] bg-[#FBFAFA]">
                <div>
                  <h3 className="font-display text-[21px] leading-[1.15] tracking-tight">
                    See SimplifyQA on your own application.
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-500">
                    A live walkthrough with a solutions engineer. Bring a real workflow and we will record it live.
                  </p>
                </div>
                <ol className="space-y-3.5">
                  {NEXT_STEPS.map(([title, text], i) => (
                    <li key={title} className="flex gap-3">
                      <span
                        className="grid place-items-center w-6 h-6 rounded-full shrink-0 text-[11.5px] font-semibold"
                        style={{ color: accent, background: `${accent}14` }}
                      >
                        {i + 1}
                      </span>
                      <span>
                        <span className="block text-[13.5px] font-medium leading-snug">{title}</span>
                        <span className="block text-[12.5px] leading-snug text-ink-500">{text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-auto text-[12px] leading-snug text-ink-500">
                  Prefer email?{' '}
                  <a href={`mailto:${supportEmail}`} className="font-medium underline underline-offset-2" style={{ color: accent }}>
                    {supportEmail}
                  </a>
                </div>
              </aside>

              {/* step 1: the form */}
              {!onCalendar && (
                <div className="p-5 sm:p-7">
                  <EnquiryForm
                    kind="demo"
                    source={detail.source || 'book a demo'}
                    buyer={detail.buyer}
                    interest={detail.interest}
                    submitLabel="Continue to pick a time"
                    onDone={setOutcome}
                    footer={
                      <button
                        type="button"
                        onClick={() => setSkipped(true)}
                        className="text-[13px] text-ink-500 underline underline-offset-2 hover:text-ink-800"
                      >
                        Skip and pick a time
                      </button>
                    }
                  />
                </div>
              )}

              {/* step 2: the calendar */}
              {onCalendar && (
                <div className="flex flex-col min-h-[640px]">
                  {outcome?.ok && (
                    <div className="m-4 mb-0 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[13.5px] text-emerald-900">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>
                        {booked ? (
                          <>Your slot is booked. The calendar invite is on its way to {outcome.email}.</>
                        ) : (
                          <>
                            Thank you, {outcome.name.split(' ')[0]}. Your request is with our team (reference{' '}
                            <b className="font-semibold">{outcome.reference}</b>). Pick a time below, or close this and we will
                            reply by email the same working day.
                          </>
                        )}
                      </span>
                    </div>
                  )}
                  {outcome && !outcome.ok && (
                    <div className="m-4 mb-0 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-900">
                      <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>
                        We could not record your details just now, so they have not reached us yet. Pick a time below
                        and the booking itself will reach our team, or{' '}
                        <a href={outcome.mailto} className="font-semibold underline underline-offset-2">
                          send the same details by email
                        </a>
                        .
                      </span>
                    </div>
                  )}

                  {skipped && !outcome && (
                    <div className="mx-4 mt-4 text-[13px] text-ink-500">
                      Booking without the form.{' '}
                      <button type="button" onClick={() => setSkipped(false)} className="font-medium underline underline-offset-2 text-ink-800">
                        Add your details first
                      </button>{' '}
                      so the demo is prepared for your application.
                    </div>
                  )}
                  {IS_CALENDLY ? (
                    <div className="relative flex-1 min-h-[600px]">
                      {calendar !== 'ready' && (
                        <div className="absolute inset-0 grid place-items-center pointer-events-none text-ink-500">
                          {calendar === 'error' ? (
                            <div className="text-center max-w-xs pointer-events-auto">
                              <div className="text-[13.5px] font-semibold text-ink-900">The calendar could not load.</div>
                              <div className="mt-1 text-[12.5px]">
                                {outcome?.ok ? 'Your request is already with us; we will reply by email. You can also ' : 'Please '}
                                <a href={`mailto:${supportEmail}`} className="font-medium underline underline-offset-2" style={{ color: accent }}>
                                  email our team
                                </a>
                                .
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-3">
                              <div
                                className="w-8 h-8 rounded-full border-2 border-ink-900/10 animate-spin"
                                style={{ borderTopColor: accent }}
                              />
                              <div className="text-[12.5px]">Loading the calendar</div>
                            </div>
                          )}
                        </div>
                      )}
                      <div ref={widget} style={{ width: '100%', height: '100%', minHeight: 600 }} />
                    </div>
                  ) : (
                    <div className="flex-1 grid place-items-center p-8 text-center">
                      <div>
                        <a
                          href={CALENDAR_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 h-11 px-5 rounded-full text-[14.5px] font-medium text-white"
                          style={{ background: accent }}
                        >
                          <CalendarClock className="w-4 h-4" /> Open the booking calendar
                        </a>
                        <p className="mt-3 text-[12.5px] text-ink-500 flex items-center justify-center gap-1.5">
                          <Mail className="w-3.5 h-3.5" /> Opens in a new tab.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
