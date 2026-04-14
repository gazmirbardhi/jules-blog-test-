import Link from 'next/link';
import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import { BlogPost } from '@/lib/mdx';

interface RelatedPostsProps {
  posts: BlogPost[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (!posts || posts.length === 0) return null;

  return (
    <div className="mt-16 pt-16 border-t border-gray-200 dark:border-gray-800">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
        Read This Next
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Link href={`/blog/${post.slug}`} key={post.slug} className="group flex flex-col h-full">
            <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-4 bg-gray-100 dark:bg-gray-800">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 dark:text-white shadow-sm">
                {post.category}
              </div>
            </div>

            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {post.title}
            </h4>

            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2 flex-grow">
              {post.description}
            </p>

            <div className="flex items-center text-xs font-medium text-gray-500 dark:text-gray-400 mt-auto">
              <span>{post.author}</span>
              <span className="mx-2">•</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="mx-2">•</span>
              <span>{post.readingTime} min</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
