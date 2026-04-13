import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-xl font-bold text-gray-900">DJ Guider</span>
            <p className="text-gray-500 mt-2 text-sm">Your ultimate guide to mastering the art of DJing.</p>
          </div>
          <div className="flex space-x-6">
            <Link href="/posts" className="text-gray-500 hover:text-gray-900">Blog</Link>
            <Link href="/about" className="text-gray-500 hover:text-gray-900">About</Link>
            <Link href="/contact" className="text-gray-500 hover:text-gray-900">Contact</Link>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 flex justify-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} DJ Guider. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
