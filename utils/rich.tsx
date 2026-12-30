import Link from "next/link";
import type { ReactNode } from "react";

/** Turns [text](/page) inside a sentence into a link. */
export function rich(text: string, dark = false): ReactNode {
  const parts = text.split(/\[([^\]]+)\]\((\/[^)]*)\)/);
  if (parts.length === 1) return text;
  return parts.map((part, i) => {
    if (i % 3 === 0) return part;
    if (i % 3 === 2) return null;
    return (
      <Link
        key={i}
        href={parts[i + 1]}
        className={`relative z-10 font-semibold underline underline-offset-4 transition-colors ${dark ? "text-lime-bg decoration-lime-bg/40 hover:decoration-lime-bg" : "text-primary decoration-primary/35 hover:decoration-primary"}`}
      >
        {part}
      </Link>
    );
  });
}
