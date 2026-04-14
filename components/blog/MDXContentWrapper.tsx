import React from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { mdxComponents } from '@/lib/mdx-components';

interface MDXContentWrapperProps {
  slug: string;
  content: string;
}

export default async function MDXContentWrapper({ content }: MDXContentWrapperProps) {
  return (
    <article className="prose-content">
      <MDXRemote
        source={content}
        components={mdxComponents}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              [rehypeAutolinkHeadings, {
                properties: {
                  className: ['heading-link'],
                  'aria-label': 'Link to section'
                }
              }],
            ],
          }
        }}
      />
    </article>
  );
}
