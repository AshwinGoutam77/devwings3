"use client";

import { useEffect, useRef } from "react";
import s from "./home6.module.css";

/** On large screens, scrolling down moves the row sideways. On small screens it is a normal row to swipe. */
export default function Rail({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current!, track = box.querySelector<HTMLElement>("ul")!;
    const large = matchMedia("(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)");
    let extra = 0, frame = 0;
    const draw = () => {
      frame = 0;
      if (!extra) return;
      const done = Math.min(1, Math.max(0, -box.getBoundingClientRect().top / extra));
      track.style.transform = `translate3d(${(-done * extra).toFixed(1)}px, 0, 0)`;
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    const measure = () => {
      extra = large.matches ? Math.max(0, track.scrollWidth - innerWidth) : 0;
      box.toggleAttribute("data-pinned", extra > 0);
      box.style.height = extra ? `calc(100vh + ${extra}px)` : "";
      if (!extra) track.style.transform = "";
      ask();
    };
    // keyboard users: bring the project with the focused link into view
    const focus = (e: FocusEvent) => {
      if (!extra) return;
      (e.currentTarget as HTMLElement).firstElementChild!.scrollLeft = 0;
      const item = (e.target as HTMLElement).closest("li")!;
      const x = Math.min(extra, Math.max(0, item.offsetLeft - innerWidth * 0.2));
      scrollTo({ top: scrollY + box.getBoundingClientRect().top + x, behavior: "instant" });
    };
    measure();
    const size = new ResizeObserver(measure);
    size.observe(track);
    large.addEventListener("change", measure);
    box.addEventListener("focusin", focus);
    addEventListener("scroll", ask, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      large.removeEventListener("change", measure);
      box.removeEventListener("focusin", focus);
      removeEventListener("scroll", ask);
    };
  }, []);

  return <div ref={root} className={s.rail}><div>{children}</div></div>;
}
