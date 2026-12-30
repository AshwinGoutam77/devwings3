"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Starts the movement and controls of the page it stands in, and stops them when the visitor leaves the page. */
export default function Behaviour() {
  const here = useRef<HTMLSpanElement>(null);

  useBeforePaint(() => {
    // After a click on a link the small script in Site does not run, so the state is set here
    const root = here.current!.closest(".dx")!;
    if (!root.classList.contains("still")) root.classList.add(matchMedia("(prefers-reduced-motion: reduce)").matches ? "still" : "js");
  }, []);

  useEffect(() => {
    let stop: (() => void) | undefined, left = false;
    import("./movement.js").then(({ start }) => { if (!left) stop = start(here.current!.closest(".dx")!); });
    return () => { left = true; stop?.(); };
  }, []);

  return <span ref={here} hidden />;
}
