import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: `About Us | ${SITE_NAME}`,
  description: `Learn about our mission to democratize the art of DJing and provide the most technical, reliable resources on the web.`,
};

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": `About ${SITE_NAME}`,
    "url": `${SITE_URL}/about`,
    "description": "Learn about our mission to democratize the art of DJing and provide the most technical, reliable resources on the web."
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white py-20 md:py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Democratizing the Art of DJing</h1>
          <p className="text-xl md:text-2xl text-blue-100 font-medium max-w-3xl mx-auto leading-relaxed">
            We build the resources we wish we had when we first stepped behind the decks. Technical, honest, and built for modern DJs.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">

        {/* Story Section */}
        <section className="prose-content mb-20">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <p>
            DJ Guider started as a simple notebook. It was a collection of transition techniques, gear settings, and crowd-reading notes compiled over years of playing in local clubs. When friends started asking for copies of the notebook, we realized there was a gap in the market.
          </p>
          <p>
            Most online DJ resources were either trying to sell a specific piece of equipment, or they were targeted entirely at the &quot;press play&quot; festival crowd. There was very little information for the working DJ—the one grinding out 4-hour sets in a dark room.
          </p>
          <p>
            Today, DJ Guider is a platform dedicated to providing the most technically accurate, BS-free information on the internet. We buy our own gear, test our own theories on live dancefloors, and share the results with you.
          </p>
        </section>

        {/* Mission Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Technical Accuracy</h3>
              <p className="text-gray-600 dark:text-gray-400">We don&apos;t deal in vague advice. We provide exact BPMs, specific EQ knob positions, and measurable data.</p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 text-pink-600 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Honest Gear Reviews</h3>
              <p className="text-gray-600 dark:text-gray-400">We do not accept paid placements. If a piece of equipment is terrible, we will tell you exactly why.</p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Genre Agnostic</h3>
              <p className="text-gray-600 dark:text-gray-400">Whether you mix 140 BPM dubstep or 90 BPM boom-bap, fundamental techniques apply across the board.</p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-xl flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Community First</h3>
              <p className="text-gray-600 dark:text-gray-400">We exist to serve the DJ community. We listen to your feedback and adjust our content strategy accordingly.</p>
            </div>
          </div>
        </section>

        {/* E-E-A-T Trust Signals */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-center">Why Trust Us?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-6">
              <div className="text-4xl font-black text-blue-600 dark:text-blue-400 mb-2">15+</div>
              <div className="text-sm font-bold uppercase tracking-wider text-gray-500">Years Experience</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-black text-blue-600 dark:text-blue-400 mb-2">100s</div>
              <div className="text-sm font-bold uppercase tracking-wider text-gray-500">Of Live Gigs</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-black text-blue-600 dark:text-blue-400 mb-2">50+</div>
              <div className="text-sm font-bold uppercase tracking-wider text-gray-500">Controllers Tested</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-black text-blue-600 dark:text-blue-400 mb-2">0</div>
              <div className="text-sm font-bold uppercase tracking-wider text-gray-500">Sponsored Reviews</div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center bg-gray-50 dark:bg-gray-900 p-12 rounded-3xl border border-gray-200 dark:border-gray-800">
          <h2 className="text-2xl font-bold mb-4">Meet the Team</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto">
            Our authors are working professionals in the music industry. Get to know the people writing your guides.
          </p>
          <Link href="/authors" className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md">
            View All Authors
          </Link>
        </div>

      </div>
    </div>
  );
}
