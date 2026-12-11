/* Copy and lists for the live pages. Change wording here; the components only lay it out. */

export const PROOF: Array<[figure: string, label: string]> = [
  ['3M+', 'test executions'],
  ['300K+', 'test cases'],
  ['40+', 'enterprises on three continents'],
  ['10', 'years, 2016 to 2026'],
];

export const ASSISTANTS = ['Claude', 'Cursor', 'VS Code', 'Windsurf', 'Codex', 'Devin'] as const;

export type Role = { k: string; scene: string; h: string; p: Array<[title: string, text: string]> };
export const ROLES: Role[] = [
  {
    k: 'QA lead', scene: 'esign', h: 'Manual and automated tests in one place.',
    p: [
      ['One source of truth', 'Test cases, suites, runs and defects stay linked to the user story they cover.'],
      ['Review before it counts', 'Approval on test cases, and on every AI recording.'],
      ['Evidence built in', 'Step screenshots, PDF reports and e-signature on manual runs.'],
    ],
  },
  {
    k: 'Automation engineer', scene: 'nocode', h: 'Record once. Reuse everywhere.',
    p: [
      ['No-code first', 'Each action becomes a step. Add a custom method when nothing fits.'],
      ['Data and functions', 'One recording, ten rows of data, one shared Login function.'],
      ['Less upkeep', 'Self-healing on every technology saves the fix to the object repository.'],
    ],
  },
  {
    k: 'Engineering leader', scene: 'release', h: 'Know where the release stands.',
    p: [
      ['One view of quality', 'Tests passed and failed, open defects, stories with no tests.'],
      ['Regression on a schedule', 'Execution plans run on cloud machines while the team sleeps.'],
      ['Fits your controls', 'SaaS or on-premise, your own AI keys, single sign-on and an audit trail.'],
    ],
  },
  {
    k: 'Auditor', scene: 'auditor', h: 'Proof, from requirement to signature.',
    p: [
      ['Linked end to end', 'Requirement, test case, execution and defect in one chain.'],
      ['Signed executions', 'The tester signs in again and signs. The signature stays with the record.'],
      ['Protected data stays masked', 'Protected values are masked in reports.'],
    ],
  },
];

export const DEPLOYMENT: Array<[label: string, text: string]> = [
  ['SaaS · Global', 'Hosted by SimplifyQA in the global region. Nothing to install on your servers.'],
  ['SaaS · India', 'Hosted by SimplifyQA in the India region.'],
  ['On-premise', 'Installed in your own environment.'],
];

export const RUN_ON: Array<[label: string, text: string]> = [
  ['Local', 'Tests run on your own machine through the SimplifyQA agent.'],
  ['Remote', 'Tests run on another machine in your network.'],
  ['Cloud', 'Tests run in parallel on cloud machines.'],
  ['Kubernetes', 'Tests run on your Kubernetes cluster.'],
  ['Device cloud', 'Mobile tests run on BrowserStack, LambdaTest or Sauce Labs devices.'],
];

/** Orbit around the SimplifyQA mark. `logo` is a file in /public/stage/logos; `icon` is a kit icon. */
export type Satellite = { label: string; logo?: string; icon?: string };
export const ORBIT_OUTER: Satellite[] = [
  { label: 'Jira', logo: 'jira' },
  { label: 'Azure DevOps', logo: 'azuredevops' },
  { label: 'Slack', logo: 'slack' },
  { label: 'Teams', logo: 'teams' },
  { label: 'GitHub Actions', logo: 'githubactions' },
  { label: 'Kubernetes', logo: 'kubernetes' },
];
export const ORBIT_INNER: Satellite[] = [
  { label: 'BrowserStack', logo: 'browserstack' },
  { label: 'LambdaTest', icon: 'cloud' },
  { label: 'Sauce Labs', logo: 'saucelabs' },
  { label: 'REST API', icon: 'api' },
];

export const SHIPPED: Array<{ when: string; name: string; text: string }> = [
  { when: 'November 2026', name: 'SimplifyQA 6.10', text: 'SimplifyQA MCP. Schedules every few minutes. Bulk step actions. SimplifyQA Scroll.' },
  { when: 'October 2026', name: 'SimplifyQA 6.9', text: 'Suite canvas view. Copy and paste of steps. Richer IF and FOR conditions.' },
  { when: 'September 2026', name: 'SimplifyQA 6.8', text: 'Local parallel suite runs. Device-cloud runs from plans and pipelines.' },
];

export type Area = { k: string; s: string; i: string; h: string; f: string[]; sc: string[] };
export const AREAS: Area[] = [
  { k: 'Project Management', s: 'Backlog, sprints and releases', i: 'cube', h: 'Plan the work where the tests live.', f: ['Epics, features, user stories and tasks', 'Sprint Board, My Board and release plan', 'Two-way sync with Jira and Azure DevOps'], sc: ['req', 'jira'] },
  { k: 'Test Management', s: 'Test cases, suites and manual runs', i: 'clip', h: 'Manual and automated tests in one place.', f: ['Review and approval on test cases', 'Links to user stories and defects', 'E-signature on manual runs'], sc: ['esign', 'auditor'] },
  { k: 'Test Automation', s: 'No-code automation for 8 technologies', i: 'flask', h: 'Record once. Mix technologies in one test.', f: ['Web, Android, iOS, Desktop, Mainframe, SAP, API and Database', 'Functions, test data and an object repository', 'Self-healing on every technology'], sc: ['nocode', 'multi', 'selfheal', 'green', 'devices', 'sap'] },
  { k: 'AI Test Assistant', s: 'Tests, data and answers with AI', i: 'spark', h: 'Start from the story, not from a blank page.', f: ['Story Studio writes stories and test cases from a requirement', 'AI DataGen creates test data', 'Runs on the AI provider you choose, with your own model keys'], sc: ['story', 'custom', 'aionce'] },
  { k: 'Defect Management', s: 'Defects logged from failed runs', i: 'bug', h: 'Know why it failed without reading logs.', f: ['Failed runs log defects for you', 'Ask the assistant why a run failed', 'Step screenshots as evidence'], sc: ['whyfail', 'askany', 'deskheal'] },
  { k: 'Release Orchestration', s: 'Execution plans, schedules, CI', i: 'playlist', h: 'Put regression on a schedule.', f: ['Execution plans group your suites', 'Once, every few minutes, hourly, daily, weekly or monthly', 'Any CI tool starts runs through the REST API'], sc: ['nightly', 'mobile'] },
  { k: 'Insights & Reports', s: 'Dashboards and reports', i: 'chart', h: 'See where the release stands.', f: ['Step-by-step reports with screenshots', 'Built-in dashboards with ready-made charts', 'PDF export'], sc: ['release', 'payment'] },
];

/* ---------- capabilities: three groups of three, each panel with a small live screen ----------
   `k` names the screen in minis.ts. Every sentence here was checked against the product:
   say only what the screen in the product can do today. */
export type Capability = { k: string; title: string; text: string; color: string; seconds: number; alt: string };
export const CAPABILITY_TABS: Array<{ label: string; icon: string; panels: Capability[] }> = [
  {
    label: 'Test every layer', icon: 'layers',
    panels: [
      {
        k: 'api', title: 'API tests', color: '#7C3AED', seconds: 7,
        text: 'REST, GraphQL and gRPC calls as test steps. Assert on status, headers, body and response time. Bring your Postman collections.',
        alt: 'An API call is sent, the response arrives and the assertions pass. The example repeats for REST, GraphQL and gRPC.',
      },
      {
        k: 'db', title: 'Database checks', color: '#0E7490', seconds: 7,
        text: 'Query MySQL, PostgreSQL, Oracle, SQL Server, Db2 or MongoDB inside the same test, and check what was really saved.',
        alt: 'A query runs on a test database, one row comes back and its status is checked. The example repeats for six databases.',
      },
      {
        k: 'mock', title: 'Service Virtualization', color: '#B45309', seconds: 9,
        text: 'Mock a REST API that is not ready yet. Rules on the request decide which response comes back.',
        alt: 'A mock payments API receives two calls. A large amount matches a rule and gets 403. A small amount gets the default 200.',
      },
    ],
  },
  {
    label: 'Logic and data, no code', icon: 'tree',
    panels: [
      {
        k: 'logic', title: 'Conditions and loops', color: '#2563EB', seconds: 9,
        text: 'IF, ELSE, FOR and WHILE are steps you add to the test. The test decides and repeats by itself.',
        alt: 'A test runs an IF step, skips the ELSE branch, then repeats a step three times in a FOR loop.',
      },
      {
        k: 'data', title: 'Test data', color: '#15803D', seconds: 8,
        text: 'One test case, many rows. Formulas in cells, values passed between steps at run time, protected values masked.',
        alt: 'Three rows of test data are filled in, with a masked password and a date formula, and the test runs once for each row.',
      },
      {
        k: 'files', title: 'Files and documents', color: '#BE123C', seconds: 9,
        text: 'Check the text of a PDF, read and write Excel and CSV, compare JSON, confirm a download arrived.',
        alt: 'A test downloads a statement, checks text in the PDF, reads a cell from Excel and compares two JSON values.',
      },
    ],
  },
  {
    label: 'Run it, prove it', icon: 'shield',
    panels: [
      {
        k: 'flow', title: 'Workflow Builder', color: '#4338CA', seconds: 9,
        text: 'Chain test cases on a canvas, with conditions and loops between them, across technologies and projects.',
        alt: 'On a canvas, a web test case, an API test case and a database test case run in order, joined by a condition and a loop.',
      },
      {
        k: 'proof', title: 'Evidence on every run', color: '#B91D2D', seconds: 8,
        text: 'Step screenshots, a video of the run and the network calls behind it.',
        alt: 'A report shows the video of a run, a screenshot for each step and the network calls made during it.',
      },
      {
        k: 'trace', title: 'Traceability', color: '#0F766E', seconds: 8,
        text: 'RTM links epic, feature, user story, test case and defect. Impact Analysis lists the tests a changed story touches.',
        alt: 'A traceability matrix links epics, features, user stories, test cases and a defect. A changed story flags two test cases.',
      },
    ],
  },
];
/** Smaller things that are also in the product, named the way the product names them. */
export const CAPABILITY_MORE = [
  'API Import from Postman', 'Run Time parameters', 'Import Data from Excel', 'Pipelines', 'Custom fields',
  'Step Level Execution', 'Bulk Report Download',
];

/* ---------- what is coming: shipped, in progress, next; then the vision ----------
   No dates here. "In progress" and "Next" are direction, not a commitment; the section says so. */
export const ROADMAP: Array<{ stage: string; note: string; items: Array<[title: string, text: string]> }> = [
  {
    stage: 'Shipped', note: 'In the product today',
    items: SHIPPED.map((s) => [`${s.name} · ${s.when}`, s.text] as [string, string]),
  },
  {
    stage: 'In progress', note: 'Being built now',
    items: [
      ['An AI agent on your desktop', 'A desktop app with SimplifyQA built in. Ask in plain language; it works on your desktop and web applications and hands you the result to review.'],
      ['Playwright beside no-code', 'Write Playwright tests in SimplifyQA, or bring the ones you already have, and run them beside your no-code tests.'],
      ['More from your AI assistant', 'SimplifyQA MCP keeps growing, so more of the testing lifecycle can start from a chat.'],
    ],
  },
  {
    stage: 'Next', note: 'Planned',
    items: [
      ['A rebuilt execution engine', 'Faster, steadier runs.'],
      ['Deeper SAP support', 'More of your SAP processes covered without code.'],
      ['Closer work with Jira and Azure DevOps', 'Less moving between tools to keep work and tests in step.'],
    ],
  },
];
export const VISION = {
  promise: 'Make quality simple, and make it provable.',
  text: 'That is our promise for the next ten years. The next step is AI that joins the team the way a person does: it is given a role, its work is checked before it is trusted, and everything it does stays on record.',
  note: 'This is our direction, not a commitment to dates. Plans can change.',
};

/* ---------- SimplifyQA MCP ---------- */
export const MCP_STATS: Array<[figure: string, label: string]> = [
  ['7', 'technologies to record and run'],
  ['6', 'AI assistants supported'],
  ['1', 'npx command to install'],
  ['0', 'recordings saved without your review'],
];
export const MCP_STEPS: Array<[title: string, text: string]> = [
  ['Connect', 'Add simplify3x-connect to your AI assistant.'],
  ['Start from a story', 'Create test cases from a user story.'],
  ['AI records', 'The assistant records the steps on your application.'],
  ['You review', 'Nothing is saved until you click Save Testcase.'],
  ['Run', 'Run from chat. Mobile runs are scheduled in SimplifyQA.'],
  ['Find out why', 'Ask why a run failed.'],
];
export const MCP_CONFIG = `{
  "mcpServers": {
    "simplify3x-connect": {
      "command": "npx",
      "args": ["-y", "simplify3x-connect"],
      "env": {
        "QA_MCP_PROVIDER": "simplifyqa",
        "QA_BASE_URL": "https://your-company.simplifyqa.ai",
        "QA_MCP_TOKEN": "<your API token>",
        "QA_MCP_PROJECT_ID": "<your project id>",
        "QA_MCP_URL": "<desktop agent address, for recording>"
      }
    }
  }
}`;
export const MCP_CONFIG_NOTES: Record<(typeof ASSISTANTS)[number], string> = {
  Claude: 'Add this to .mcp.json in Claude Code, then reload.',
  Cursor: 'Add this to .mcp.json in Cursor, then reload.',
  'VS Code': 'Add the same server in the MCP settings of VS Code with Copilot.',
  Windsurf: 'Add this to .mcp.json in Windsurf, then reload.',
  Codex: 'Add the same server in the MCP settings of Codex.',
  Devin: 'Add the same server in the MCP settings of Devin.',
};
export const MCP_MATRIX: Array<[target: string, record: string, run: string | null]> = [
  ['Web, Desktop, Mainframe, API, Database', 'Yes', 'From your assistant'],
  ['Android, iOS', 'Yes', 'Scheduled in SimplifyQA'],
  ['SAP', 'On the platform, not over MCP', null],
  ['Find and fix a failed test from chat', 'Desktop tests today', null],
];

/* ---------- pricing ---------- */
export const ALM_PACKAGE =
  'Requirements, test cases, test planning and execution, defects, traceability, reports and dashboards, roles and privileges, single sign-on, audit trail, and Jira, Azure DevOps, Slack and Teams integrations.';
export const ADDONS: Array<[name: string, text: string]> = [
  ['Web automation', 'Cross-browser tests with self-healing locators.'],
  ['API and database automation', 'API tests and database checks, driven by test data.'],
  ['Desktop automation', 'Windows desktop applications.'],
  ['Mobile automation', 'Android and iOS on real devices, emulators, simulators and device clouds.'],
  ['Mainframe automation', 'Record and run green-screen tests with no-code actions.'],
  ['SAP automation', 'Record and run SAP tests with no-code actions.'],
];

/* ---------- Ask SimplifyQA: the only facts the widget answers from ---------- */
export const FACTS = [
  'SimplifyQA is one workspace for project management (epics, features, user stories, tasks, Sprint Board, My Board, release plan), test management, no-code test automation, defects, execution and reports.',
  'It automates eight technologies: Web, Android, iOS, Desktop (Windows), Mainframe (green screen), SAP, API and Database. One test case can mix technologies.',
  'No code is needed: each recorded action becomes a step (object, action, data). A custom method can be added when no action fits.',
  'SimplifyQA MCP connects AI assistants (Claude, Cursor, VS Code with Copilot, Windsurf, Codex, Devin) to SimplifyQA. It creates test cases from user stories, records and runs tests on seven technologies (all except SAP), writes custom methods while recording and explains why a run failed. Nothing is saved until the user clicks Save Testcase. Mobile runs are scheduled in SimplifyQA, not from the assistant. Finding and fixing a failed test from chat works for Desktop tests today.',
  'Story Studio writes user stories and test cases from a requirement. AI DataGen creates test data. AI features run on the AI provider the customer chooses, with their own model keys.',
  'Self-healing works on web, Android, iOS, desktop and mainframe. During a run, a changed web or iOS locator is found again by itself. Through SimplifyQA MCP, the assistant pulls the failed test case, finds the step that broke, fixes the object and runs the test again. Either way the fix is saved to the object repository.',
  'Runs: local or remote agents, cloud machines or Kubernetes, serial or parallel, with automatic re-run of failed tests. Mobile tests can run on BrowserStack, LambdaTest or Sauce Labs. Schedules: once, every few minutes, hourly, daily, weekly or monthly. Any CI tool can start runs through the REST API.',
  'Integrations: two-way sync with Jira and Azure DevOps; Slack and Microsoft Teams notifications.',
  'Deployment: SaaS in global and India regions, or on-premise. Single sign-on, roles and privileges, audit trail.',
  'Reports: step-by-step with screenshots, PDF export, built-in dashboards, e-signature on manual runs, protected test data masked in reports.',
  'Pricing: every plan includes the ALM package; automation is added per technology. There are two licences: an enterprise licence for a company and an individual licence for one person. Pricing is tailored to team size and deployment, and includes a 14-day pilot. Exact prices come from our team: use Book a demo or the contact form, and a person replies the same working day.',
  'Beyond the screen: API tests cover REST, GraphQL (as the body of a REST call) and gRPC, with assertions on status, headers, body and response time, and Postman collections can be imported. Database steps run on MySQL, PostgreSQL, Oracle, SQL Server, Db2 and MongoDB. Service Virtualization mocks a REST API: rules on the request decide which response is returned.',
  'A test can hold conditions and loops (IF, ELSE, FOR, WHILE) as steps, use test data with iterations, formulas and run-time parameters, and work with files: PDF text, Excel, CSV and JSON. Workflow Builder chains test cases on a canvas. A run can keep step screenshots, a video and network logs. RTM and Impact Analysis trace requirements to test cases and defects.',
  'What is coming. In progress: an AI agent on the desktop, Playwright tests beside no-code tests, and more of the testing lifecycle from AI assistants through SimplifyQA MCP. Planned next: a rebuilt execution engine, deeper SAP support and closer work with Jira and Azure DevOps. This is our direction, not a commitment to dates.',
];

/** [keywords, the question shown as a suggestion, index into FACTS] */
export const ASK_TOPICS: Array<[keys: string[], question: string, fact: number]> = [
  [['sap', 'mainframe', 'green', 'technolog', 'desktop', 'support'], 'Does it support SAP and mainframe?', 1],
  [['code', 'script', 'no-code', 'program'], 'Do we need to write code?', 2],
  [['mcp', 'claude', 'cursor', 'copilot', 'assistant', 'devin', 'codex', 'windsurf'], 'Which AI assistants work with it?', 3],
  [['jira', 'azure', 'integrat', 'slack', 'teams'], 'What does it integrate with?', 7],
  [['premise', 'on-prem', 'deploy', 'host', 'saas', 'region'], 'Can we host it ourselves?', 8],
  [['price', 'pricing', 'cost', 'licen', 'pilot', 'trial', 'buy', 'individual', 'enterprise', 'quote', 'contact', 'sales'], 'How is it priced?', 10],
  [['heal', 'locator', 'flaky', 'maintenance'], 'What is self-healing?', 5],
  [['schedul', 'nightly', 'ci', 'pipeline', 'cloud', 'parallel', 'device', 'mobile', 'android', 'ios'], 'Where and when do tests run?', 6],
  [['ai', 'model', 'key', 'story', 'data'], 'Which AI does it use?', 4],
  [['report', 'dashboard', 'pdf', 'evidence', 'signature', 'audit'], 'What reporting do we get?', 9],
  [['api', 'apis', 'rest', 'graphql', 'grpc', 'postman', 'database', 'databases', 'sql', 'oracle', 'postgres', 'mysql', 'mongo', 'db2', 'mock', 'virtuali', 'stub'], 'Does it test APIs and databases?', 11],
  [['condition', 'loop', 'formula', 'excel', 'csv', 'json', 'workflow', 'video', 'rtm', 'traceab', 'impact'], 'What else can a test do?', 12],
  [['roadmap', 'coming', 'future', 'next', 'playwright', 'vision', 'upcoming'], 'What is coming next?', 13],
];
export const ASK_SUGGESTIONS = [0, 2, 4, 5].map((i) => ASK_TOPICS[i][1]);
export const ASK_UNKNOWN = 'I do not have that on this site yet. Book a demo and a solutions engineer will answer it.';

/** Answer from the facts by keyword. Used when no AI service is configured, and as its fallback. */
export function answerFromFacts(question: string): string {
  const s = question.toLowerCase();
  let best: (typeof ASK_TOPICS)[number] | null = null;
  let score = 0;
  for (const topic of ASK_TOPICS) {
    // whole words for short keys ("ai", "ci", "ios"), substring for stems ("technolog", "schedul")
    const n = topic[0].filter((k) => (k.length <= 3 ? new RegExp(`\\b${k}\\b`).test(s) : s.includes(k))).length;
    if (n > score) {
      score = n;
      best = topic;
    }
  }
  return best ? FACTS[best[2]] : ASK_UNKNOWN;
}
