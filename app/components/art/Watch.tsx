"use client";

import { useEffect } from "react";
import "./design.css";

const PLAYED = ".dw-anim, .dw-rise, .dw-open, .dw-paper, .dw-caps, .dw-apx, .dw-wall";

/**
 * Plays each drawing once, when the visitor reaches it.
 * Only parts below the first screen wait. Without JavaScript, or with reduced motion, everything shows finished.
 */
export default function Watch() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll(PLAYED)].filter((el) => !el.matches(".dw-view > :not(.is-on)") && el.getBoundingClientRect().top > window.innerHeight * 0.85);
    waiting.forEach((el) => el.classList.add("wait"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        e.target.classList.remove("wait");
        io.unobserve(e.target);
      }),
      // The wide top margin counts everything already passed, so a fast scroll never leaves a drawing unfinished
      { threshold: 0.18, rootMargin: "100000px 0px -6% 0px" },
    );
    waiting.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      waiting.forEach((el) => el.classList.remove("wait"));
    };
  }, []);
  return null;
}
