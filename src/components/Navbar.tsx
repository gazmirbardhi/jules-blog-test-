import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex items-center">
              <span className="text-xl font-bold text-gray-900">DJ Guider</span>
            </Link>
          </div>
          <div className="flex items-center space-x-8">
            <Link href="/posts" className="text-gray-600 hover:text-gray-900 font-medium">Blog</Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900 font-medium">About</Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900 font-medium">Contact</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
