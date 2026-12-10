# Live scenes and website enquiries

This branch replaces the planned demo videos with scenes that are drawn in the page, and gives the
site a proper enquiry flow. Everything on the new pages is demo data.

Branch: `feature/website-live-scenes`, cut from `redesign/nextjs-migration`.

## What it adds

| Address | What is there |
|---|---|
| `/` | New home page: hero with the 30-second story, technology showcase, AI section with "describe a flow you test", roles, set-up, the demo wall, recently shipped. |
| `/platform` | Seven platform areas on one page, each with its demos. `/platform#test-automation` opens on an area. |
| `/mcp` | SimplifyQA MCP: demos in the assistant the visitor picks, how it works, the install block, what works where. `/agent` now redirects here. |
| `/demos` | All 21 demos. `/demos?scene=<id>#player` opens on one. |
| `/pricing` | Package builder: ALM package plus add-ons, then "Book a demo with this package". |
| `/contact` | Adds a message form. |
| `/admin/enquiries` | Every demo request and message, with owner, status, notes and a CSV download. |

"Book a demo" anywhere on the site now opens a two-step dialog: a short form, then the calendar.

## Where the code is

```
src/redesign/live/
  Stage.tsx            the <Stage scene="…" /> component
  stage/stage.js       the player: one clock, chapters, pause, replay, narration
  stage/kit.js         draws the screens (SimplifyQA, assistant, browser, phones, green screen, SAP, API, database)
  stage/scenes.js      the scripts: 21 demos and 8 technology clips
  stage/stage.css      styles of everything drawn inside a stage
  live.css             styles of the page parts (all class names start with lv-)
  data.ts              wording and lists for the pages; change copy here
  draft.ts             "describe a flow you test": rule-based draft steps
  parts.tsx            page wrapper, background, scenario card, segmented control, closing call
  Live*Page.tsx        the five pages
  AskWidget.tsx        "Ask SimplifyQA"
src/redesign/enquiry/  the form, the booking dialog, the contact message
src/lib/enquiries.ts, enquiryFields.ts, models/Enquiry.ts
app/api/enquiries/, app/api/admin/enquiries/, app/admin/(shell)/enquiries/
public/stage/          logos used inside the scenes and the orbit
```

To change a demo, edit its entry in `stage/scenes.js`. A scene is a list of chapters ("beats");
each beat names a screen layout and what happens on it. To use a scene on a page:

```tsx
import Stage from '@/redesign/live/Stage';
<Stage scene="nightly" />
```

For tests, every stage exposes its player: `document.querySelector('.stage').__stage`.

## Existing files this branch edits

Kept small on purpose, so the branch merges easily with newer work on the same files.

| File | Change |
|---|---|
| `app/page.tsx` | Renders `LiveHomePage`; title and description updated. |
| `app/pricing/page.tsx` | Renders `LivePricingPage`; description updated. |
| `app/agent/page.tsx` | Permanent redirect to `/mcp`. |
| `app/agent/opengraph-image.tsx` | Moved to `app/mcp/opengraph-image.tsx`; wording updated. |
| `app/MarketingChrome.tsx` | Mounts `BookDemoModal` in place of `CalendlyModal`. |
| `app/sitemap.ts` | `/mcp` replaces `/agent`; adds `/platform` and `/demos`. |
| `app/llms.txt/route.ts` | MCP line points to `/mcp`; adds Platform overview and Demos. |
| `app/admin/AdminShell.tsx` | Adds "Enquiries" to the menu. |
| `src/redesign/Navbar.tsx` | Links: Platform, SimplifyQA MCP, Demos, Integrations, Pricing, Customers, Docs. |
| `src/redesign/Footer.tsx` | Adds Platform overview and Demos; MCP and Docs links updated; tagline updated; its closing call is left out on the five pages that have their own. |
| `src/redesign/pages/ContactPage.tsx` | Adds the message form; reply promise is now "the same working day". |
| `.env.local.example` | New settings, below. |

Left in place and no longer used by any route: `src/redesign/HomePage.tsx`,
`src/redesign/pages/PricingPage.tsx`, `src/redesign/pages/AgentPage.tsx`, and the dialog inside
`src/redesign/CalendlyModal.tsx` (its `BookDemoButton` and `useBookDemo` are still used everywhere
and open the new dialog). No package was added or removed.

## Settings

| Setting | Needed | What it does |
|---|---|---|
| `MONGODB_URI` | Yes, for enquiries | Enquiries are saved here and listed at `/admin/enquiries`. |
| `AUTH_SECRET` | Yes (already used by `/admin`) | Also signs the token that lets a visitor's browser report a booked slot. |
| `ENQUIRY_WEBHOOK_URL` | Optional | Posts each enquiry to a Teams, Slack or Google Chat channel, or to an automation tool. |
| `ENQUIRY_WEBHOOK_FORMAT` | Optional | `text` (default), `teams` (Adaptive Card for a Teams Workflows webhook) or `json`. |
| `NEXT_PUBLIC_DEMO_CALENDAR_URL` | Optional | The calendar shown after the form. Defaults to the address the site already uses. |
| `NEXT_PUBLIC_SITE_AI` | Leave empty | Switches on a hook for an AI service that this branch does not include. See `src/redesign/live/assist.ts`. |

## How an enquiry moves

1. The visitor sends the form. `POST /api/enquiries` saves it and posts it to the webhook.
2. The visitor gets a reference (`ENQ-yymmdd-XXXX`) and the calendar. If the site could neither
   save nor forward the enquiry, it says so and offers an email with the details already filled
   in. It never shows "received" for something that reached nobody.
3. If the visitor picks a slot, the enquiry moves to "Demo booked" by itself.
4. The team works it in `/admin/enquiries`: New, Contacted, Demo booked, Demo done, Pilot, Closed.
   The sales region is set from "Where are you based?". Every change is kept in the enquiry's history.

Spam is handled three ways. A limit of five posts in ten minutes from one address. A hidden field
and a minimum time on the form: an enquiry that trips either is still saved, marked "possible
spam", left out of the team's channel and hidden in the admin list until asked for, so a real
person whose browser tripped the check is never lost. And what a visitor typed has link and
mention markup taken out before it is posted to the team's channel.

## Checks run on this branch

- `npx tsc --noEmit` and `next build`.
- Every chapter of all 29 scenes stepped through at 1440, 820 and 390 pixels wide.
- Every control on the new pages operated in a browser at 1440 and 390 pixels wide.
- The enquiry flow end to end against a local database: validation, save, booked slot, the
  failure path, the contact form, the admin list, update and CSV.

## Known limits

- On a phone the SAP window and the green screen are wider than the stage; their left part shows.
- "Describe a flow you test" drafts by simple rules. It is labelled a draft preview.
- Narration uses the browser's own voice, so it sounds different from one browser to the next.
- The older `/platform/*`, `/solutions/*` and `/security` pages are untouched and still carry their earlier wording.
