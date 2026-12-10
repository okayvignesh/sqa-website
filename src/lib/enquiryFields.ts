/* The enquiry form's choices and its validation, shared by the browser and the server.
   Nothing here touches the database, so client components can import it. */

import { z } from 'zod';

export const ENQUIRY_KINDS = ['demo', 'contact'] as const;
export type EnquiryKind = (typeof ENQUIRY_KINDS)[number];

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

/** What the visitor picks under "Where are you based?", and the sales region it maps to. */
export const LOCATIONS: Array<[label: string, region: EnquiryRegion]> = [
  ['India', 'Africa, Europe and India'],
  ['United States', 'USA'],
  ['Europe', 'Africa, Europe and India'],
  ['Africa', 'Africa, Europe and India'],
  ['Malaysia or Singapore', 'Malaysia, Singapore, Australia and Far East'],
  ['Australia or New Zealand', 'Malaysia, Singapore, Australia and Far East'],
  ['Rest of Asia', 'Malaysia, Singapore, Australia and Far East'],
  ['Middle East', 'Other'],
  ['Somewhere else', 'Other'],
];
export const regionFor = (location: string): EnquiryRegion =>
  LOCATIONS.find(([label]) => label === location)?.[1] ?? 'Other';

export const TEAM_SIZES = ['1 to 10', '11 to 50', '51 to 200', 'More than 200'] as const;

export const INTERESTS = [
  'Web', 'Mobile', 'API', 'Desktop', 'Mainframe', 'SAP', 'Database',
  'SimplifyQA MCP', 'Test management', 'Project management',
] as const;

const text = (max: number) => z.string().trim().max(max);

export const EnquiryInput = z.object({
  kind: z.enum(ENQUIRY_KINDS).default('demo'),
  name: text(120).min(2, 'Please enter your name.'),
  email: text(200).email('Please enter a valid email address.'),
  company: text(160).min(2, 'Please enter your company.'),
  jobTitle: text(120).default(''),
  phone: text(40)
    .regex(/^[+()\d\s.-]*$/, 'Use digits, spaces and + ( ) - only.')
    .default(''),
  location: z.enum(LOCATIONS.map(([label]) => label) as [string, ...string[]], {
    message: 'Please choose where you are based.',
  }),
  teamSize: z.union([z.enum(TEAM_SIZES), z.literal('')]).default(''),
  interests: z.array(z.enum(INTERESTS)).max(INTERESTS.length).default([]),
  message: text(2000).default(''),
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

/** A message needs its text; a demo request does not. */
export const EnquiryInputChecked = EnquiryInput.superRefine((v, ctx) => {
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
