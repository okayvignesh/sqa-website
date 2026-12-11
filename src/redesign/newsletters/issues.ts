/* Newsletter issues that ship with the site, so /newsletters is never empty and needs no database.
   New issues are written in the admin editor (Admin > Newsletters > New newsletter), not here.
   `npm run seed` copies these into the database so they can be edited there too; once an issue
   exists in the database under the same slug, the copy below is no longer used.

   The body is plain rich text (headings, paragraphs, lists, images), the same thing the admin
   editor produces, so an issue can be opened and edited there without losing anything. */

import type { PublicPost } from '../../lib/posts';

const p = (...lines: string[]) => lines.map((l) => `<p>${l}</p>`).join('');
const li = (items: string[]) => items.map((i) => `<li><p>${i}</p></li>`).join('');

type Voice = { name: string; title: string; seat: string; photo?: string; text: string[] };

/** One colleague's piece: name, photo when the company site has one, position, then their words. */
const voice = (v: Voice) =>
  `<h3>${v.name}</h3>` +
  (v.photo ? `<img src="${v.photo}" alt="Photo of ${v.name}">` : '') +
  `<p><em>${v.title} · ${v.seat}</em></p>` +
  p(...v.text);

/* Twelve colleagues. Positions and words follow the campaign's review folder ("SimplifyQA 10 Years -
   Simple", 11 Dec 2026): one "LinkedIn post text" per person. The order is the campaign's, with one
   difference asked for by the Product Owner: on the website Naveen Kumar R S stands after the three
   co-founders (the campaign lists him last). The words are each person's draft: change a piece here when its owner changes it.
   A photo is shown only where the company site has one. Titles are HTML: write & as &amp;. */
const VOICES: Voice[] = [
  {
    name: 'Shreya Gupta', title: 'Co-Founder &amp; Chief Platform Officer, Simplify3x', seat: 'from the product desk', photo: '/people/shreya-gupta.jpg',
    text: [
      'Every product starts as one sentence. Ours, in 2016, was: testing should not need so much code.',
      'We drew SimplifyQA for a tester, not a programmer. Then customers kept asking (mobile, API, database, desktop, mainframe, SAP) and we kept drawing. Today it is one platform, from the first story to the final sign-off.',
      'One rule has stayed on the product desk for ten years: every feature has to pass one test. Can a tester use it without code?',
      'Thank you to every customer who told us what was missing, and to the team that built it.',
    ],
  },
  {
    name: 'Visakh ST', title: 'Co-Founder &amp; CTO, Simplify3x', seat: "from a co-founder's seat", photo: '/people/visakh-st.jpg',
    text: [
      'A product is a promise. Delivery is keeping it.',
      'In ten years SimplifyQA did not stay in one city: Bengaluru in 2016, Kuala Lumpur in 2017, Orlando in 2020, and banks and insurers across Africa in 2025. More than 70 customers have run their testing on it.',
      "From the delivery side, a product is only finished when the customer's release goes out on time.",
      'Thank you to our customers for the trust, and to every delivery team that earned it.',
    ],
  },
  {
    name: 'Ravi Reddy', title: 'Co-Founder &amp; Chief Strategy Officer, Simplify3x', seat: 'at the fork in the road', photo: '/people/ravi-reddy.jpg',
    text: [
      'From far away, ten years looks like a straight road. It never was.',
      'The first fork came early: stay a services company, or build our own product. We built. Then the forks kept coming. Write code, or no code. One technology, or eight. Cloud only, or on-premise too. One country, or three continents. Wait on AI, or build with it. Each time we took the harder road.',
      'On that road we met banks, insurers and healthcare companies. They cannot take shortcuts. Neither did we.',
      'Ten years of forks have taught me that strategy is mostly the roads you decide not to take. The next fork is already here.',
      'Thank you to the customers who took the harder road with us, and to the team that never asked for a shortcut.',
    ],
  },
  {
    name: 'Naveen Kumar R S', title: 'Engineering Head and Product Owner, SimplifyQA', seat: 'from the backlog', photo: '/people/naveen-kumar-r-s.jpg',
    text: [
      'I started in the code: more than 12,000 commits and merges across SimplifyQA since 2018. Today I lead engineering and own the backlog.',
      'The job changed from how to why. "Record a test from a prompt" is the how. "So a tester starts in minutes, not days" is the why.',
      'One question never changed: what makes testing simpler?',
      'Thank you to the developers and testers of SimplifyQA. You are the product.',
    ],
  },
  {
    name: 'Nagaraj M C', title: 'Chief Quality Officer, Simplify3x', seat: 'from the quality desk', photo: '/people/nagaraj-m-c.jpg',
    text: [
      'Thirty-five years in software have left me with one correction to make: quality is not inspected in at the end. It is built in, every day.',
      'I have seen the tools change many times, from paper test scripts to AI assistants. The questions before a release have not changed. Is every requirement covered by a test? Can anyone on the team read it? Does it run the same way every night? Do we know why it failed? Can we prove it?',
      'Tools change every few years. The discipline of quality does not.',
      'Thank you to every tester who refused to say "it should be fine".',
    ],
  },
  {
    name: 'Hari Babu Thulluri', title: 'Business Unit Head, Africa, Europe &amp; India', seat: 'on release night', photo: '/people/hari-babu-thulluri.jpg',
    text: [
      'I have spent 25 years with banks, insurers and healthcare companies. I know what a failed release costs.',
      'That is why the most important hour is the one before midnight. A failure found then is a fix. A failure found after is an incident.',
      'Ten years of SimplifyQA have taught my teams the same thing: customers do not buy a testing tool. They buy confidence on release day.',
      'Thank you to the customers who trust us with their releases, and to the teams who protect them.',
    ],
  },
  {
    name: 'Keyur Jani', title: 'Head of Delivery, Simplify3x', seat: 'from the newest floor',
    text: [
      'I did not lay the foundation. It was already standing when I walked in.',
      'So on day one I took the lift, floor by floor: no-code steps at the bottom, then one engine, eight technologies, cloud and on-premise, AI assistants. Built by many hands before mine.',
      'An architect checks three things: the foundation, the structure, and whether there is room to grow. All three hold. The top floor is still open, and that one is ours to build.',
      'You can only build high on what was built right.',
      'Thank you to everyone who built the floors I stand on.',
    ],
  },
  {
    name: 'Juny M Joseph', title: 'Delivery Head, Africa, Europe &amp; India', seat: 'from the daily stand-up',
    text: [
      'My whole job fits in one question: are we on track?',
      'I ask it every morning, with teams in Africa, in Europe and in India. Most days the answer is yes. Some days it is "blocked". Those are the days that matter. A blocker raised at stand-up costs a day. A blocker nobody mentions costs the release.',
      'Delivering SimplifyQA projects has taught me this: no project slips on the last day. It slips on the day nobody asks.',
      'Thank you to every team that answered honestly at stand-up, and to the customers who planned with us.',
    ],
  },
  {
    name: 'Shubhashini S', title: 'Head of Product Sales and Marketing, Simplify3x', seat: "from the customer's side",
    text: [
      'Every customer starts with one question: will my team be able to use this?',
      'The real answer is never in the manual. It is someone who picks up the call, shows the team how, and is on the line on go-live day.',
      'Customers forget the feature list. They remember how fast we answered.',
      'Thank you to every customer who gave us a first chance, and then a second.',
    ],
  },
  {
    name: 'Akula Suresh', title: 'Delivery &amp; Automation Lead, Simplify3x', seat: 'from day one',
    text: [
      'I was here when SimplifyQA was this small: one idea, one customer, and a team that believed.',
      'A product grows the way a tree does. Every year added a ring: more customers, more test cases, more night runs, more releases, more trust. Not one ring replaced the one before.',
      'Ten rings later, the first idea is still at the centre: make testing simple.',
      'Trust grows like a tree, one ring a year. You cannot rush it.',
      'Thank you to the customers who trusted us when we were small, and to everyone who added a ring.',
    ],
  },
  {
    name: 'Divya Bhat', title: 'Delivery Lead, Simplify3x', seat: 'from the delivery floor',
    text: [
      'Look at your automation and ask: who on the team can read this? Usually, one person. On release night, that is a problem.',
      'On the delivery floor I have watched the same test go from a page of code to five plain steps that a tester, a business analyst and an auditor can all follow.',
      'The best automation is the one the whole team can read.',
      'Thank you to the product team, for listening release after release.',
    ],
  },
  {
    name: 'Malatesha D S', title: 'Delivery &amp; Automation Lead, Simplify3x', seat: 'from the automation line',
    text: [
      'I do not test software. I build the line that tests it.',
      'Every new build comes down that line and meets the same checks, every time, day and night. The good ones go through. The bad one never leaves the building.',
      'One line became many: web, mobile, API. More than 3 million test runs have come down lines like these on SimplifyQA.',
      'People test what they remember. A line tests everything, every time.',
      'Thank you to the automation engineers who keep the line running while everyone else sleeps.',
    ],
  },
];

const ANNIVERSARY_BODY =
  '<h2>A letter from our founder</h2>' +
  p(
    'Before SimplifyQA, I spent years leading test automation programmes for global clients, and I kept seeing the same thing in every team I met. Automation frameworks took months to stabilise. Scripts broke with every release. Test cases piled up in spreadsheets, and good testers were held back because they were not programmers. Testing was meant to speed releases up. Too often it slowed them down.',
    'I was convinced there was a better way: one platform where any tester could plan, automate, run and prove their testing without writing code. In 2016 that idea became SimplifyQA. We began modestly, in Bengaluru, with a single customer who gave us the chance to prove our approach.',
    "Ten years on, SimplifyQA has run more than three million test executions, in our cloud and inside our customers' own data centres. Teams have built more than 300,000 test cases on it, and more than 70 customers have trusted it with their releases. We grew from web testing to eight technologies, and from one office in Bengaluru to teams in Malaysia and the United States.",
    'The hardest decision of the decade was also the best one. When the platform we started with could no longer carry where we wanted to go, we rebuilt it from the ground up. The new SimplifyQA went live in 2024.',
    'This year we took the step I have wanted since day one. A tester can now ask an AI assistant for what they need in plain words, and SimplifyQA does the work, with every step recorded and every result provable.',
    'To our customers: thank you. You trusted a young company with your releases, told us honestly when we fell short, and shaped this product more than any roadmap did. To my co-founders, our leadership team and every colleague who has built, tested, supported and sold SimplifyQA: this milestone is yours.',
    'The next ten years will change testing more than the last ten. Our promise stays the same: make quality simple, and make it provable.',
  ) +
  '<img src="/people/vijay-daniel.jpg" alt="Photo of Vijay Daniel">' +
  p('<strong>Vijay Daniel</strong><br>Founder and CEO, Simplify3x') +
  '<h2>Ten years in numbers</h2>' +
  `<ul>${li([
    '<strong>3M+</strong> test executions, cloud and on-premise',
    '<strong>300,000+</strong> test cases built on SimplifyQA',
    '<strong>70+</strong> customers have run their testing on it',
    '<strong>8</strong> technologies in one platform',
    '<strong>3</strong> countries, one team',
  ])}</ul>` +
  p('Customers across Asia, Africa and North America, in banking, airlines, mobility, healthcare, pharma, education and public services.') +
  '<h2>The journey: a decade in nine chapters</h2>' +
  p(
    '<strong>2016 · One idea, one customer.</strong> SimplifyQA starts in Bengaluru with a single customer and a simple belief: any tester should be able to automate.',
    '<strong>2017 · Across borders.</strong> Our Malaysia office opens, and the cloud platform goes live for customers.',
    '<strong>2019 · Eight technologies.</strong> Web, mobile, API, database, desktop, mainframe and SAP in one platform. APAC CIOOutlook names Simplify3x among the top software testing solution companies in APAC.',
    '<strong>2020 · Into the US.</strong> Our Orlando office opens, bringing the team closer to customers in North America.',
    '<strong>2022 · Breakout year.</strong> Twelve new customers come on board in twelve months.',
    '<strong>2023 · A record month.</strong> More than 27,000 test runs in a single month, and work begins on a completely new platform.',
    '<strong>2024 · Rebuilt from the ground up.</strong> The new SimplifyQA goes live, with a new agent and our own execution framework.',
    '<strong>2025 · New markets.</strong> Desktop automation arrives, and banks and insurers across Africa choose SimplifyQA.',
    '<strong>2026 · AI joins the team.</strong> AI assistants can now record, run and analyse tests in SimplifyQA. Three million executions and counting.',
  ) +
  '<h2>What SimplifyQA does today</h2>' +
  p(
    'One platform, from the first user story to the final sign-off.',
    '<strong>Plan.</strong> Releases, sprints, user stories, tasks and defects in one workspace, linked to every test. Connects with Jira and Azure DevOps.',
    '<strong>Design.</strong> Manual and automated test cases, reusable functions, a shared object repository and test data for every environment.',
    '<strong>Automate.</strong> Record or build tests step by step, without code, across eight technologies. One test can cross web, API, database and mainframe.',
    '<strong>Run.</strong> On your machines, in our cloud or on mobile device clouds. In parallel, on a schedule or from your delivery pipeline.',
    '<strong>Prove.</strong> Live dashboards and reports, evidence for every step, and e-signatures on manual runs for regulated teams.',
    '<strong>AI.</strong> AI drafts user stories, test cases and test data. With SimplifyQA MCP, the AI assistants your team already uses can record, run and analyse tests.',
  ) +
  '<h2>What ten years taught us</h2>' +
  `<ol>${li([
    "<strong>Customers write the roadmap.</strong> We went from web testing to eight technologies because customers asked. The best ideas in SimplifyQA started as a customer's problem.",
    '<strong>Have the courage to rebuild.</strong> In 2024 we rebuilt SimplifyQA from the ground up. It was the hardest decision of the decade, and it is why we are ready for the next one.',
    '<strong>AI must be provable.</strong> AI can now do the groundwork of testing. Every step it takes in SimplifyQA is recorded, so a person can always check what was done.',
  ])}</ol>` +
  '<h2>What comes next</h2>' +
  `<ul>${li([
    '<strong>AI that does the groundwork.</strong> More of the testing lifecycle driven from AI assistants, and an AI agent for desktop and web applications.',
    '<strong>Bring your own tests.</strong> Write Playwright tests in SimplifyQA, or bring the ones you already have, and run them beside your no-code tests.',
    '<strong>Faster, steadier runs.</strong> A rebuilt execution engine, deeper SAP support and closer work with Jira and Azure DevOps.',
  ])}</ul>` +
  '<h2>Ten years, seen from twelve seats</h2>' +
  p('Twelve colleagues look back on the decade, each from their own desk.') +
  VOICES.map(voice).join('') +
  '<h2>Thank you</h2>' +
  p(
    'To our customers, for trusting us with your releases. To every colleague, past and present, who built, tested, supported and sold SimplifyQA: this decade is yours.',
    'Our promise for the next ten years: make quality simple, and make it provable.',
    '<a href="/newsletters/simplifyqa-at-10.pdf">Download this newsletter as a PDF</a>',
  );

export const BUILT_IN_ISSUES: PublicPost[] = [
  {
    slug: 'simplifyqa-at-10',
    title: 'SimplifyQA at 10: ten years of making testing simple',
    excerpt:
      'In 2016, SimplifyQA began in Bengaluru with one customer and one idea. Ten years and more than three million test executions later, our founder looks back on the decade, and ahead to the next.',
    content: ANNIVERSARY_BODY,
    category: 'Newsletter',
    author: { name: 'Vijay Daniel', role: 'Founder and CEO, Simplify3x', avatar: '/people/vijay-daniel.jpg' },
    publishedAt: '2026-12-10T00:00:00.000Z',
    readTime: '10 min read',
    featuredImage: '',
    tags: ['Anniversary edition', '2016 to 2026'],
    seo: {
      metaTitle: 'SimplifyQA at 10: the anniversary newsletter',
      metaDescription:
        'The ten-year anniversary newsletter: a letter from the founder, the decade in nine chapters, what ten years taught us, what comes next, and twelve colleagues on the decade from their own desks.',
      ogImage: '',
    },
  },
];
