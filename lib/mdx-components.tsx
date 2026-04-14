import React, { JSX } from 'react';
import { YouTubeEmbed } from '@next/third-parties/google';

interface HeadingProps {
  children?: React.ReactNode;
  id?: string;
  level?: number;
  [key: string]: unknown;
}

export function Heading({ level = 2, id, children, ...props }: HeadingProps) {
  const Tag = (`h${level}` as const) as keyof JSX.IntrinsicElements;
  return React.createElement(Tag, { id, ...props }, children);
}

export function h1(props: HeadingProps) { return <Heading level={1} {...props} />; }
export function h2(props: HeadingProps) { return <Heading level={2} {...props} />; }
export function h3(props: HeadingProps) { return <Heading level={3} {...props} />; }
export function h4(props: HeadingProps) { return <Heading level={4} {...props} />; }
export function h5(props: HeadingProps) { return <Heading level={5} {...props} />; }
export function h6(props: HeadingProps) { return <Heading level={6} {...props} />; }

export function p({ children, ...props }: React.ComponentPropsWithoutRef<'p'>) { return <p {...props}>{children}</p>; }
export function ul({ children, ...props }: React.ComponentPropsWithoutRef<'ul'>) { return <ul {...props}>{children}</ul>; }
export function ol({ children, ...props }: React.ComponentPropsWithoutRef<'ol'>) { return <ol {...props}>{children}</ol>; }
export function li({ children, ...props }: React.ComponentPropsWithoutRef<'li'>) { return <li {...props}>{children}</li>; }
export function a({ href, children, ...props }: React.ComponentPropsWithoutRef<'a'>) { return <a href={href} {...props}>{children}</a>; }
export function code({ children, ...props }: React.ComponentPropsWithoutRef<'code'>) { return <code {...props}>{children}</code>; }
export function pre({ children, ...props }: React.ComponentPropsWithoutRef<'pre'>) { return <pre {...props}>{children}</pre>; }
export function blockquote({ children, ...props }: React.ComponentPropsWithoutRef<'blockquote'>) { return <blockquote {...props}>{children}</blockquote>; }
export function strong({ children, ...props }: React.ComponentPropsWithoutRef<'strong'>) { return <strong {...props}>{children}</strong>; }
export function em({ children, ...props }: React.ComponentPropsWithoutRef<'em'>) { return <em {...props}>{children}</em>; }
export function hr(props: React.ComponentPropsWithoutRef<'hr'>) { return <hr {...props} />; }
// eslint-disable-next-line @next/next/no-img-element
export function img({ src, alt, ...props }: React.ComponentPropsWithoutRef<'img'>) { return <img src={src} alt={alt || ''} {...props} />; }

// TABLE — wrapped in scroll container for mobile
export function table({ children, ...props }: React.ComponentPropsWithoutRef<'table'>) {
  return (
    <div className="table-wrapper">
      <table {...props}>{children}</table>
    </div>
  );
}
export function thead({ children, ...props }: React.ComponentPropsWithoutRef<'thead'>) { return <thead {...props}>{children}</thead>; }
export function tbody({ children, ...props }: React.ComponentPropsWithoutRef<'tbody'>) { return <tbody {...props}>{children}</tbody>; }
export function tr({ children, ...props }: React.ComponentPropsWithoutRef<'tr'>) { return <tr {...props}>{children}</tr>; }
export function th({ children, ...props }: React.ComponentPropsWithoutRef<'th'>) { return <th {...props}>{children}</th>; }
export function td({ children, ...props }: React.ComponentPropsWithoutRef<'td'>) { return <td {...props}>{children}</td>; }

export const mdxComponents = {
  h1, h2, h3, h4, h5, h6,
  p, ul, ol, li, a, code, pre, blockquote,
  table, thead, tbody, tr, th, td,
  hr, strong, em, img,
  YouTube: YouTubeEmbed,
};
