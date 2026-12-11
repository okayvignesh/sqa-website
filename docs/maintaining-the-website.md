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
| A person's photo (About page, newsletter) | A developer | a 480 x 480 JPG in `public/people/`, named after the person; a dark studio backdrop like the others |
| A demo scene | A developer | `src/redesign/live/stage/scenes.js` |
| A capability panel: its title and sentence | A developer | `CAPABILITY_TABS` in `src/redesign/live/data.ts` |
| A capability panel: its small screen | A developer | `src/redesign/live/minis.ts` |
| What is coming, and the vision | A developer, after the Product Owner agrees the wording | `ROADMAP` and `VISION` in `src/redesign/live/data.ts` |
| Navigation and footer links | A developer | `src/redesign/Navbar.tsx`, `src/redesign/Footer.tsx` |
| The footer's ground (the horizon, the technology tiles, the wordmark) | A developer | `Horizon` in `src/redesign/Footer.tsx`, styled in `src/redesign/footer.css` |
| A technology picture on the footer | A developer | one file per technology in `public/stage/tech/` (`web.svg`, `android.svg`, ...). Web is the site's own globe, not one browser's logo. SAP is a drawn tile until a `sap.svg` is supplied |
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
- A capability panel says only what the product does today, in the product's own words
  (action names, operators, methods, status codes). Its records are demo data.
- "What is coming" carries no dates and says so on the page. An item moves to "Shipped"
  only when it is released.

## Style names

Every style sheet on a page shares one set of names, so a name means the same thing everywhere.

- The demo scenes own short names for the screens they draw: `.web`, `.sap`, `.api`, `.wf`,
  `.ft`, `.db-res` and about 170 more (`src/redesign/live/stage/stage.css`).
- Page furniture starts with `lv-`. The small looping screens start with `mn-` and sit under
  `.lv-mini`. The footer is `.site-foot`, and everything on its horizon starts with `ft-`.
- Never give a page element a bare word as its class, least of all a technology's name. Say
  which technology it is in a data attribute (the footer tiles use `data-k="web"`).

This is not a matter of taste. Footer tiles classed `web`, `sap` and `api` once took the
layout of the scene screens with the same names, on every page that had a scene, and sat
off-centre there while looking right on pages without one.

## Motion

Five things move, and all five stop for people who ask their device for less motion.

- The top of every page arrives in order when the page opens. It is CSS only (see "motion"
  in `live.css`), so it runs before any script.
- Further down, parts rise into place as they are scrolled to. `LivePage` in `parts.tsx`
  does this. It holds back only what is below the screen when the page opens, so nothing
  stays hidden if the script does not run. To include a new kind of part, add its class to
  `REVEAL` there.
- The footer's horizon: a run crosses the eight technologies every ten seconds (each lifts
  a little and gets a tick), and the wordmark takes the brand colour near the pointer. It plays only while the footer is on
  the screen.
- The technology dock on the home page: the demo of one technology plays, the ring round its
  tile fills, then the next technology takes over, round and round. Picking a tile plays that
  one and the round carries on from there. The stage's own pause button stops it.
- The capability groups are a showcase that runs by itself, so nobody has to find out that
  the group names can be clicked. When the screens of one group have played, the next group
  shows. Picking a group jumps to it and the showcase carries on. It waits while the pointer
  or the keyboard is on a panel, and the Pause button holds it. A screen with several
  variants (REST, GraphQL, gRPC; six databases) shows the next one on each turn. On tablets
  and phones the three panels are one sideways row, and the showcase slides it along one
  panel at a time.

## Newsletters

A newsletter is a post whose category is "Newsletter". It is listed under `/newsletters`
and left out of `/blog`.

- The ten-year issue ships with the site (`src/redesign/newsletters/issues.ts`), so the page is
  never empty and needs no database.
- `npm run seed` copies it into the database so it can be edited in the admin editor. From
  then on the database copy is the one shown.
- When a release changes the shipped issue (as when the colleagues' pieces went from seven
  to twelve), the database copy does not change by itself. Run `npm run seed -- --update`
  on that environment: it replaces the issue's text with the shipped copy. Anything changed
  for that issue in the admin editor is lost, so check there first.
- The colleagues' pieces and positions are in `VOICES` in `issues.ts`, in the order of the
  campaign. They are each person's draft until that person approves it.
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
