/* The enquiry form's choices and its validation, shared by the browser and the server.
   Nothing here touches the database, so client components can import it.

   The form asks for as little as possible: who it is for, a name, an email, the company
   (only when it is for a company) and an optional message. Everything else is asked by a
   person on the first reply. */

import { z } from 'zod';

export const ENQUIRY_KINDS = ['demo', 'contact'] as const;
export type EnquiryKind = (typeof ENQUIRY_KINDS)[number];

/** Who the licence is for. A company buys an enterprise licence; a person buys an individual one. */
export const BUYERS = ['company', 'individual'] as const;
export type Buyer = (typeof BUYERS)[number];
export const BUYER_LABEL: Record<Buyer, string> = { company: 'My company', individual: 'Myself' };

/** The stages an enquiry moves through, in order. */
export const ENQUIRY_STATUSES = ['New', 'Contacted', 'Demo booked', 'Demo done', 'Pilot', 'Closed'] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

/** Sales regions. Each enquiry is routed to the account owner for its region. */
export const ENQUIRY_REGIONS = [
  'USA',
  'Africa, Europe and India',
  'Malaysia, Singapore, Australia and Far East',
  'Other',
] as const;
export type EnquiryRegion = (typeof ENQUIRY_REGIONS)[number];

/**
 * The sales region for a browser time zone such as "Asia/Kolkata". The visitor is not asked
 * where they are; this is a first guess that the team can correct in the enquiries list.
 */
export function regionFromTimezone(tz: string): EnquiryRegion {
  if (/^(US\/|Pacific\/Honolulu$|America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Juneau|Sitka|Nome|Adak|Yakutat|Metlakatla|Menominee|Indiana\/|Kentucky\/|North_Dakota\/))/.test(tz)) {
    return 'USA';
  }
  if (/^(Europe|Africa)\//.test(tz) || /^Asia\/(Kolkata|Calcutta)$/.test(tz)) return 'Africa, Europe and India';
  if (
    /^Australia\//.test(tz) ||
    /^Pacific\/(Auckland|Chatham)$/.test(tz) ||
    /^Asia\/(Kuala_Lumpur|Kuching|Singapore|Brunei|Jakarta|Makassar|Jayapura|Manila|Bangkok|Ho_Chi_Minh|Saigon|Phnom_Penh|Vientiane|Hong_Kong|Macau|Shanghai|Taipei|Tokyo|Seoul)$/.test(tz)
  ) {
    return 'Malaysia, Singapore, Australia and Far East';
  }
  return 'Other';
}

const text = (max: number) => z.string().trim().max(max);

export const EnquiryInput = z.object({
  kind: z.enum(ENQUIRY_KINDS).default('demo'),
  buyer: z.enum(BUYERS).default('company'),
  name: text(120).min(2, 'Please enter your name.'),
  email: text(200).email('Please enter a valid email address.'),
  company: text(160).default(''),
  phone: text(40)
    .regex(/^[+()\d\s.-]*$/, 'Use digits, spaces and + ( ) - only.')
    .default(''),
  message: text(2000).default(''),
  // filled in by the page, not by the visitor
  timezone: text(60).default(''),
  source: text(120).default(''),
  pageUrl: text(500).default(''),
  referrer: text(500).default(''),
  utm: z
    .object({ source: text(120).default(''), medium: text(120).default(''), campaign: text(120).default('') })
    .default({ source: '', medium: '', campaign: '' }),
  // Spam checks: a field people never see, and how long the form was open.
  website: z.string().max(200).default(''),
  elapsedMs: z.number().int().nonnegative().max(86_400_000).default(0),
});
export type EnquiryInputData = z.infer<typeof EnquiryInput>;

/** A company enquiry needs the company's name; a message needs its text. */
export const EnquiryInputChecked = EnquiryInput.superRefine((v, ctx) => {
  if (v.buyer === 'company' && v.company.length < 2) {
    ctx.addIssue({ code: 'custom', path: ['company'], message: 'Please enter your company.' });
  }
  if (v.kind === 'contact' && v.message.length < 10) {
    ctx.addIssue({ code: 'custom', path: ['message'], message: 'Please tell us a little more.' });
  }
});

/** Field name -> first problem, for showing beside the form's fields. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
