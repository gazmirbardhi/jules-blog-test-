'use client';

import { useEffect, useState } from 'react';

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;

      const currentProgress = scrollTop / (scrollHeight - clientHeight);
      setProgress(currentProgress);
    };

    window.addEventListener('scroll', updateProgress, { passive: true });

    // Initial call
    updateProgress();

    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-gray-200 dark:bg-gray-800"
      role="progressbar"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full bg-gradient-to-r from-blue-500 via-pink-500 to-red-500 origin-left"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}
