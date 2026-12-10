import { NextResponse } from 'next/server';
import { listPosts } from '../../../src/lib/posts';

export const dynamic = 'force-dynamic';

// Reading only. Posts are written through /api/admin/posts, which requires an admin login.
// This route used to accept POST from anyone; that is removed.

export async function GET(req: Request) {
  const posts = await listPosts();
  // ?count=1 answers with the number of published posts only (the footer uses it).
  if (new URL(req.url).searchParams.get('count')) return NextResponse.json({ count: posts.length });
  return NextResponse.json({ posts });
}
