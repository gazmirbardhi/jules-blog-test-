import { NextResponse } from 'next/server';
import { getAllPosts } from '@/lib/mdx';

export const revalidate = 86400;

export async function GET() {
  try {
    const posts = await getAllPosts();
    const searchable = posts.map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.description,
      category: p.category,
      author: p.author,
      date: p.date,
    }));
    return NextResponse.json(searchable);
  } catch {
    return NextResponse.json({ error: 'Failed to load posts' }, { status: 500 });
  }
}
