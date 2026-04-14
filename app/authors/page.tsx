import Link from 'next/link';
import { getAllAuthors } from '@/lib/authors';
import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: `Authors | ${SITE_NAME}`,
  description: 'Meet the experts and industry veterans behind DJ Guider.',
};

export default function AuthorsPage() {
  const authors = getAllAuthors();

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `Authors at ${SITE_NAME}`,
    "url": `${SITE_URL}/authors`,
    "description": "Meet the experts and industry veterans behind DJ Guider."
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
          Meet Our Authors
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Industry veterans, professional DJs, and technical experts dedicated to elevating your craft.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {authors.map((author) => (
          <div key={author.slug} className="flex flex-col bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all">
            <div className="h-24 bg-gradient-to-r from-blue-500 to-indigo-600 w-full relative">
              <div className="absolute -bottom-10 left-6 w-20 h-20 bg-white dark:bg-gray-900 rounded-full p-1 border-4 border-white dark:border-gray-900 flex items-center justify-center text-xl font-bold text-gray-900 dark:text-white shadow-md">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-100 to-pink-100 dark:from-blue-900 dark:to-pink-900 flex items-center justify-center">
                  {author.avatar}
                </div>
              </div>
            </div>

            <div className="pt-14 p-6 flex flex-col flex-grow">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{author.name}</h2>
              <p className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-4">{author.yearsExperience}+ Years Experience</p>

              <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">{author.bio}</p>

              <div className="mb-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {author.expertise.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded text-gray-600 dark:text-gray-300">
                      {tag}
                    </span>
                  ))}
                  {author.expertise.length > 3 && (
                    <span className="text-xs px-2 py-1 bg-gray-50 dark:bg-gray-800/50 rounded text-gray-500">
                      +{author.expertise.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800 mt-auto">
                <span className="text-xs text-gray-500 font-medium">
                  {author.credentials.length} Verified Credentials
                </span>
                <Link
                  href={`/authors/${author.slug}`}
                  className="inline-flex items-center justify-center px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
                >
                  View Profile →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* E-E-A-T Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Why Expertise Matters</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
          <div className="flex items-start">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Vetted Professionals</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Every author has a proven track record in the music industry.</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Hands-on Testing</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Gear reviews are based on actual usage in club environments.</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Unbiased Recommendations</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">We do not accept paid placements for favorable reviews.</p>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
            </div>
            <div className="ml-4">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">Regularly Updated</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Content is audited frequently to ensure accuracy over time.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
