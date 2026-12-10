import LiveSecurityPage from '../../src/redesign/live/LiveSecurityPage';
import { BreadcrumbJsonLd, buildMetadata } from '../../src/lib/seo';

export const metadata = buildMetadata({
  title: 'Security',
  description:
    'Security in SimplifyQA: single sign-on, roles and privileges, audit trail, e-signature and masked test data; SaaS or on-premise; and the ISO/IEC 27001:2022 certificate and SOC 2 Type 2 report held by Simplify3x.',
  path: '/security',
});

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Security', path: '/security' }]} />
      <LiveSecurityPage />
    </>
  );
}
