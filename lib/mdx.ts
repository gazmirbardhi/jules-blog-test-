import { promises as fs } from "fs";
import path from "path";
import matter from "gray-matter";
import { cache } from "react";

const postsDirectory = path.join(process.cwd(), "content/posts");

export interface BlogPostFrontmatter {
  title: string;
  description: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  lastUpdated?: string;
  image: string;
}

export interface BlogPost extends BlogPostFrontmatter {
  slug: string;
  content: string;
  readingTime: number;
}

export interface TableOfContentsItem {
  id: string;
  text: string;
  level: number;
}

function calculateReadingTime(content: string): number {
  const wordCount = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export const getAllPosts = cache(async (): Promise<BlogPost[]> => {
  try {
    const files = await fs.readdir(postsDirectory);
    const mdxFiles = files.filter((file) => file.endsWith(".mdx"));

    const posts = await Promise.all(
      mdxFiles.map(async (file) => {
        const filePath = path.join(postsDirectory, file);
        const fileContent = await fs.readFile(filePath, "utf8");
        const { data, content } = matter(fileContent);

        return {
          slug: file.replace(/\.mdx$/, ""),
          title: data.title,
          description: data.description,
          author: data.author,
          date: data.date,
          category: data.category,
          tags: data.tags || [],
          lastUpdated: data.lastUpdated,
          image: data.image,
          content,
          readingTime: calculateReadingTime(content),
        } as BlogPost;
      })
    );

    return posts.sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));
  } catch (error) {
    console.error("Error reading posts directory", error);
    return [];
  }
});

export const getSinglePost = cache(async (slug: string): Promise<BlogPost | null> => {
  try {
    const filePath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContent = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(fileContent);

    return {
      slug,
      title: data.title,
      description: data.description,
      author: data.author,
      date: data.date,
      category: data.category,
      tags: data.tags || [],
      lastUpdated: data.lastUpdated,
      image: data.image,
      content,
      readingTime: calculateReadingTime(content),
    } as BlogPost;
  } catch (error) {
    console.error(`Error reading post with slug: ${slug}`, error);
    return null;
  }
});

export function extractHeadings(content: string): TableOfContentsItem[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const headings: TableOfContentsItem[] = [];
  let match;
  const slugCountMap: Record<string, number> = {};

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();

    const baseSlug = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    const count = (slugCountMap[baseSlug] || 0) + 1;
    slugCountMap[baseSlug] = count;
    const id = count === 1 ? baseSlug : `${baseSlug}-${count - 1}`;

    headings.push({ id, text, level });
  }
  return headings;
}

export async function getRelatedPosts(slug: string, limit: number = 3): Promise<BlogPost[]> {
  try {
    const posts = await getAllPosts();
    const currentPost = posts.find((post) => post.slug === slug);
    if (!currentPost) return [];

    return posts
      .filter((post) => post.slug !== slug)
      .map((post) => {
        let score = 0;
        if (post.category === currentPost.category) score += 2;
        score += post.tags.filter((tag) => currentPost.tags.includes(tag)).length;
        return { post, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((item) => item.post);
  } catch (error) {
    console.error(`Error getting related posts for: ${slug}`, error);
    return [];
  }
}

export async function getAllCategories(): Promise<string[]> {
  try {
    const posts = await getAllPosts();
    return [...new Set(posts.map((p) => p.category))].sort();
  } catch (error) {
    console.error("Error getting categories", error);
    return [];
  }
}

export async function getPostsByAuthor(authorName: string): Promise<BlogPost[]> {
  try {
    const posts = await getAllPosts();
    return posts.filter((p) => p.author === authorName);
  } catch (error) {
    console.error(`Error getting posts for author: ${authorName}`, error);
    return [];
  }
}
