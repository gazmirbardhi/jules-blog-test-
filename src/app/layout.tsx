import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DJ Guider | Your Ultimate DJing Resource',
  description: 'Master the art of DJing with our expert guides, gear reviews, and techniques.',
  openGraph: {
    title: 'DJ Guider | Your Ultimate DJing Resource',
    description: 'Master the art of DJing with our expert guides, gear reviews, and techniques.',
    url: 'https://djguider.com',
    siteName: 'DJ Guider',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 min-h-screen flex flex-col`}>
        <header>
          <Navbar />
        </header>
        <main className="flex-grow max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
