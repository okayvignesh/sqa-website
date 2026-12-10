'use client';

/* "Ask SimplifyQA": a small question box in the corner of the live pages.
   It answers only from the facts in data.ts: by keyword in the browser, or, when the optional
   AI service is switched on, in a sentence or two written from those same facts. */

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Sparkles } from 'lucide-react';
import { ASK_SUGGESTIONS, answerFromFacts } from './data';
import { askWithAi } from './assist';

type Line = { who: 'q' | 'a'; text: string };

export default function AskWidget() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [value, setValue] = useState('');
  const [log, setLog] = useState<Line[]>([
    { who: 'a', text: 'Ask about technologies, AI, deployment, integrations or pricing.' },
  ]);
  const input = useRef<HTMLInputElement>(null);
  const logEl = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const el = logEl.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log, open]);

  async function ask(raw: string) {
    const question = raw.trim().slice(0, 300);
    if (!question || busy) return;
    setBusy(true);
    setLog((l) => [...l, { who: 'q', text: question }, { who: 'a', text: '…' }]);
    const answer = (await askWithAi(question)) ?? answerFromFacts(question);
    setLog((l) => [...l.slice(0, -1), { who: 'a', text: answer }]);
    setBusy(false);
  }

  if (!open) {
    return (
      <button className="lv-askfab" type="button" onClick={() => setOpen(true)}>
        <Sparkles /> Ask SimplifyQA
      </button>
    );
  }

  return (
    <div className="lv-ask" role="dialog" aria-label="Ask SimplifyQA">
      <div className="lv-ask-h">
        <b>Ask SimplifyQA</b>
        <button className="lv-x" type="button" onClick={() => setOpen(false)}>
          Close
        </button>
      </div>
      <div className="lv-ask-log" ref={logEl} aria-live="polite">
        {log.map((line, i) => (
          <div key={i} className={line.who}>
            {line.text}
          </div>
        ))}
      </div>
      <div className="lv-egs">
        {ASK_SUGGESTIONS.map((q) => (
          <button key={q} type="button" onClick={() => ask(q)}>
            {q}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          ask(value);
          setValue('');
        }}
      >
        <input
          ref={input}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Does it support SAP and mainframe?"
          aria-label="Your question"
          maxLength={300}
        />
        <button className="btn-primary btn-sm" type="submit" disabled={busy}>
          Ask
        </button>
      </form>
      <span className="lv-small lv-muted">Answers come from this site&apos;s own content.</span>
    </div>
  );
}
