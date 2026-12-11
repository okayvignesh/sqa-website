/* Facts about the company behind SimplifyQA, used by the footer, the About page, the Security page
   and the newsletters. Every line here is public on simplify3x.com or in the published
   ten-year newsletter. Change a fact here and every page that shows it follows. */

export const COMPANY = {
  name: 'Simplify3x',
  legalName: 'Simplify3x Software Private Limited',
  url: 'https://simplify3x.com',
  careersUrl: 'https://www.hire3x.com/careers',
  linkedin: 'https://www.linkedin.com/company/simplify3x/',
  productLinkedin: 'https://www.linkedin.com/company/simplifyqa',
  docsUrl: 'https://docs.simplifyqa.ai',
  /** White wordmark with the orange mark; made for dark backgrounds. */
  logoOnDark: '/brand/simplify3x-white.webp',
} as const;

export type Person = { name: string; title: string; photo?: string };

/** Leadership, with the photos shown on simplify3x.com. */
export const LEADERS: Person[] = [
  { name: 'Vijay Daniel', title: 'Founder and CEO', photo: '/people/vijay-daniel.jpg' },
  { name: 'Ravi Reddy', title: 'Co-Founder & Chief Strategy Officer', photo: '/people/ravi-reddy.jpg' },
  { name: 'Shreya Gupta', title: 'Co-Founder & Chief Platform Officer', photo: '/people/shreya-gupta.jpg' },
  { name: 'Nagaraj M C', title: 'Chief Quality Officer', photo: '/people/nagaraj-m-c.jpg' },
  { name: 'Visakh ST', title: 'Co-Founder & CTO', photo: '/people/visakh-st.jpg' },
  // after the co-founders, by the Product Owner's instruction (11 Dec 2026); the photo is his LinkedIn portrait
  { name: 'Naveen Kumar R S', title: 'Engineering Head and Product Owner, SimplifyQA', photo: '/people/naveen-kumar-r-s.jpg' },
  { name: 'Hari Babu Thulluri', title: 'Business Unit Head, Africa, Europe & India', photo: '/people/hari-babu-thulluri.jpg' },
];

/** The ten years in nine chapters, as told in the ten-year newsletter. */
export const JOURNEY: Array<{ year: string; title: string; text: string }> = [
  { year: '2016', title: 'One idea, one customer', text: 'SimplifyQA starts in Bengaluru with a single customer and a simple belief: any tester should be able to automate.' },
  { year: '2017', title: 'Across borders', text: 'Our Malaysia office opens, and the cloud platform goes live for customers.' },
  { year: '2019', title: 'Eight technologies', text: 'Web, mobile, API, database, desktop, mainframe and SAP in one platform. APAC CIOOutlook names Simplify3x among the top software testing solution companies in APAC.' },
  { year: '2020', title: 'Into the US', text: 'Our Orlando office opens, bringing the team closer to customers in North America.' },
  { year: '2022', title: 'Breakout year', text: 'Twelve new customers come on board in twelve months.' },
  { year: '2023', title: 'A record month', text: 'More than 27,000 test runs in a single month, and work begins on a completely new platform.' },
  { year: '2024', title: 'Rebuilt from the ground up', text: 'The new SimplifyQA goes live, with a new agent and our own execution framework.' },
  { year: '2025', title: 'New markets', text: 'Desktop automation arrives, and banks and insurers across Africa choose SimplifyQA.' },
  { year: '2026', title: 'AI joins the team', text: 'AI assistants can now record, run and analyse tests in SimplifyQA. Three million executions and counting.' },
];

/** Numbers shown on the About page. Same figures as the home page, plus the technology count. */
export const ABOUT_NUMBERS: Array<[figure: string, label: string]> = [
  ['10', 'years, 2016 to 2026'],
  ['3M+', 'test executions, cloud and on-premise'],
  ['300K+', 'test cases built on SimplifyQA'],
  ['40+', 'enterprises on three continents'],
  ['8', 'technologies in one platform'],
];

/* ---------- integrations: only what the product does today ---------- */
export type Integration = { name: string; logo?: string; icon?: string };
export const INTEGRATION_GROUPS: Array<{ title: string; text: string; items: Integration[] }> = [
  {
    title: 'Work management',
    text: 'Two-way sync. Stories, tasks and defects stay the same on both sides.',
    items: [{ name: 'Jira', logo: 'jira' }, { name: 'Azure DevOps', logo: 'azuredevops' }],
  },
  {
    title: 'Notifications',
    text: 'Run results and approvals reach the team where it already talks.',
    items: [{ name: 'Slack', logo: 'slack' }, { name: 'Microsoft Teams', logo: 'teams' }],
  },
  {
    title: 'Delivery pipelines',
    text: 'Any CI tool starts a run through the REST API and reads the result.',
    items: [{ name: 'Jenkins', icon: 'playlist' }, { name: 'GitLab CI', icon: 'playlist' }, { name: 'Azure Pipelines', logo: 'azuredevops' }, { name: 'GitHub Actions', logo: 'githubactions' }],
  },
  {
    title: 'Mobile device clouds',
    text: 'Android and iOS tests run on real devices you do not have to own.',
    items: [{ name: 'BrowserStack', logo: 'browserstack' }, { name: 'LambdaTest', icon: 'cloud' }, { name: 'Sauce Labs', logo: 'saucelabs' }],
  },
  {
    title: 'Where tests run',
    text: 'On your own machines through the SimplifyQA agent, on cloud machines, or on your cluster.',
    items: [{ name: 'Local and remote agents', icon: 'desktop' }, { name: 'Cloud machines', icon: 'cloud' }, { name: 'Kubernetes', logo: 'kubernetes' }],
  },
  {
    title: 'AI assistants, through SimplifyQA MCP',
    text: 'Create, record and run tests from the assistant your team already uses.',
    items: [{ name: 'Claude', icon: 'spark' }, { name: 'Cursor', icon: 'spark' }, { name: 'VS Code', icon: 'spark' }, { name: 'Windsurf', icon: 'spark' }, { name: 'Codex', icon: 'spark' }, { name: 'Devin', icon: 'spark' }],
  },
];

/* ---------- security: only what is in the product or published by the company ---------- */
export const SECURITY_PRODUCT: Array<[title: string, text: string]> = [
  ['Single sign-on', 'People sign in with your company identity.'],
  ['Roles and privileges', 'Access to projects and actions is set by role.'],
  ['Audit trail', 'Changes are recorded with who made them and when.'],
  ['Review and approval', 'Test cases can require approval. Nothing from an AI recording is saved until a person clicks Save Testcase.'],
  ['E-signature on manual runs', 'The tester signs in again and signs. The signature stays with the record.'],
  ['Protected test data', 'Protected values are masked in reports.'],
];
export const SECURITY_HOSTING: Array<[title: string, text: string]> = [
  ['SaaS', 'Hosted by SimplifyQA in the global region or the India region.'],
  ['On-premise', 'Installed in your own environment, behind your own controls.'],
  ['Your AI, your keys', 'AI features run on the AI provider you choose, with your own model keys.'],
];
