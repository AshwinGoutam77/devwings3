"use client";

import { useEffect, useRef } from "react";
import s from "./home5.module.css";

/** Outside and inside of one drawing with a line between them (`flip` puts the inside on the right). Scrolling moves the line until the visitor
    takes over with the mouse, a finger or the arrow keys. */
export default function Split({ name, flip = false, outside, inside }: { name: string; flip?: boolean; outside: React.ReactNode; inside: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const own = useRef(false);

  useEffect(() => {
    const el = root.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const b = el.getBoundingClientRect();
      if (own.current || b.bottom < 0 || b.top > innerHeight) return;
      const through = (innerHeight - b.top) / (innerHeight + b.height);
      const seen = Math.max(6, Math.min(88, through * 110 - 8));
      const v = Math.round((flip ? 100 - seen : seen) * 10) / 10;
      el.style.setProperty("--v", `${v}%`);
      input.current!.value = String(v);
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    ask();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, [flip]);

  return (
    <div ref={root} className={s.split} data-flip={flip || undefined}>
      {outside}
      <div className={s.under}>{inside}</div>
      <span className={s.line} aria-hidden="true" />
      <input
        ref={input}
        type="range"
        min={0}
        max={100}
        defaultValue={50}
        aria-label={`Look inside: ${name}`}
        onInput={(e) => { own.current = true; root.current!.style.setProperty("--v", `${e.currentTarget.value}%`); }}
      />
    </div>
  );
}
