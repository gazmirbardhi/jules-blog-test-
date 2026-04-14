import Link from 'next/link';
import { getAuthorByName } from '@/lib/authors';

interface AuthorBoxProps {
  authorName: string;
}

export default function AuthorBox({ authorName }: AuthorBoxProps) {
  const author = getAuthorByName(authorName);

  if (!author) return null;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 md:p-8 mt-12 shadow-sm">
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="flex-shrink-0">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center text-white font-bold text-2xl shadow-lg">
            {author.avatar}
          </div>
        </div>

        <div className="flex-grow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Written by {author.name}
            </h3>
            <Link
              href={`/authors/${author.slug}`}
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors mt-2 sm:mt-0"
            >
              View Profile →
            </Link>
          </div>

          <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
            {author.bio}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-gray-500 dark:text-gray-400 mb-4">
            <span className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
              {author.yearsExperience}+ Years Experience
            </span>
            {author.expertise.slice(0, 3).map(tag => (
              <span key={tag} className="bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>

          {/* E-E-A-T Signals */}
          <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-wider">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Hands-on Experience
            </div>
            <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-wider">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Industry Authority
            </div>
            <div className="flex items-center gap-1.5 text-green-600 dark:text-green-400 text-xs font-bold uppercase tracking-wider">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Tested & Verified
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
