import Image from 'next/image';
import { formatDate } from '@/lib/utils';
import { getAuthorByName } from '@/lib/authors';

interface PostHeroProps {
  title: string;
  category: string;
  author: string;
  date: string;
  lastUpdated?: string;
  readingTime: number;
  image: string;
}

export default function PostHero({
  title,
  category,
  author,
  date,
  lastUpdated,
  readingTime,
  image
}: PostHeroProps) {
  const authorData = getAuthorByName(author);
  const initials = authorData ? authorData.avatar : author.substring(0, 2).toUpperCase();

  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden mb-12 shadow-xl border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800">

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-pink-500/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative p-6 md:p-12 lg:p-16 flex flex-col items-center text-center">

        <div className="mb-6">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-bold tracking-wider uppercase bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md">
            {category}
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-8 tracking-tight max-w-4xl balance-text">
          {title}
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-medium text-gray-600 dark:text-gray-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm shadow-inner">
              {initials}
            </div>
            <span className="text-gray-900 dark:text-white font-semibold">{author}</span>
          </div>

          <span className="hidden md:inline">•</span>

          <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4">
            <time dateTime={date}>{formatDate(date)}</time>
            {lastUpdated && lastUpdated !== date && (
              <span className="text-xs italic opacity-80">(Updated: {formatDate(lastUpdated)})</span>
            )}
          </div>

          <span className="hidden md:inline">•</span>

          <span>{readingTime} min read</span>
        </div>
      </div>

      <div className="relative aspect-video md:aspect-[21/9] w-full">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
