import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
        Master the Art of DJing
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl">
        Your ultimate resource for DJing techniques, gear reviews, and expert advice. Whether you are a beginner or a pro, we&apos;ve got you covered.
      </p>
      <div className="flex gap-4">
        <Link
          href="/posts"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Read the Blog
        </Link>
        <Link
          href="/about"
          className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
}
