import PostEditor from '../../../../../src/components/admin/PostEditor';
import { getCurrentUser } from '../../../../../src/lib/auth';

export const dynamic = 'force-dynamic';

type Props = { searchParams: Promise<{ category?: string }> };

// /admin/posts/new writes a blog post; /admin/posts/new?category=Newsletter writes a newsletter.
export default async function NewPostPage({ searchParams }: Props) {
  const [{ category }, user] = await Promise.all([searchParams, getCurrentUser()]);
  return <PostEditor mode="new" defaultAuthorName={user?.name || user?.email || ''} defaultCategory={category} />;
}
