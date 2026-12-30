import React from "react";

type EyebrowProps = {
  text: React.ReactNode;
  center?: boolean;
  dark?: boolean;
  className?: string;
  as?: "span" | "p" | "div";
};

const KEEP_UPPER = new Set(["AI", "SEO", "UI", "UX", "API", "MVP", "CMS", "FAQ", "FAQS"]);
const SMALL = new Set(["a", "an", "the", "and", "or", "of", "to", "in", "for", "on", "with", "at", "by"]);

/** Turns "WHAT WE DO" into "What We Do" so every tag reads the same. */
function normalise(text: React.ReactNode): React.ReactNode {
  if (typeof text !== "string") return text;
  const letters = text.replace(/[^A-Za-z]/g, "");
  if (!letters || letters !== letters.toUpperCase()) return text;
  return text
    .split(" ")
    .map((w, i) => {
      if (KEEP_UPPER.has(w.replace(/[^A-Z]/g, ""))) return w;
      const lower = w.toLowerCase();
      if (i > 0 && SMALL.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

/** The one tag style used above headings across the whole site. */
export default function Eyebrow({ text, center = false, dark = false, className = "", as: Tag = "p" }: EyebrowProps) {
  return (
    <Tag className={`eyebrow ${center ? "is-center" : ""} ${dark ? "is-dark" : ""} ${className}`.trim()}>
      {normalise(text)}
    </Tag>
  );
}
