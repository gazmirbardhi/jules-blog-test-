import { Metadata } from 'next';
import { BlogPost } from './mdx';

export const SITE_NAME = "DJ Guider";
export const SITE_URL = "https://djguider.com";
export const SITE_DESCRIPTION = "Master the art of DJing with expert guides, gear reviews, and techniques.";
export const TWITTER_HANDLE = "@djguider";

export function generateSEOMetadata({
  title,
  description = SITE_DESCRIPTION,
  keywords = [],
  path = "",
  image = "/og-image.jpg",
  type = "website",
  publishedTime,
  authors,
}: {
  title: string;
  description?: string;
  keywords?: string[];
  path?: string;
  image?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  authors?: string[];
}): Metadata {
  const url = `${SITE_URL}${path}`;

  const defaultKeywords = ["DJing", "DJ guide", "music mixing", "DJ gear"];

  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    keywords: [...defaultKeywords, ...keywords],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
      },
    },
    alternates: {
      canonical: url,
    },
    authors: authors ? authors.map(name => ({ name })) : [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type,
      publishedTime,
      images: [
        {
          url: `${SITE_URL}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      creator: TWITTER_HANDLE,
      images: [`${SITE_URL}${image}`],
    },
  };
}

export function generateBlogPostMetadata(post: BlogPost): Metadata {
  return generateSEOMetadata({
    title: post.title,
    description: post.description,
    keywords: [...post.tags, post.category],
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.date,
    authors: [post.author],
  });
}

export function generateArticleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${SITE_URL}${post.image}`,
    datePublished: post.date,
    dateModified: post.lastUpdated || post.date,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    keywords: post.tags.join(", "),
    isPartOf: {
      "@type": "Blog",
    },
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [
      `https://twitter.com/${TWITTER_HANDLE.replace('@', '')}`,
    ],
  };
}

export function generateBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.name,
      item: `${SITE_URL}${breadcrumb.item}`,
    })),
  };
}
