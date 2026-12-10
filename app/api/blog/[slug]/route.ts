import { NextResponse } from 'next/server';
import { getPostBySlug } from '../../../../src/lib/posts';

export const dynamic = 'force-dynamic';

// Reading only. Editing and deleting go through /api/admin/posts/[slug], which requires an admin
// login. This route used to accept PUT and DELETE from anyone; that is removed.

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, ctx: Ctx) {
  const { slug } = await ctx.params;
  const post = await getPostBySlug(slug);
  if (!post) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ post });
}
