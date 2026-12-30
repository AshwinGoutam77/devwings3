"use client";
import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Link from 'next/link';

interface BlogShareBarProps {
  url?: string;
  title?: string;
}

export const BlogShareBar: React.FC<BlogShareBarProps> = ({
  url = '',
  title = '',
}) => {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    x: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div
      className="fixed z-50 pointer-events-none right-0 bottom-24 flex-col flex gap-2 items-end md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:flex-col md:items-end"
    >
      {/* LinkedIn Share */}
      <Link
        href={shareLinks.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group flex items-center justify-start gap-3 bg-[#0a66c2] hover:bg-[#0858a8] text-white p-3 rounded-l-xl shadow-lg transition-all duration-300 ease-in-out w-12 md:hover:w-44 overflow-hidden"
      >
        <div className="min-w-6 flex items-center justify-center">
          <img src="/icon/linkedin.webp" alt="LinkedIn" className='' />
        </div>
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap text-sm font-medium">
          Share on LinkedIn
        </span>
      </Link>

      {/* X (Twitter) Share */}
      <Link
        href={shareLinks.x}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group flex items-center justify-start gap-3 bg-black hover:bg-gray-800 text-white p-3 rounded-l-xl shadow-lg transition-all duration-300 ease-in-out w-12 md:hover:w-36 overflow-hidden"
      >
        <div className="min-w-6 flex items-center justify-center">
          <img src="/icon/x.webp" alt="X" className='max-w-[24px] max-h-[24px]' />
        </div>
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap text-sm font-medium">
          Share on X
        </span>
      </Link>

      {/* Copy URL */}
      <button
        type="button"
        aria-label="Copy the link to this article"
        onClick={handleCopy}
        className="pointer-events-auto group flex items-center justify-start gap-3 bg-primary hover:bg-ink text-white p-3 rounded-l-xl shadow-lg transition-all duration-300 ease-in-out w-12 md:hover:w-36 overflow-hidden cursor-pointer"
      >
        <div className="min-w-6 flex items-center justify-center">
          {copied ? (
            <Check className="w-5 h-5 shrink-0 text-white" />
          ) : (
            <Copy className="h-5 w-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
          )}
        </div>
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap text-sm font-medium">
          {copied ? 'Copied!' : 'Copy Link'}
        </span>
      </button>
    </div>
  );
};