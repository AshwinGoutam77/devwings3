"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import s from "./home9.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, useGSAP };

export const MOVES = "(prefers-reduced-motion: no-preference)";
/* One set of curves for the whole page: a firm stop for things that arrive, an even swing for letters that change width. */
export const ARRIVE = "expo.out";
export const SWING = "power3.inOut";

/** Smooth wheel scrolling on one clock with GSAP. Touch screens keep their own scrolling; reduced motion turns it off. */
export function SmoothScroll() {
  useEffect(() => {
    const allowed = window.matchMedia(MOVES);
    let stop = () => {};
    const start = () => {
      stop();
      stop = () => {};
      if (!allowed.matches) return;
      const lenis = new Lenis({ lerp: 0.13, allowNestedScroll: true, autoRaf: false });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      stop = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };
    start();
    allowed.addEventListener("change", start);
    // the letters need their real font before the page is measured
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => {
      allowed.removeEventListener("change", start);
      stop();
    };
  }, []);
  return null;
}

/** A section heading whose lines rise and widen once. The text is complete without JavaScript. */
export function Title({ children, className = "", as: Tag = "h2" }: { children: ReactNode; className?: string; as?: "h2" | "h3" }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.matchMedia().add(MOVES, () => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return;
        let split: SplitText | undefined;
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: "top 86%",
          once: true,
          onEnter: () => {
            split = SplitText.create(el, { type: "lines", linesClass: s.line });
            gsap.fromTo(
              split.lines,
              { "--w": 62, yPercent: 45, autoAlpha: 0 },
              { "--w": 88, yPercent: 0, autoAlpha: 1, duration: 1, ease: ARRIVE, stagger: 0.09, onComplete: () => split?.revert() },
            );
          },
        });
        return () => {
          trigger.kill();
          split?.revert();
        };
      });
    },
    { scope: ref },
  );
  return <Tag ref={ref} className={`${s.title} ${className}`}>{children}</Tag>;
}
