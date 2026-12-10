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
      ['Less upkeep', 'Self-healing locators for web and iOS save the fix to the object repository.'],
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
  { k: 'Test Automation', s: 'No-code automation for 8 technologies', i: 'flask', h: 'Record once. Mix technologies in one test.', f: ['Web, Android, iOS, Desktop, Mainframe, SAP, API and Database', 'Functions, test data and an object repository', 'Self-healing locators for web and iOS'], sc: ['nocode', 'multi', 'selfheal', 'green', 'devices', 'sap'] },
  { k: 'AI Test Assistant', s: 'Tests, data and answers with AI', i: 'spark', h: 'Start from the story, not from a blank page.', f: ['Story Studio writes stories and test cases from a requirement', 'AI DataGen creates test data', 'Runs on the AI provider you choose, with your own model keys'], sc: ['story', 'custom', 'aionce'] },
  { k: 'Defect Management', s: 'Defects logged from failed runs', i: 'bug', h: 'Know why it failed without reading logs.', f: ['Failed runs log defects for you', 'Ask the assistant why a run failed', 'Step screenshots as evidence'], sc: ['whyfail', 'askany', 'deskheal'] },
  { k: 'Release Orchestration', s: 'Execution plans, schedules, CI', i: 'playlist', h: 'Put regression on a schedule.', f: ['Execution plans group your suites', 'Once, every few minutes, hourly, daily, weekly or monthly', 'Any CI tool starts runs through the REST API'], sc: ['nightly', 'mobile'] },
  { k: 'Insights & Reports', s: 'Dashboards and reports', i: 'chart', h: 'See where the release stands.', f: ['Step-by-step reports with screenshots', 'Built-in dashboards with ready-made charts', 'PDF export'], sc: ['release', 'payment'] },
];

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
  'Self-healing locators work for web and iOS: the fix is saved to the object repository. It is rule-based.',
  'Runs: local or remote agents, cloud machines or Kubernetes, serial or parallel, with automatic re-run of failed tests. Mobile tests can run on BrowserStack, LambdaTest or Sauce Labs. Schedules: once, every few minutes, hourly, daily, weekly or monthly. Any CI tool can start runs through the REST API.',
  'Integrations: two-way sync with Jira and Azure DevOps; Slack and Microsoft Teams notifications.',
  'Deployment: SaaS in global and India regions, or on-premise. Single sign-on, roles and privileges, audit trail.',
  'Reports: step-by-step with screenshots, PDF export, built-in dashboards, e-signature on manual runs, protected test data masked in reports.',
  'Pricing: every plan includes the ALM package; automation is added per technology. There are two licences: an enterprise licence for a company and an individual licence for one person. Pricing is tailored to team size and deployment, and includes a 14-day pilot. Exact prices come from our team: use Book a demo or the contact form, and a person replies the same working day.',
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
