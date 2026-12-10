# How the website is built, and how to keep it up to date

The website is one Next.js application. It serves the public pages, a small admin area, and
the few endpoints the forms need. This page says where things are and who changes what.

## The parts

```
Visitor's browser
      |
      v
Next.js app (this repository)
  |-- Public pages        home, platform, mcp, demos, pricing, integrations, security,
  |                       customers, about, newsletters, blog, contact, scroll, privacy, terms
  |-- Admin area          /admin  (sign-in)  -> Posts, Newsletters, Enquiries
  |-- Endpoints           /api/enquiries            the forms post here
  |                       /api/admin/...            admin only
  |-- Database            MongoDB: posts (blog and newsletters), enquiries, admin users
  |-- Email               the company SMTP service: enquiry to the team, acknowledgement to the visitor
  `-- Channel (optional)  a Teams or Slack webhook that also receives each enquiry
```

Nothing else runs. There is no separate back-end service and no content system to host.

## Who changes what

| To change | Who | Where |
|---|---|---|
| Publish a newsletter | Anyone with an admin login | Admin > Newsletters > New newsletter, write, Publish |
| Publish a blog article | Anyone with an admin login | Admin > Posts > New post |
| See and work enquiries | Sales and marketing | Admin > Enquiries: owner, status, region, notes, CSV |
| Wording on the home, platform, MCP, pricing pages | A developer | `src/redesign/live/data.ts` |
| Company facts, leadership, integrations list, security statements | A developer | `src/redesign/live/company.ts` |
| A demo scene | A developer | `src/redesign/live/stage/scenes.js` |
| Navigation and footer links | A developer | `src/redesign/Navbar.tsx`, `src/redesign/Footer.tsx` |
| Who receives enquiries | A developer, or DevOps | the four people in `DEFAULT_NOTIFY_TO` (`src/lib/mailer.ts`); `ENQUIRY_NOTIFY_TO` replaces the list without a code change |
| The calendar, mail settings | DevOps | environment settings, listed in `.env.local.example` |
| A new admin login | A developer or DevOps | `ADMIN_EMAIL=… ADMIN_PASSWORD=… npm run seed:admin` |

Content written in the admin area goes live at once, with no deployment. Everything in the
"developer" rows needs a code change and a deployment.

## Rules that keep the site honest

- No page ships with invented content. An empty blog shows "No articles yet", and its link
  appears in the footer only once an article is published.
- Numbers and claims live in two files, `data.ts` and `company.ts`. A figure goes there only
  when someone can name its source.
- `company.ts` holds only what is public on simplify3x.com or in a published newsletter.
- The enquiry form never tells a visitor "received" unless the enquiry was saved or reached
  the team.
- Posts are written only through `/api/admin/posts`, which needs a login. The public
  `/api/blog` endpoints are read-only.

## Newsletters

A newsletter is a post whose category is "Newsletter". It is listed under `/newsletters`
and left out of `/blog`.

- The ten-year issue ships with the site (`src/redesign/newsletters/issues.ts`), so the page is
  never empty and needs no database.
- `npm run seed` copies it into the database so it can be edited in the admin editor. From
  then on the database copy is the one shown.
- A person's photo beside their words: insert the image and start its description with
  "Photo of". It is shown small and round.

## Enquiries

1. The visitor chooses "My company" or "Myself", gives a name and an email (and the company,
   for a company), and may add a message.
2. The site saves the enquiry, emails it to the people who receive enquiries, posts it to the
   channel if one is set, and emails the visitor an acknowledgement with a reference.
3. The visitor is shown the calendar. Picking a slot moves the enquiry to "Demo booked".
4. The sales region is guessed from the visitor's time zone and can be corrected in the list.

## Running and releasing

```
npm ci
cp .env.local.example .env.local     # fill in MONGODB_URI and AUTH_SECRET at least
npm run dev                          # http://localhost:3000
npm run build && npm run start       # what production runs
```

- The build downloads fonts from Google Fonts, so the build machine needs internet access.
- Old addresses (`/agent`, `/platform/...`, `/solutions/...`, `/resources`, `/status`,
  `/careers`, `/request-demo`) are redirected in `next.config.js`. When a page is removed,
  add its redirect there.

## Before a release

- `npx tsc --noEmit` and `npm run build` pass.
- Every link on every page answers, no button is without an action, no image is missing.
- Send one enquiry as a company and one as an individual on the target environment: each of
  the four recipients gets both, the visitor's mailbox gets the acknowledgement, and both
  show under Admin > Enquiries.
