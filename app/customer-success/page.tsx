import CustomerSuccessPage from '../../src/redesign/pages/CustomerSuccessPage';
import { BreadcrumbJsonLd, buildMetadata } from '../../src/lib/seo';

export const metadata = buildMetadata({
  title: 'Customers',
  description:
    'The enterprises that run their testing on SimplifyQA, across banking, airlines, mobility, healthcare, pharma, education and public services.',
  path: '/customer-success',
  image: '/customer-success/opengraph-image',
});

export default function Page() {
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Customers', path: '/customer-success' }]} />
      <CustomerSuccessPage />
    </>
  );
}
