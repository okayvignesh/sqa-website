# What this branch changes

Branch: `feature/website-live-scenes`, cut from `redesign/nextjs-migration`.

It does four things: replaces the planned demo videos with scenes drawn in the page, gives the
site a real enquiry flow, removes every page and claim that could not be backed up, and adds a
Newsletters section. How the site is built and maintained is in
[maintaining-the-website.md](maintaining-the-website.md).

## Pages

| Address | What is there |
|---|---|
| `/` | Hero with the 30-second story, technology showcase, the capabilities band (nine panels, each with a small live screen), AI section with "describe a flow you test", roles, set-up, the demo wall, what is coming (shipped, in progress, next, and the vision). |
| `/platform` | Seven platform areas on one page, each with its demos, then the capabilities band. `/platform#test-automation` opens on an area. |
| `/mcp` | SimplifyQA MCP: demos in the assistant the visitor picks, how it works, the install block, what works where. |
| `/demos` | All 21 demos. `/demos?scene=<id>#player` opens on one. |
| `/pricing` | Package builder, and the two licences: enterprise (for a company) and individual (for one person). |
| `/integrations` | Only what the product connects to today. |
| `/security` | What is in the product, where it runs, and the company's ISO/IEC 27001:2022 certificate and SOC 2 Type 2 report. |
| `/about` | The company, the ten years, leadership with photos, offices. |
| `/newsletters`, `/newsletters/<slug>` | Newsletter issues. The ten-year issue ships with the site. |
| `/contact` | Book a demo, or send a message. |
| `/customer-success`, `/scroll`, `/blog`, `/privacy`, `/terms` | Kept. Wording corrected where it was wrong. |
| `/admin/enquiries`, `/admin/newsletters` | New admin sections. |

## Pages removed, and where their addresses go

| Old address | Now goes to | Why it was removed |
|---|---|---|
| `/platform/test-management` and the five other `/platform/...` pages | `/platform#<area>` | Replaced by the one platform page. They carried claims the product does not back. |
| `/solutions` and its five pages | `/#roles` | Replaced by the role switch on the home page. |
| `/resources` | `/newsletters` | Invented webinars, whitepapers and a made-up customer story. |
| `/status` | `/contact` | A fixed "all systems operational" list, not a real status page. |
| `/careers` | the Simplify3x careers page | Invented culture and hiring copy. |
| `/agent` | `/mcp` | Renamed. |
| `/request-demo` | `/contact` | Was already a redirect. |

All redirects are in `next.config.js`.

## What else was taken out

- Numbers nobody could source: 1,200+ teams, 90+ countries, 12B+ tests, 99.99% uptime, 84% / 6x / 70% counters, the counts on the Scroll page, "260K ops/sec".
- A fake price (USD 29) in the site's structured data and on the pricing share image.
- "Fortune 100", unverified certifications (HIPAA, GDPR, PCI) and controls (SCIM, BYOK, SIEM, MFA) on the security page.
- Two sample blog posts under an invented author, and the script that seeded them. **If they were seeded on staging or production, delete them under Admin > Posts** (author "Dr. Alex Rivera").
- Buttons that did nothing: "Share" on blog posts (now copies the link), drawn toolbar buttons on the Scroll page (now part of the picture), two "Soon" entries in the admin menu.
- 56 source files that no page uses any more.

## A security fix that should go out even on its own

Before this branch, anyone could create, change or delete blog posts and upload files without
signing in: `POST /api/blog`, `PUT` and `DELETE /api/blog/<slug>`, and `POST /api/upload` had
no login check. Nothing on the site used them. They are removed; the protected
`/api/admin/posts` and `/api/admin/upload` are unchanged. The admin sign-in now also allows
ten attempts per ten minutes from one address.

## Where the code is

```
src/redesign/live/         the new pages, the scene player, their wording and styles
  Stage.tsx                <Stage scene="…" /> plays one scene
  stage/                   the player, the screen kit, the 29 scripts, their styles
  Mini.tsx, minis.ts, minis.css   small looping screens (capability panels, the desktop app preview)
  Capabilities.tsx         the dark band: three groups of three panels
  Roadmap.tsx              what is coming, and the vision
  data.ts, company.ts      wording, numbers and company facts
  live.css                 page styles (class names start with lv-), including the motion rules
src/redesign/newsletters/  newsletter pages, the shipped issue, rich-text styles
src/redesign/enquiry/      the form, the booking dialog, the contact message
src/lib/enquiries.ts, enquiryFields.ts, mailer.ts, models/Enquiry.ts
app/api/enquiries/, app/api/admin/enquiries/
public/stage/, public/people/, public/brand/, public/newsletters/
```

For tests, every stage exposes its player: `document.querySelector('.stage').__stage`.
Every small screen does the same: `document.querySelector('.lv-mini').__mini.show(take, moment)`
holds one take at a moment from 0 to 1.

## Settings

All are in `.env.local.example`.

| Setting | Needed | What it does |
|---|---|---|
| `MONGODB_URI` | Yes | Posts, newsletters, enquiries and admin users. |
| `AUTH_SECRET` | Yes | Admin sessions, and the token that lets a visitor's browser report a booked slot. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE` | For email | The mail service. |
| `ENQUIRY_FROM` | For email | The address mail is sent from. |
| `ENQUIRY_NOTIFY_TO` | Optional | Who receives each new enquiry; several addresses with commas. Left empty, it goes to the four people listed in `src/lib/mailer.ts`. |
| `ENQUIRY_ACK` | Optional | `0` stops the acknowledgement to the visitor. |
| `ENQUIRY_WEBHOOK_URL`, `ENQUIRY_WEBHOOK_FORMAT` | Optional | A Teams, Slack or Google Chat channel, or an automation tool. |
| `NEXT_PUBLIC_DEMO_CALENDAR_URL` | Optional | The calendar shown after the form. |
| `NEXT_PUBLIC_SITE_AI` | Leave empty | A hook for an AI service that this branch does not include. |

One package was added: `nodemailer` (with its types), for the emails.

## After deploying

If the database already holds a copy of the ten-year newsletter, run `npm run seed -- --update`
once, so the eleven colleagues' pieces replace the earlier seven.

1. Create an admin login: `ADMIN_EMAIL=… ADMIN_PASSWORD=… npm run seed:admin`.
2. Run `npm run seed` once, so the ten-year newsletter can be edited in the admin area.
3. Delete the two sample blog posts if they are there.
4. Send a test enquiry and check the three places it should arrive (see
   [maintaining-the-website.md](maintaining-the-website.md), "Before a release").

## Checks run on this branch

- `npx tsc --noEmit` and `next build`.
- An audit of all 16 public pages: every link answers, every button has an action, every image loads, none of the removed wording is left, every old address redirects, every write endpoint refuses an anonymous caller.
- Every chapter of all 29 scenes at 1440 and 390 pixels wide.
- Every control on the new pages, at 1440 and 390 pixels wide.
- Every take of the nine capability screens and the desktop app preview held on its last frame at 1440, 1024, 820, 390 and 360 pixels wide: nothing cut off, no script errors, nothing wider than the screen.
- The footer on pages with a demo scene and without one, at seven widths: every picture in the middle of its tile, every logo file served, nothing over a link.
- Every public page in Safari's engine as well as Chrome, at 390, 820 and 1440 pixels wide: no script errors, and no page wider than the screen even after its moving parts have turned. (Safari counts a turning part toward the page width; Chrome does not.)
- A search for style names used both by the demo scenes and by the pages around them.
- Every public page scrolled slowly from top to bottom at 1440, 820 and 390 pixels wide: the top of the page is fully shown after its entrance, and nothing is left hidden by the reveal-on-scroll.
- The enquiry flow end to end against a local database: company and individual enquiries, validation, booked slot, the failure path, the contact form, the admin list, updates and CSV.
- Delivery in every mode, against a local mail catcher and channel catcher: email only, channel only in three formats, acknowledgement on and off, mail server down, nothing configured.

## Known limits

- On a phone the SAP window and the green screen are wider than the stage; their left part shows.
- "Describe a flow you test" drafts by simple rules. It is labelled a draft preview.
- Narration uses the browser's own voice, so it sounds different from one browser to the next.
- The Scroll page was not checked line by line against the Scroll product; only its counts and its speed figure were removed.
- The privacy and terms pages are plain-language summaries, not the legal documents.
- The customer logos on `/customer-success` are shown as before; permission for each is for the business to confirm.
- The capability screens were drawn from the product's code (action names, operators, methods, status codes), not from a running product. The desktop app preview shows a product that is still being built and is labelled so.
- "What is coming" is wording for the Product Owner to confirm before it is public.
