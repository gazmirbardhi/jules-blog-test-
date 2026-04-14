import Link from 'next/link';
import { getAllPosts, getAllCategories } from '@/lib/mdx';
import type { Metadata } from 'next';
import { SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = {
  title: `Categories | ${SITE_NAME}`,
  description: 'Browse articles by category to find exactly what you need.',
};

export default async function CategoriesPage() {
  const posts = await getAllPosts();
  const categories = await getAllCategories();

  const categoryMap = categories.map(category => ({
    name: category,
    posts: posts.filter(post => post.category === category).slice(0, 3), // Show up to 3 posts per category preview
    totalCount: posts.filter(post => post.category === category).length
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
          Browse by Category
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Find exactly what you need, whether it&apos;s gear reviews, mixing techniques, or career advice.
        </p>
      </div>

      <div className="space-y-16 md:space-y-24">
        {categoryMap.map((category) => (
          <div key={category.name} className="relative">
            <div className="flex items-center justify-between mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{category.name}</h2>
                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 py-1 px-3 rounded-full text-sm font-bold">
                  {category.totalCount} posts
                </span>
              </div>
              <Link
                href={`/blog?category=${encodeURIComponent(category.name)}`}
                className="hidden sm:flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors"
              >
                View all <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {category.posts.map(post => (
                <Link href={`/blog/${post.slug}`} key={post.slug} className="group flex flex-col bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl hover:bg-white dark:hover:bg-gray-800 hover:shadow-lg transition-all border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4 flex-grow">
                    {post.description}
                  </p>
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Read article →</span>
                </Link>
              ))}
            </div>

            <div className="mt-6 sm:hidden">
              <Link
                href={`/blog?category=${encodeURIComponent(category.name)}`}
                className="flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors"
              >
                View all {category.name} posts <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
