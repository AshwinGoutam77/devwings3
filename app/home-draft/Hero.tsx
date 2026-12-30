"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { calm } from "./kit";
import { useTabs } from "./useTabs";
import s from "./home.module.css";

const TIME = 7000;

/** Headline beside large photographs of the work, one for each service. They change by themselves until someone chooses, pauses or points. */
export default function Hero({ slides, children }: { slides: { title: string; href: string; text: string; image: string; alt: string; focus?: string }[]; children: ReactNode }) {
  const t = useTabs(slides.length, "horizontal");
  const [playing, setPlaying] = useState(false);
  const [hold, setHold] = useState(false);
  const root = useRef<HTMLElement>(null);
  const { on, setOn } = t;
  // the photo before the current one stays underneath while the next one slides over it
  const [shown, setShown] = useState({ on: 0, was: -1 });
  if (shown.on !== on) setShown({ on, was: shown.on });

  useEffect(() => {
    if (calm()) return;
    const io = new IntersectionObserver(([e]) => setHold(!e.isIntersecting), { threshold: 0.2 });
    io.observe(root.current!);
    const start = setTimeout(() => setPlaying(true), 0);
    return () => { io.disconnect(); clearTimeout(start); };
  }, []);
  useEffect(() => {
    if (!playing || hold) return;
    const next = setTimeout(() => setOn((k) => (k + 1) % slides.length), TIME);
    return () => clearTimeout(next);
  }, [playing, hold, on, setOn, slides.length]);

  return (
    <section ref={root} className={s.hero} style={{ "--time": `${TIME}ms` } as CSSProperties}>
      <div className={s.heroText}>{children}</div>
      <div className={s.heroMedia}>
        {slides.map((i, k) => (
          <div key={i.title} className={s.slide} {...t.panel(k)} hidden={undefined} aria-hidden={k !== on} data-on={k === on || undefined} data-was={k === shown.was || undefined}>
            <Image src={i.image} alt={i.alt} fill {...(k === 0 ? { priority: true } : { loading: "eager" as const, fetchPriority: "low" as const })} sizes="(min-width:1024px) 62vw, 100vw" style={{ objectPosition: i.focus }} />
          </div>
        ))}
      </div>
      <div className={s.heroBar} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
        <div className={s.heroTabs} {...t.list} aria-label="What we do">
          {slides.map((i, k) => <button key={i.title} {...t.tab(k)} onClick={() => { setOn(k); setPlaying(false); }} data-run={(playing && !hold && k === on) || undefined}>{i.title}</button>)}
        </div>
        <p className={s.heroNote}><span>{slides[on].text}</span><Link href={slides[on].href}>Explore {slides[on].title}</Link></p>
        <button type="button" className={s.pause} aria-label={playing ? "Pause the pictures" : "Play the pictures"} onClick={() => setPlaying(!playing)}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{playing ? <path d="M3 2h3.5v12H3zM9.500 2H13v12H9.500z" /> : <path d="M4 2l10 6-10 6z" />}</svg>
        </button>
      </div>
    </section>
  );
}
