import LiveMcpPage from '../../src/redesign/live/LiveMcpPage';
import { BreadcrumbJsonLd, buildMetadata } from '../../src/lib/seo';
import { SITE_URL } from '../../src/lib/site';

const DESCRIPTION =
  'Connect your AI assistant to SimplifyQA. Create test cases from user stories, record and run tests on seven technologies, write custom methods while recording, and find out why a run failed. Works with Claude, Cursor, VS Code, Windsurf, Codex and Devin.';

export const metadata = buildMetadata({
  title: 'SimplifyQA MCP | Use SimplifyQA from your AI',
  description: DESCRIPTION,
  path: '/mcp',
  image: '/mcp/opengraph-image',
  absoluteTitle: true,
});

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SimplifyQA MCP',
  applicationCategory: 'DeveloperApplication',
  applicationSubCategory: 'MCP server for test automation',
  operatingSystem: 'Any AI assistant that supports MCP; Node.js 20 or newer',
  url: `${SITE_URL}/mcp`,
  publisher: { '@type': 'Organization', name: 'SimplifyQA', url: SITE_URL },
  description: DESCRIPTION,
  featureList: [
    'Create test cases from user stories',
    'Record tests on web, Android, iOS, desktop, mainframe, API and database',
    'Run tests from the assistant; mobile runs are scheduled in SimplifyQA',
    'Write custom methods while recording',
    'Find out why a run failed',
    'Nothing is saved until you click Save Testcase',
  ],
};

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'SimplifyQA MCP', path: '/mcp' }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <LiveMcpPage />
    </>
  );
}
