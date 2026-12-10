import { NewslettersPage } from '../../src/redesign/newsletters/NewsletterPages';
import { listNewsletters } from '../../src/lib/posts';
import { BreadcrumbJsonLd, buildMetadata } from '../../src/lib/seo';

export const metadata = buildMetadata({
  title: 'Newsletters',
  description:
    'Newsletters from the team behind SimplifyQA: what we shipped, what we learned and where the product is going.',
  path: '/newsletters',
});

// Issues come from the database, so the list is read on each request.
export const dynamic = 'force-dynamic';

export default async function Page() {
  const issues = await listNewsletters();
  return (
    <>
      <BreadcrumbJsonLd trail={[{ name: 'Home', path: '/' }, { name: 'Newsletters', path: '/newsletters' }]} />
      <NewslettersPage issues={issues} />
    </>
  );
}
