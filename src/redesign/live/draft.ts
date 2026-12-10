/* "Describe a flow you test" on the home page: turns a sentence or two into draft no-code steps.
   This is a preview written by simple rules, in the browser, with nothing sent anywhere.
   A real recording captures the exact objects on the application. */

import type { Step } from './stage/kit';

export type Draft = { name: string; steps: Step[] };
export const TECHNOLOGIES = ['Web', 'Android', 'iOS', 'Desktop', 'Mainframe', 'SAP', 'API', 'Database'] as const;
export type Technology = (typeof TECHNOLOGIES)[number];

/** Step kinds the preview may show (see stepText in stage/kit.js). */
export const STEP_KINDS = ['go', 'type', 'click', 'sel', 'val', 'key', 'launch', 'start', 'wait', 'api', 'db'];

export const EXAMPLES: Array<{ text: string; tech: Technology; draft: Draft }> = [
  {
    text: 'Log in to the claims portal, raise a motor claim with two photos and check the claim number appears.',
    tech: 'Web',
    draft: {
      name: 'Raise a motor claim',
      steps: [['go', 'claims.demoinsure.example'], ['type', 'agent01', 'Username'], ['type', '••••••••', 'Password'], ['click', 'Log In button'], ['click', 'New claim'], ['sel', 'Motor', 'Claim type'], ['click', 'Add photo'], ['click', 'Add photo'], ['click', 'Submit claim button'], ['val', 'Claim number', 'Confirmation message']],
    },
  },
  {
    text: 'On the store app, search for a backpack, add it to the cart and check the cart total.',
    tech: 'Android',
    draft: {
      name: 'Add a backpack to the cart',
      steps: [['start', 'Demo Store'], ['type', 'backpack', 'Search box'], ['click', 'Backpack'], ['click', 'Add to cart button'], ['click', 'Cart'], ['val', '29.99', 'Cart total']],
    },
  },
  {
    text: 'Create a payment of 1,200 through the API, fetch it by id and check the status is CAPTURED.',
    tech: 'API',
    draft: {
      name: 'Create and fetch a payment',
      steps: [['api', 'POST', '/v1/payments', 'status 201'], ['api', 'GET', '/v1/payments/{id}', 'status 200, status = CAPTURED']],
    },
  },
];

/** Keep only well-formed steps, short enough to show. Used on drafts from any source. */
export function cleanDraft(d: unknown): Draft | null {
  if (!d || typeof d !== 'object') return null;
  const raw = d as { name?: unknown; steps?: unknown };
  const steps = (Array.isArray(raw.steps) ? raw.steps : [])
    .filter((s): s is unknown[] => Array.isArray(s) && STEP_KINDS.includes(String(s[0])))
    .slice(0, 10)
    .map((s) => s.slice(0, 4).map((x) => String(x ?? '').slice(0, 70)));
  if (!steps.length) return null;
  return { name: String(raw.name || 'Draft test case').slice(0, 70), steps };
}

const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s);
const tidy = (s: string) =>
  s.replace(/\b(the|a|an|my|our|your|its|it|this|that|some|new)\b/gi, ' ').replace(/[^\p{L}\p{N}\s.,/@:_-]/gu, ' ').replace(/\s+/g, ' ').trim();
const SECRET = '••••••••';

const VERBS: Array<[RegExp, string]> = [
  [/^(log ?in|sign ?in|login)\b/, 'login'],
  [/^(log ?out|sign ?out|logout)\b/, 'logout'],
  [/^(open|go to|navigate to|visit|browse to)\b/, 'open'],
  [/^(enter|type|fill in|fill|input|key in|provide|write)\b/, 'type'],
  [/^(search for|search|look up|look for|find)\b/, 'search'],
  [/^(select|choose|pick|set)\b/, 'select'],
  [/^(check that|check|verify that|verify|validate|confirm that|ensure that|ensure|assert|make sure|see that|expect)\b/, 'check'],
  [/^(wait for|wait until|wait)\b/, 'wait'],
  [/^(press|hit)\b/, 'press'],
  [/^(click on|click|tap on|tap|submit|raise|create|add|save|confirm|approve|reject|book|pay|transfer|upload|attach|download|apply|send|place|checkout|check out|delete|remove|update|edit|post|release|cancel|close|start|run|generate|export|import|register|order|buy|schedule)\b/, 'act'],
];

function verbOf(clause: string): [kind: string, rest: string] | null {
  const c = clause.toLowerCase();
  if (/^confirm\b/.test(c) && /\b(is|are|appears?|shown|displayed|visible|updated)\b/.test(c)) {
    return ['check', clause.replace(/^confirm(\s+that)?\s*/i, '')];
  }
  for (const [re, kind] of VERBS) {
    const m = c.match(re);
    if (m) return [kind, clause.slice(m[0].length).trim()];
  }
  return null;
}

const KEYS = /\b(enter|tab|escape|esc|f\d{1,2}|pf\d{1,2})\b/i;
const DOMAIN = /\b((?:https?:\/\/)?[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:\/[^\s,]*)?)/i;
/** Words that describe a state, not a value to compare ("the balance is updated"). */
const STATE = /^(shown|displayed|visible|present|there|listed|updated|changed|created|saved|correct|right|enabled|disabled|successful|available|empty|open|closed|done|complete|completed)\b/i;
const fieldValue = (name: string) => (/password|passcode|\bpin\b/i.test(name) ? SECRET : 'demo value');
const fieldName = (name: string) => cap(name.replace(/\s+(field|box|input)$/i, ''));

function opener(tech: Technology, text: string): Step[] {
  const url = text.match(DOMAIN)?.[1];
  const app = text.match(/\b(?:on|in|open|launch|start)\s+(?:the\s+)?([\p{L}\p{N} ]{2,24}?)\s+app\b/iu)?.[1];
  switch (tech) {
    case 'Web': return [['go', url ? url.replace(/^https?:\/\//, '') : 'your-application.example']];
    case 'Android':
    case 'iOS': return [['start', app ? cap(app.trim()) : 'Your app']];
    case 'Desktop': return [['launch', 'Your desktop application']];
    case 'Mainframe': return [['launch', 'Host session']];
    case 'SAP': return [['launch', 'SAP Logon']];
    default: return [];
  }
}

function loginSteps(tech: Technology): Step[] {
  if (tech === 'Mainframe') return [['type', 'DEMOUSR', 'USERID'], ['type', SECRET, 'PASSWORD'], ['key', 'Enter']];
  if (tech === 'SAP') return [['type', 'DEMO_USER', 'User'], ['type', SECRET, 'Password'], ['key', 'Enter']];
  return [['type', 'demo_user', 'Username'], ['type', SECRET, 'Password'], ['click', 'Log In button']];
}

function uiSteps(kind: string, rest: string, tech: Technology): Step[] {
  const r = tidy(rest);
  switch (kind) {
    case 'login': return loginSteps(tech);
    case 'logout': return [['click', 'Log Out']];
    case 'open': return r && !DOMAIN.test(r) ? [['click', cap(r)]] : [];
    case 'type': {
      // "5000 in the amount field" | "amount as 5000" | "the amount"
      let m = r.match(/^(.+?)\s+(?:in|into|in to|on|for)\s+(.+)$/i);
      if (m) return [['type', m[1].match(/([\p{N}][\p{N}.,/-]*)$/u)?.[1] || m[1], fieldName(m[2])]];
      m = r.match(/^(.+?)\s+(?:as|=|to)\s+(.+)$/i);
      if (m) return [['type', m[2], fieldName(m[1])]];
      // "username and password": one step for each field
      return r.split(/\s+and\s+/i).filter(Boolean).map((f) => ['type', fieldValue(f), fieldName(f)]);
    }
    case 'search': return r ? [['type', r, 'Search box'], tech === 'Web' || tech === 'Desktop' ? ['key', 'Enter'] : ['click', cap(r)]] : [];
    case 'select': {
      const m = r.match(/^(.+?)\s+(?:as|from|in|for|under)\s+(.+)$/i);
      return m ? [['sel', m[1], cap(m[2])]] : r ? [['sel', r, 'List']] : [];
    }
    case 'check': {
      // "status is CAPTURED" | "the claim number appears" | "cart total"
      const m = r.match(/^(.+?)\s+(?:is|are|equals|shows|reads|says|=)\s+(.+)$/i);
      if (m && !STATE.test(m[2])) return [['val', m[2], cap(m[1])]];
      const what = r.replace(/\s+(appears?|shows up|exists?)\b.*$/i, '').replace(/\s+(is|are)\s+\S+.*$/i, '');
      if (!what) return [];
      return tech === 'Mainframe' ? [['wait', cap(what)]] : [['val', cap(what), tech === 'Web' ? 'Page' : 'Screen']];
    }
    case 'wait': return r ? [['wait', cap(r)]] : [];
    case 'press': {
      const k = r.match(KEYS)?.[1];
      return k ? [['key', cap(k.toLowerCase())]] : r ? [['click', cap(r)]] : [];
    }
    default: return [];
  }
}

/** An action on the screen ("raise a motor claim"): the control is named after the verb and its object. */
function actStep(clause: string): Step[] {
  const pointed = clause.match(/^(?:click on|click|tap on|tap)\s+(.*)$/i)?.[1];
  const words = tidy((pointed ?? clause).replace(/\s+(with|using|for|worth|of)\s+.*$/i, '')).split(' ').filter(Boolean).slice(0, 5);
  if (!words.length) return [];
  const label = words.join(' ');
  if (/^(log ?in|sign ?in|login)$/i.test(label)) return [['click', 'Log In button']];
  return [['click', cap(pointed != null ? label : label.toLowerCase())]];
}

const API_VERBS: Array<[RegExp, string, boolean, string]> = [
  [/^(create|post|add|raise|submit|place|register|make)\b/, 'POST', false, 'status 201'],
  [/^(fetch|get|read|retrieve|look up|find|list|query)\b/, 'GET', true, 'status 200'],
  [/^(update|change|modify|edit|put|patch)\b/, 'PUT', true, 'status 200'],
  [/^(delete|remove|cancel)\b/, 'DELETE', true, 'status 204'],
];
const plural = (n: string) => (/s$/.test(n) ? n : /y$/.test(n) ? n.slice(0, -1) + 'ies' : n + 's');

function apiDraft(clauses: string[]): Step[] {
  const steps: Step[] = [];
  let noun = 'records';
  for (const raw of clauses) {
    const c = raw.toLowerCase();
    const hit = API_VERBS.find(([re]) => re.test(c));
    if (hit) {
      const obj = tidy(c.replace(hit[0], '').replace(/\b(through|via|using|with|by|of|from)\b.*$/, '')).split(' ').filter(Boolean).pop();
      if (obj && !/^(id|api)$/.test(obj)) noun = plural(obj);
      steps.push(['api', hit[1], `/v1/${noun}${hit[2] && !/list/.test(c) ? '/{id}' : ''}`, hit[3]]);
      continue;
    }
    const check = verbOf(raw);
    if (check?.[0] === 'check' && steps.length) {
      const m = tidy(check[1]).match(/^(.+?)\s+(?:is|are|equals|=)\s+(.+)$/i);
      const last = steps[steps.length - 1];
      if (m) last[3] = `${last[3]}, ${m[1].toLowerCase().replace(/\s+/g, '_')} = ${m[2]}`;
    }
  }
  return steps;
}

function dbDraft(clauses: string[]): Step[] {
  const steps: Step[] = [['db', 'Connect to DB', 'Demo database']];
  for (const raw of clauses) {
    const v = verbOf(raw);
    const r = tidy(v ? v[1] : raw);
    const table = r.match(/\b(?:in|from|into|on)\s+(?:table\s+)?([a-z_][a-z0-9_]*)\b/i)?.[1] || r.split(' ').filter((w) => w.length > 2).pop();
    if (!table) continue;
    const eq = r.match(/\b([a-z_]+)\s+(?:is|=|equals)\s+([\p{L}\p{N}_.-]+)/iu);
    steps.push(['db', 'Execute Query', `SELECT * FROM ${table.toLowerCase()}${eq ? ` WHERE ${eq[1].toLowerCase()} = '${eq[2]}'` : ''}`]);
  }
  return steps.length > 1 ? steps : [];
}

/**
 * Draft steps for a flow described in plain words.
 * Returns null when the text does not read as a test flow; the caller then shows an example.
 */
export function draftFlow(input: string, tech: Technology): Draft | null {
  const text = input.replace(/\s+/g, ' ').trim().slice(0, 400);
  if (text.split(' ').length < 3 || !/\p{L}{3}/u.test(text)) return null;

  const clauses = text
    .split(/[.;]\s+|[.;]$|\n|,\s+(?:and\s+|then\s+)?|\s+and then\s+|\s+then\s+|\s+and\s+(?=(?:[a-z]+\s+){0,1}(?:log|sign|open|go|navigate|visit|enter|type|fill|input|search|look|find|select|choose|pick|set|check|verify|validate|confirm|ensure|assert|make|see|expect|wait|press|hit|click|tap|submit|raise|create|add|save|approve|reject|book|pay|transfer|upload|attach|download|apply|send|place|checkout|delete|remove|update|edit|post|release|cancel|close|start|run|generate|export|import|register|order|buy|schedule|fetch|get|read|retrieve|list)\b)/i)
    .map((c) => c.replace(/^(?:on|in|from)\s+(?:the\s+)?[\p{L}\p{N} ]{2,30}?\s+(?:app|portal|site|screen|page)\s*$/iu, '').trim())
    .map((c) => c.replace(/^(?:and|then|next|finally|first|i|we|user|the user)\s+/i, '').trim())
    .filter(Boolean);

  let steps: Step[];
  if (tech === 'API') steps = apiDraft(clauses);
  else if (tech === 'Database') steps = dbDraft(clauses);
  else {
    steps = [];
    let lastKind = '';
    for (const clause of clauses) {
      const v = verbOf(clause);
      if (v) {
        lastKind = v[0];
        steps.push(...(v[0] === 'act' ? actStep(clause) : uiSteps(v[0], v[1], tech)));
      } else if (lastKind === 'type' || lastKind === 'select' || lastKind === 'check') {
        // "enter the amount and the remarks": the second half carries on with the same action
        steps.push(...uiSteps(lastKind, clause, tech));
      }
    }
    if (steps.length < 2) return null;
    steps = [...opener(tech, text), ...steps];
  }
  if (steps.length < (tech === 'API' ? 1 : 2)) return null;

  // name the draft after its first real action, not after logging in or opening a page
  const first =
    clauses.find((c) => verbOf(c)?.[0] === 'act' && c.split(' ').length >= 3 && !/^(click|tap)\b/i.test(c)) ||
    clauses.find((c) => verbOf(c)?.[0] === 'search') ||
    clauses.find((c) => !/^(log ?in|sign ?in|login|open|go to|navigate|visit|on |in )/i.test(c)) ||
    clauses[0];
  const name = cap(tidy(first.replace(/\b(with|through|via|using|has|where|in table)\b.*$/i, '')).split(' ').slice(0, 8).join(' '));
  return cleanDraft({ name: name || 'Draft test case', steps });
}
