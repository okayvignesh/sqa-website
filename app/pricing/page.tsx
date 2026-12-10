import LivePricingPage from '../../src/redesign/live/LivePricingPage';
import { BreadcrumbJsonLd, buildMetadata } from '../../src/lib/seo';

export const metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Every SimplifyQA plan includes the full ALM package. Add automation for the technologies your team tests, then take your package to a demo. Priced for your team size and deployment, with a 14-day pilot.',
  path: '/pricing',
  image: '/pricing/opengraph-image',
});

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Pricing', path: '/pricing' }]} />
      <LivePricingPage />
    </>
  );
}
