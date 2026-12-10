import LiveIntegrationsPage from '../../src/redesign/live/LiveIntegrationsPage';
import { BreadcrumbJsonLd, buildMetadata } from '../../src/lib/seo';

export const metadata = buildMetadata({
  title: 'Integrations',
  description:
    'SimplifyQA syncs two ways with Jira and Azure DevOps, notifies Slack and Microsoft Teams, starts runs from any CI tool through the REST API, and runs mobile tests on BrowserStack, LambdaTest or Sauce Labs.',
  path: '/integrations',
});

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Integrations', path: '/integrations' }]} />
      <LiveIntegrationsPage />
    </>
  );
}
