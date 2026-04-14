import dynamic from "next/dynamic";
import { getSinglePost, extractHeadings, getAllPosts, getRelatedPosts } from "@/lib/mdx";
import PostHero from "@/components/blog/PostHero";
import AuthorBox from "@/components/blog/AuthorBox";
import RelatedPosts from "@/components/blog/RelatedPosts";
import ReadingProgress from "@/components/blog/ReadingProgress";
import ShareButtons from "@/components/blog/ShareButtons";
import Comments from "@/components/blog/Comments";
import MDXContentWrapper from "@/components/blog/MDXContentWrapper";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { generateBlogPostMetadata, generateArticleSchema, generateBreadcrumbSchema } from "@/lib/seo";

const TableOfContents = dynamic(() => import("@/components/blog/TableOfContents"));

export const revalidate = 86400; // 24 hours

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getSinglePost(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return generateBlogPostMetadata(post);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getSinglePost(slug);

  if (!post) {
    notFound();
  }

  const headings = extractHeadings(post.content);
  const relatedPosts = await getRelatedPosts(post.slug);

  const breadcrumbItems = [
    { name: "Home", item: "" },
    { name: "Blog", item: "/blog" },
    { name: post.category, item: `/categories?category=${encodeURIComponent(post.category)}` },
    { name: post.title, item: `/blog/${post.slug}` },
  ];

  return (
    <>
      <ReadingProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateArticleSchema(post)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb */}
        <nav className="flex text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li><Link href="/" className="hover:text-blue-600 transition-colors">Home</Link></li>
            <li><span className="mx-1">/</span></li>
            <li><Link href="/blog" className="hover:text-blue-600 transition-colors">Blog</Link></li>
            <li><span className="mx-1">/</span></li>
            <li className="text-gray-900 dark:text-gray-300 font-medium truncate max-w-[200px] sm:max-w-xs">{post.title}</li>
          </ol>
        </nav>

        <PostHero
          title={post.title}
          category={post.category}
          author={post.author}
          date={post.date}
          lastUpdated={post.lastUpdated}
          readingTime={post.readingTime}
          image={post.image}
        />

        <div className="grid grid-cols-12 gap-8 lg:gap-12 mt-12">
          {/* Left Sidebar - TOC */}
          <div className="col-span-12 lg:col-span-3">
            <TableOfContents headings={headings} />
          </div>

          {/* Main Content Area */}
          <div className="col-span-12 lg:col-span-9 xl:col-span-8">
            <Suspense fallback={<div className="animate-pulse space-y-4"><div className="h-4 bg-gray-200 rounded w-3/4"></div><div className="h-4 bg-gray-200 rounded w-1/2"></div></div>}>
              <MDXContentWrapper slug={post.slug} content={post.content} />
            </Suspense>

            <div className="mt-12 flex flex-wrap gap-2">
              <span className="text-sm font-bold text-gray-900 dark:text-white mr-2">Tags:</span>
              {post.tags.map(tag => (
                <span key={tag} className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-xs font-medium">
                  #{tag}
                </span>
              ))}
            </div>

            <ShareButtons title={post.title} slug={post.slug} />

            <div className="mt-8 mb-16">
              <Link href="/blog" className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                Back to all articles
              </Link>
            </div>

            <AuthorBox authorName={post.author} />
            <RelatedPosts posts={relatedPosts} />
            <Comments />
          </div>
        </div>
      </div>
    </>
  );
}
