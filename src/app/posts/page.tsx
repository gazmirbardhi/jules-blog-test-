import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export const metadata = {
  title: 'Blog | DJ Guider',
  description: 'Read the latest guides, tips, and reviews on DJing.',
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">All Posts</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link href={`/posts/${post.meta.slug}`} key={post.meta.slug} className="group">
            <article className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-full flex flex-col">
              <h2 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">
                {post.meta.title}
              </h2>
              <time className="text-sm text-gray-500 mb-4 block">
                {new Date(post.meta.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
              <p className="text-gray-600 flex-grow">
                {post.meta.description}
              </p>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
