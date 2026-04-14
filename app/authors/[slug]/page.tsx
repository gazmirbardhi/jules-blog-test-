import { getAllAuthors, getAuthor } from '@/lib/authors';
import { getPostsByAuthor } from '@/lib/mdx';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import RelatedPosts from '@/components/blog/RelatedPosts';
import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export async function generateStaticParams() {
  const authors = getAllAuthors();
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthor(slug);

  if (!author) {
    return { title: 'Author Not Found' };
  }

  return {
    title: `${author.name} | ${SITE_NAME}`,
    description: author.bio,
    openGraph: {
      title: `${author.name} | ${SITE_NAME}`,
      description: author.bio,
      type: 'profile',
      url: `${SITE_URL}/authors/${author.slug}`,
    },
  };
}

export default async function AuthorProfile({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthor(slug);

  if (!author) {
    notFound();
  }

  const posts = await getPostsByAuthor(author.name);
  const paragraphs = author.longBio.split('\n\n');

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": author.name,
    "url": `${SITE_URL}/authors/${author.slug}`,
    "description": author.bio,
    "sameAs": Object.values(author.social).filter(Boolean),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Breadcrumb */}
      <nav className="flex text-sm text-gray-500 mb-12" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2">
          <li><Link href="/" className="hover:text-blue-600 transition-colors">Home</Link></li>
          <li><span className="mx-1">/</span></li>
          <li><Link href="/authors" className="hover:text-blue-600 transition-colors">Authors</Link></li>
          <li><span className="mx-1">/</span></li>
          <li className="text-gray-900 dark:text-gray-300 font-medium">{author.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Author Card & Meta */}
        <div className="lg:col-span-4">
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm p-8 text-center sticky top-24">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-pink-500 flex items-center justify-center text-white font-bold text-4xl shadow-xl mb-6">
              {author.avatar}
            </div>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{author.name}</h1>
            <p className="text-blue-600 dark:text-blue-400 font-semibold mb-6">{author.yearsExperience}+ Years Experience</p>

            <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
              {author.bio}
            </p>

            {/* Social Links */}
            <div className="flex justify-center gap-4 mb-8">
              {author.social.twitter && (
                <a href={author.social.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 hover:text-blue-500 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
              )}
              {author.social.instagram && (
                <a href={author.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 hover:text-pink-600 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
              )}
              {author.social.website && (
                <a href={author.social.website} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 hover:text-blue-600 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                </a>
              )}
            </div>

            {/* Credentials */}
            <div className="text-left border-t border-gray-100 dark:border-gray-800 pt-6 mt-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-wider text-xs">Verified Credentials</h3>
              <ul className="space-y-3">
                {author.credentials.map((cred, i) => (
                  <li key={i} className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-500 mr-2 flex-shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Bio & Posts */}
        <div className="lg:col-span-8">
          <div className="prose-content mb-16">
            <h2 className="text-3xl font-bold mb-6">About {author.name.split(' ')[0]}</h2>
            {paragraphs.map((p, i) => (
              <p key={i} className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Areas of Expertise</h2>
            <div className="flex flex-wrap gap-3">
              {author.expertise.map((tag) => (
                <span key={tag} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 border-b border-gray-200 dark:border-gray-800 pb-4">
              Posts by {author.name} ({posts.length})
            </h2>

            {posts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <RelatedPosts posts={posts} />
              </div>
            ) : (
              <p className="text-gray-500 italic">No posts published yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
