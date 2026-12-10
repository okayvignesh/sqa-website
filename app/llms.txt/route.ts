import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '../../src/lib/site';

export const dynamic = 'force-static';

// A plain-text guide to the site for AI assistants and crawlers. Keep it to pages that exist
// and to statements the pages themselves make.
export function GET() {
  const body = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

${SITE_NAME} is one workspace for project management, test management, no-code test automation, defects, execution and reports. It automates eight technologies: Web, Android, iOS, Desktop, Mainframe, SAP, API and Database. ${SITE_NAME} is a product of Simplify3x Software Private Limited.

## Product

- [Platform](${SITE_URL}/platform): Seven areas on one page, each with a live demo: project management, test management, test automation, AI test assistant, defect management, release orchestration, and insights and reports.
- [SimplifyQA MCP](${SITE_URL}/mcp): Connects AI assistants (Claude, Cursor, VS Code with Copilot, Windsurf, Codex, Devin) to SimplifyQA. Create test cases from user stories, record and run tests on seven technologies, write custom methods while recording, and find out why a run failed. Nothing is saved until you click Save Testcase.
- [Demos](${SITE_URL}/demos): Twenty-one demos drawn live in the page: AI recording, no-code automation, schedules, self-healing locators, e-signature and reports.
- [Scroll](${SITE_URL}/scroll): Documentation and wiki product for teams, with SimplifyQA test cases and reports embedded in pages.
- [Integrations](${SITE_URL}/integrations): Two-way sync with Jira and Azure DevOps; Slack and Microsoft Teams notifications; runs started from any CI tool through the REST API; mobile tests on BrowserStack, LambdaTest or Sauce Labs.
- [Pricing](${SITE_URL}/pricing): Every plan includes the full ALM package; automation is added per technology. Licences for companies and for individuals. Priced on a demo call, with a 14-day pilot.
- [Security](${SITE_URL}/security): Single sign-on, roles and privileges, audit trail, e-signature and masked test data; SaaS in global and India regions or on-premise; ISO/IEC 27001:2022 certificate and SOC 2 Type 2 report held by Simplify3x.

## Company

- [About](${SITE_URL}/about): Who makes ${SITE_NAME}, the ten years from 2016 to 2026, leadership and offices.
- [Customers](${SITE_URL}/customer-success): Enterprises that run their testing on ${SITE_NAME}.
- [Newsletters](${SITE_URL}/newsletters): Newsletters from the team, including the ten-year anniversary issue.
- [Blog](${SITE_URL}/blog): Articles from the team.
- [Contact](${SITE_URL}/contact): Talk to sales, book a demo or send a message.
- [Privacy](${SITE_URL}/privacy) and [Terms](${SITE_URL}/terms).

## Sitemap

The full machine-readable sitemap is at ${SITE_URL}/sitemap.xml.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
