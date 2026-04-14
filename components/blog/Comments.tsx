'use client';

import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';

// Replace these with actual values from giscus.app when ready
const IS_CONFIGURED = false;

export default function Comments() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!IS_CONFIGURED || !mounted || !containerRef.current) return;

    // Check if script is already injected
    if (containerRef.current.querySelector('.giscus-frame')) return;

    const giscusTheme = resolvedTheme === 'dark' ? 'transparent_dark' : 'light';

    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-repo', '[ENTER_REPO_HERE]');
    script.setAttribute('data-repo-id', '[ENTER_REPO_ID_HERE]');
    script.setAttribute('data-category', 'General');
    script.setAttribute('data-category-id', '[ENTER_CATEGORY_ID_HERE]');
    script.setAttribute('data-mapping', 'pathname');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'top');
    script.setAttribute('data-theme', giscusTheme);
    script.setAttribute('data-lang', 'en');
    script.setAttribute('data-loading', 'lazy');

    containerRef.current.appendChild(script);
  }, [mounted, resolvedTheme]);

  // Handle dynamic theme changes for the iframe
  useEffect(() => {
    if (!IS_CONFIGURED || !mounted) return;

    const iframe = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
    if (!iframe) return;

    const giscusTheme = resolvedTheme === 'dark' ? 'transparent_dark' : 'light';
    iframe.contentWindow?.postMessage(
      { giscus: { setConfig: { theme: giscusTheme } } },
      'https://giscus.app'
    );
  }, [resolvedTheme, mounted]);

  if (!IS_CONFIGURED) {
    return (
      <div className="mt-16 py-12 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-2xl text-center">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Comments</h3>
        <p className="text-gray-500 mb-4">Comments are currently disabled.</p>
        <a
          href="https://giscus.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-blue-600 hover:underline"
        >
          Powered by Giscus
        </a>
      </div>
    );
  }

  return (
    <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
        Join the Discussion
      </h3>
      <div ref={containerRef} className="min-h-[300px]" />
    </div>
  );
}
