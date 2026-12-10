import LivePlatformPage from '../../src/redesign/live/LivePlatformPage';
import { BreadcrumbJsonLd, buildMetadata } from '../../src/lib/seo';

export const metadata = buildMetadata({
  title: 'Platform',
  description:
    'Every stage of quality in one workspace: project management, test management, no-code test automation for eight technologies, AI test assistant, defects, release orchestration and reports. Choose an area and watch it work.',
  path: '/platform',
});

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Platform', path: '/platform' }]} />
      <LivePlatformPage />
    </>
  );
}
