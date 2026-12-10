import { notFound } from 'next/navigation';
import { NewsletterIssuePage } from '../../../src/redesign/newsletters/NewsletterPages';
import { getNewsletterBySlug } from '../../../src/lib/posts';
import { BreadcrumbJsonLd, buildMetadata } from '../../../src/lib/seo';
import { SITE_URL, absoluteUrl } from '../../../src/lib/site';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const issue = await getNewsletterBySlug(slug);
  if (!issue) return { title: 'Newsletter not found', robots: { index: false, follow: true } };
  return buildMetadata({
    title: issue.seo?.metaTitle?.trim() || issue.title,
    description: issue.seo?.metaDescription?.trim() || issue.excerpt,
    path: `/newsletters/${issue.slug}`,
    image: issue.seo?.ogImage?.trim() || issue.featuredImage || undefined,
    ogType: 'article',
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const issue = await getNewsletterBySlug(slug);
  if (!issue) notFound();

  const url = absoluteUrl(`/newsletters/${issue.slug}`);
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: issue.title,
    description: issue.excerpt,
    datePublished: issue.publishedAt,
    dateModified: issue.publishedAt,
    author: {
      '@type': 'Person',
      name: issue.author.name,
      ...(issue.author.role ? { jobTitle: issue.author.role } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: 'Simplify3x Software Private Limited',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/simplify_logo.svg` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
  };

  return (
    <>
      <BreadcrumbJsonLd
        trail={[
          { name: 'Home', path: '/' },
          { name: 'Newsletters', path: '/newsletters' },
          { name: issue.title, path: `/newsletters/${issue.slug}` },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <NewsletterIssuePage issue={issue} />
    </>
  );
}
