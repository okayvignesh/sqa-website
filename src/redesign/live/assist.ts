/* A switched-off hook for connecting an AI service to two boxes on the site:
   "Describe a flow you test" (home page) and "Ask SimplifyQA".

   No AI service ships with the site. Both boxes work on their own: the first drafts steps
   by rules in the browser (draft.ts), the second answers from the facts list (data.ts).

   To connect a service later (for example SimplifyQA's own AI), add a route at POST /api/assist
   and build the site with NEXT_PUBLIC_SITE_AI=1. The route receives and returns JSON:

     { "kind": "draft", "text": "<the visitor's flow, at most 400 characters>", "tech": "Web" | "Android" | … }
       -> 200 { "draft": { "name": "…", "steps": [["go", "…"], ["type", "value", "field"], …] } }
          Step shapes are the ones stepText() in stage/kit.js understands; see STEP_KINDS in draft.ts.

     { "kind": "ask", "question": "<at most 300 characters>" }
       -> 200 { "answer": "<a short answer written only from FACTS in data.ts>" }

   Anything else (a non-200 answer, a timeout, a draft with no valid steps) makes the box fall back
   to its built-in behaviour, so a failing service never breaks the page.

   Before switching this on, decide who may receive what visitors type (it leaves the site),
   put a rate limit on the route, and cover it in the privacy policy. */

import { cleanDraft, type Draft, type Technology } from './draft';

export const aiEnabled = process.env.NEXT_PUBLIC_SITE_AI === '1';

async function call(body: object): Promise<Record<string, unknown> | null> {
  if (!aiEnabled) return null;
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 20000);
    const res = await fetch('/api/assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctl.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/** Steps drafted by the connected service, or null when none is connected, it fails, or the text is not a test flow. */
export async function draftWithAi(text: string, tech: Technology): Promise<Draft | null> {
  const r = await call({ kind: 'draft', text: text.slice(0, 400), tech });
  return r ? cleanDraft(r.draft) : null;
}

/** An answer from the connected service, or null when none is connected or it fails. */
export async function askWithAi(question: string): Promise<string | null> {
  const r = await call({ kind: 'ask', question: question.slice(0, 300) });
  const a = r && typeof r.answer === 'string' ? r.answer.trim() : '';
  return a ? a.slice(0, 900) : null;
}
