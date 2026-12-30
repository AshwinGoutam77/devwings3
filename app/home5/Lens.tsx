"use client";

import { useEffect, useRef } from "react";
import s from "./home5.module.css";

/** Two layers on top of each other. The round lens shows the inside layer. It follows the mouse, can be dragged
    on touch screens, and shifts a little while the page scrolls. Nothing is drawn while the lens is still. */
export default function Lens({ outside, inside }: { outside: React.ReactNode; inside: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current!;
    const layer = box.querySelector<HTMLElement>("[data-inside]")!;
    const ring = box.querySelector<HTMLElement>("[data-ring]")!;
    const picture = box.querySelector<HTMLElement>("[data-picture]")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, R = 0, restX = 0, restY = 0, frame = 0, last = 0, held = false, drag = false, tap = false;
    let x = 0, y = 0, toX = 0, toY = 0;

    const aim = (px: number, py: number) => {
      toX = Math.max(0, Math.min(W, px));
      toY = Math.max(R - 10, Math.min(H - 20, py)); // stays below the menu
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); }
    };
    const paint = () => {
      layer.style.clipPath = `circle(${R}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
      ring.style.transform = `translate(${(x - R).toFixed(1)}px, ${(y - R).toFixed(1)}px)`;
    };
    function draw(now: number) {
      const ease = calm ? 1 : 1 - Math.exp(-(now - last) / (held ? 95 : 420));
      last = now;
      x += (toX - x) * ease;
      y += (toY - y) * ease;
      const still = Math.abs(toX - x) + Math.abs(toY - y) < 0.4;
      if (still) { x = toX; y = toY; }
      paint();
      frame = still ? 0 : requestAnimationFrame(draw);
    }
    const measure = () => {
      W = box.offsetWidth;
      H = box.offsetHeight;
      R = ring.offsetWidth / 2;
      const p = picture.getBoundingClientRect(), b = box.getBoundingClientRect();
      restX = p.left - b.left + p.width * (W < 768 ? 0.6 : 0.66);
      restY = p.top - b.top + Math.min(R * (W < 768 ? 1.14 : 0.86), p.height / 2);
    };
    const rest = () => aim(restX - (calm ? 0 : Math.min(1, scrollY / H) * W * 0.4), restY + (calm ? 0 : Math.min(1, scrollY / H) * R));
    const place = (e: PointerEvent) => {
      const b = box.getBoundingClientRect();
      held = true;
      aim(e.clientX - b.left, e.clientY - b.top);
    };
    const move = (e: PointerEvent) => { tap = false; if (drag || e.pointerType === "mouse") place(e); };
    const down = (e: PointerEvent) => { if (e.pointerType !== "mouse") { drag = tap = true; ring.setPointerCapture(e.pointerId); } };
    const up = (e: PointerEvent) => {
      drag = held = false; // stays where it was dropped until the page scrolls
      if (!tap || e.type !== "pointerup") return;
      // a tap goes through the glass to the button under it
      ring.style.pointerEvents = "none";
      document.elementFromPoint(e.clientX, e.clientY)?.closest("a")?.click();
      ring.style.pointerEvents = "";
    };
    const leave = (e: PointerEvent) => { if (e.pointerType === "mouse") { held = false; rest(); } };
    const scroll = () => { if (!held && scrollY < H) rest(); };
    const resize = new ResizeObserver(() => { measure(); if (!held) rest(); });

    measure();
    // one slow pass over the headline when the page opens
    x = calm ? restX : W * 0.12;
    y = calm ? restY : R;
    paint();
    rest();
    box.dataset.ready = "";
    resize.observe(box);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);
    ring.addEventListener("pointerdown", down);
    ring.addEventListener("pointerup", up);
    ring.addEventListener("pointercancel", up);
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
      ring.removeEventListener("pointerdown", down);
      ring.removeEventListener("pointerup", up);
      ring.removeEventListener("pointercancel", up);
      removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <div ref={root} className={s.lens}>
      {outside}
      <div className={s.inside} data-inside aria-hidden="true" inert>{inside}</div>
      <div className={s.ring} data-ring aria-hidden="true" />
    </div>
  );
}
