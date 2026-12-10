import LiveHomePage from '../src/redesign/live/LiveHomePage';
import { buildMetadata } from '../src/lib/seo';

export const metadata = buildMetadata({
  title: 'SimplifyQA | Project Management, Test Management & AI Automation',
  description:
    'SimplifyQA is an AI-powered project management, test management, and test automation platform for web, mobile, API, SAP, and mainframe teams. Create and run automation test cases from any AI via SimplifyQA MCP.',
  path: '/',
  absoluteTitle: true,
});

export default function Page() {
  return <LiveHomePage />;
}
