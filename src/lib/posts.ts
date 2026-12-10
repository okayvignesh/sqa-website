// Published writing shown on the site: blog posts and newsletters.
// Both are "posts" in MongoDB, written in the admin editor. A newsletter is a post whose
// category is "Newsletter"; it is listed under /newsletters and left out of /blog.
//
// Nothing here invents content. With no database, or an empty one, the blog is simply empty,
// and the newsletters page shows the issues that ship with the site (BUILT_IN_ISSUES).

import { connectMongo } from './mongodb';
import { Post } from './models/Post';
import { BUILT_IN_ISSUES } from '../redesign/newsletters/issues';

// Public-facing post shape used by client components.
export type PublicPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: { name: string; role: string; avatar?: string };
  publishedAt: string; // ISO
  readTime: string;
  featuredImage: string;
  tags: string[];
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: string;
  };
};

export const NEWSLETTER_CATEGORY = 'Newsletter';

function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI);
}

function serialize(doc: any): PublicPost {
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt ?? '',
    content: doc.content,
    category: doc.category ?? 'General',
    author: {
      name: doc.author?.name ?? 'SimplifyQA',
      role: doc.author?.role ?? '',
      avatar: doc.author?.avatar ?? '',
    },
    publishedAt:
      doc.publishedAt instanceof Date
        ? doc.publishedAt.toISOString()
        : String(doc.publishedAt ?? new Date().toISOString()),
    readTime: doc.readTime ?? '5 min read',
    featuredImage: doc.featuredImage ?? '',
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    seo: {
      metaTitle: doc.seo?.metaTitle ?? '',
      metaDescription: doc.seo?.metaDescription ?? '',
      ogImage: doc.seo?.ogImage ?? '',
    },
  };
}

/** Published blog posts, newest first. Newsletters are not included. */
export async function listPosts(): Promise<PublicPost[]> {
  if (!isMongoConfigured()) return [];
  try {
    await connectMongo();
    const docs = await Post.find({ published: true, category: { $ne: NEWSLETTER_CATEGORY } })
      .sort({ publishedAt: -1 })
      .lean();
    return docs.map(serialize);
  } catch (err) {
    console.warn('listPosts: could not read posts,', (err as Error).message);
    return [];
  }
}

/** One published post by slug, whatever its category. */
export async function getPostBySlug(slug: string): Promise<PublicPost | null> {
  if (!isMongoConfigured()) return null;
  try {
    await connectMongo();
    const doc = await Post.findOne({ slug, published: true }).lean();
    return doc ? serialize(doc) : null;
  } catch (err) {
    console.warn('getPostBySlug: could not read the post,', (err as Error).message);
    return null;
  }
}

/**
 * Newsletter issues, newest first: the ones published from the admin editor, plus the issues
 * that ship with the site. An issue saved in the editor under the same slug replaces the
 * shipped one, so editing or unpublishing it there takes effect.
 */
export async function listNewsletters(): Promise<PublicPost[]> {
  let fromDb: PublicPost[] = [];
  let taken = new Set<string>();
  if (isMongoConfigured()) {
    try {
      await connectMongo();
      const docs = await Post.find({ category: NEWSLETTER_CATEGORY }).sort({ publishedAt: -1 }).lean();
      taken = new Set(docs.map((d: any) => d.slug));
      fromDb = docs.filter((d: any) => d.published).map(serialize);
    } catch (err) {
      console.warn('listNewsletters: could not read newsletters,', (err as Error).message);
    }
  }
  const shipped = BUILT_IN_ISSUES.filter((i) => !taken.has(i.slug));
  return [...fromDb, ...shipped].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getNewsletterBySlug(slug: string): Promise<PublicPost | null> {
  if (isMongoConfigured()) {
    try {
      await connectMongo();
      const doc = await Post.findOne({ slug, category: NEWSLETTER_CATEGORY }).lean();
      if (doc) return (doc as any).published ? serialize(doc) : null;
    } catch (err) {
      console.warn('getNewsletterBySlug: could not read the issue,', (err as Error).message);
    }
  }
  return BUILT_IN_ISSUES.find((i) => i.slug === slug) ?? null;
}
