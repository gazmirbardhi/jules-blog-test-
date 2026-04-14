import type { Metadata } from 'next';
import { SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = {
  title: `Terms of Service | ${SITE_NAME}`,
  description: `Terms of Service for ${SITE_NAME}`,
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 prose-content">
      <h1 className="text-4xl font-extrabold mb-8">Terms of Service</h1>
      <p>Last updated: {new Date().toLocaleDateString()}</p>
      <p>This is a placeholder Terms of Service page.</p>
    </div>
  );
}
