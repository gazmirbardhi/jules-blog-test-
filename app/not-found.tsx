import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="relative mb-8">
        <h1 className="text-8xl md:text-9xl font-black bg-clip-text text-transparent bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 z-10 relative tracking-tighter">
          404
        </h1>
        <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full z-0"></div>
      </div>

      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
        Track Not Found
      </h2>

      <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-lg">
        Oops! Looks like this track isn&apos;t in our crate. The page you&apos;re looking for might have been moved or deleted.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/"
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors shadow-lg"
        >
          Back to Homepage
        </Link>
        <Link
          href="/blog"
          className="px-8 py-4 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 text-gray-900 dark:text-white font-bold rounded-xl transition-colors"
        >
          Browse Blog
        </Link>
      </div>
    </div>
  );
}
