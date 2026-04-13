export const metadata = {
  title: 'About | DJ Guider',
  description: 'Learn more about DJ Guider and our mission to help you master DJing.',
};

export default function About() {
  return (
    <article className="prose lg:prose-xl max-w-none">
      <h1 className="text-4xl font-bold mb-8">About DJ Guider</h1>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
        <p className="text-gray-700 leading-relaxed">
          At DJ Guider, our mission is simple: to democratize the art of DJing. We believe that everyone should have access to high-quality, actionable advice on how to mix, perform, and build a career in music.
        </p>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-semibold mb-4">The Author</h2>
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <p className="text-gray-700 leading-relaxed mb-4">
              Hi, I&apos;m the founder of DJ Guider. With over a decade of experience behind the decks, I&apos;ve played everywhere from underground clubs to major festivals. I started this blog to share the knowledge I wish I had when I was first starting out.
            </p>
            <p className="text-gray-700 leading-relaxed">
              My goal is to provide honest gear reviews, clear tutorials, and industry insights that you can actually trust.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
