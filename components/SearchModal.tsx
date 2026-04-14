'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PostResult {
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  date: string;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [posts, setPosts] = useState<PostResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 10);
      const fetchPosts = async () => {
        setLoading(true);
        try {
          const res = await fetch('/api/posts');
          if (res.ok) {
            const data = await res.json();
            setPosts(data);
          }
        } catch (e) {
          console.error("Error fetching posts for search", e);
        } finally {
          setLoading(false);
        }
      };
      if (posts.length === 0) fetchPosts();
    } else {
      setQuery('');
    }
  }, [isOpen, posts.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredPosts = posts.filter(post => {
    const q = query.toLowerCase();
    return (
      post.title.toLowerCase().includes(q) ||
      post.description.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q) ||
      post.author.toLowerCase().includes(q)
    );
  }).slice(0, 6);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:pt-32">
      <div
        className="fixed inset-0 bg-gray-900/40 dark:bg-gray-900/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-white dark:bg-gray-900 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-gray-200 dark:border-gray-800">
        <div className="flex items-center px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 mr-3">
            <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="flex-grow bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-400 text-lg"
            placeholder="Search articles, authors, categories..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={onClose}
            className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded font-medium text-gray-500"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading articles...</div>
          ) : query && filteredPosts.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No results found for &quot;{query}&quot;</div>
          ) : !query ? (
            <div className="p-8 text-center text-gray-500">Start typing to search...</div>
          ) : (
            <ul className="space-y-1">
              {filteredPosts.map(post => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    onClick={onClose}
                    className="flex flex-col p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">
                      {post.category}
                    </span>
                    <span className="font-bold text-gray-900 dark:text-white mb-1">
                      {post.title}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1">
                      {post.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {query && filteredPosts.length > 0 && (
          <div className="px-6 py-3 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 text-xs text-gray-500 font-medium">
            Showing {filteredPosts.length} results
          </div>
        )}
      </div>
    </div>
  );
}
