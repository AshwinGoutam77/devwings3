"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Links to pass an article on */
export default function Share({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const [u, t] = [encodeURIComponent(url), encodeURIComponent(title)];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };
  const out = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <ul className="shr">
      <li><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} {...out}><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 9h3.6v11H5zM6.800 3.600a2.100 2.100 0 1 1 0 4.200 2.100 2.100 0 0 1 0-4.200zM11 9h3.400v1.500c.6-1 1.800-1.800 3.500-1.800 3.200 0 4.100 2 4.100 5V20h-3.600v-5.600c0-1.500-.4-2.600-1.800-2.600s-2 1.100-2 2.600V20H11z" /></svg>Share on LinkedIn</a></li>
      <li><a href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`} {...out}><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.700 3h3.300l-7.200 8.200L22.300 21h-6.600l-5.200-6.300L4.600 21H1.300l7.700-8.800L.9 3h6.800l4.700 5.700zm-1.200 16h1.800L6.700 4.900h-2z" /></svg>Share on X</a></li>
      <li><button type="button" onClick={copy} aria-label="Copy the link to this article">{copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}<span>{copied ? "Copied!" : "Copy Link"}</span></button></li>
    </ul>
  );
}
