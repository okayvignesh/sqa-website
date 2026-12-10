import type { MetadataRoute } from 'next';
import { SITE_URL } from '../src/lib/site';
import { listNewsletters, listPosts } from '../src/lib/posts';

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/platform', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/mcp', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/demos', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/pricing', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/scroll', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/integrations', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/customer-success', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/security', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/newsletters', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/blog', changeFrequency: 'weekly', priority: 0.6 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
];

// New issues and posts are published from the admin area, so the list is rebuilt every hour.
export const revalidate = 3600;

// Stable timestamp for content pages. Evaluated once per build rather than per
// request — a lastmod that changes on every crawl is treated as unreliable.
const LAST_MODIFIED = new Date();

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  let postEntries: MetadataRoute.Sitemap = [];
  try {
    const posts = await listPosts();
    postEntries = posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: new Date(p.publishedAt),
      changeFrequency: 'monthly',
      priority: 0.6,
    }));
  } catch {
    postEntries = [];
  }

  let issueEntries: MetadataRoute.Sitemap = [];
  try {
    const issues = await listNewsletters();
    issueEntries = issues.map((i) => ({
      url: `${SITE_URL}/newsletters/${i.slug}`,
      lastModified: new Date(i.publishedAt),
      changeFrequency: 'yearly',
      priority: 0.6,
    }));
  } catch {
    issueEntries = [];
  }

  return [...staticEntries, ...issueEntries, ...postEntries];
}
