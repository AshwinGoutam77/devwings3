"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { to } from "./links";
import d from "./draft.module.css";

export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Button({ href, children, kind = "main" }: { href: string; children: ReactNode; kind?: "main" | "line" }) {
  return <Link href={to(href)} className={d.btn} data-kind={kind}><span>{children}</span></Link>;
}

/** Marks its box when it is on screen: data-seen once, data-live while visible. Content is never hidden without JavaScript. */
export function Seen({ children, className = "", at = 0.25, as: Tag = "div" }: { children: ReactNode; className?: string; at?: number; as?: "div" | "ul" | "ol" | "figure" | "dl" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!calm() && el.getBoundingClientRect().top > innerHeight * 0.9) el.dataset.wait = "";
    const io = new IntersectionObserver(([e]) => {
      el.toggleAttribute("data-live", e.isIntersecting);
      if (e.isIntersecting && (e.intersectionRatio >= at || e.boundingClientRect.height * at > innerHeight * 0.3)) { delete el.dataset.wait; el.dataset.seen = ""; }
    }, { threshold: [0, 0.05, 0.1, at] });
    io.observe(el);
    return () => io.disconnect();
  }, [at]);
  return <Tag ref={ref as never} className={className}>{children}</Tag>;
}
