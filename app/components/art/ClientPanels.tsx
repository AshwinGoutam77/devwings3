"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ActionButton } from "../ui/Button";

export interface Panel { category: string; heading: string; description: string; ctaText?: string; ctaLink?: string; image: { src: string; alt: string } }

const two = (n: number) => String(n).padStart(2, "0");

/**
 * Client projects as folded panels. One is open; a click, a drag, the arrows or the arrow keys open another.
 * "--w" is how far a panel is open, from 0 to 1. It changes on every frame of a drag, so it is written straight to the page.
 */
export default function ClientPanels({ items }: { items: Panel[] }) {
  const n = items.length;
  const [open, setOpen] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const go = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const el = box.current!;
    const panels = [...el.children] as HTMLElement[];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0, pos = 0, frame = 0, last = 0, dragged = false;
    let down: { x: number; pos: number; id: number } | null = null;

    const paint = () => panels.forEach((p, i) => p.style.setProperty("--w", Math.max(0, 1 - Math.abs(i - pos)).toFixed(4)));
    const step = (now: number) => {
      const dt = Math.min(48, now - last || 16);
      last = now;
      if (dragged) { frame = 0; return; }
      pos += (target - pos) * (1 - Math.pow(0.0022, dt / 500));
      if (Math.abs(target - pos) < 0.0015) pos = target;
      paint();
      frame = pos === target ? 0 : requestAnimationFrame(step);
    };
    go.current = (i) => {
      target = Math.max(0, Math.min(n - 1, i));
      setOpen(target);
      if (still) { pos = target; paint(); }
      else if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    };

    const onDown = (e: PointerEvent) => {
      if (window.innerWidth < 768 || e.button) return;
      down = { x: e.clientX, pos, id: e.pointerId };
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const d = e.clientX - down.x;
      if (!dragged) {
        if (Math.abs(d) < 7) return;
        dragged = true;
        el.setPointerCapture(down.id);
        el.classList.add("is-drag");
      }
      pos = Math.max(-0.12, Math.min(n - 0.88, down.pos - d / (el.clientWidth * 0.3)));
      paint();
    };
    const onUp = (e: PointerEvent) => {
      if (!down) return;
      const d = e.clientX - down.x, was = dragged;
      down = null;
      dragged = false;
      el.classList.remove("is-drag");
      if (!was) return;
      // A drag that ends on a link must not open it
      const block = (ev: Event) => { ev.preventDefault(); ev.stopPropagation(); };
      el.addEventListener("click", block, { capture: true, once: true });
      setTimeout(() => el.removeEventListener("click", block, true), 60);
      let to = Math.round(pos);
      if (to === target && Math.abs(d) > 45) to = target + (d < 0 ? 1 : -1);
      go.current(to);
    };
    const noDrag = (e: Event) => e.preventDefault();

    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("dragstart", noDrag);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("dragstart", noDrag);
    };
  }, [n]);

  return (
    <div
      className="dw-fold dw-rise" role="region" aria-roledescription="carousel" aria-label="Case studies" tabIndex={0}
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        go.current(open + (e.key === "ArrowRight" ? 1 : -1));
      }}
    >
      <div ref={box} className="dw-fw">
        {items.map((x, i) => (
          <article key={x.heading} className={`dw-fs ${i === open ? "is-open" : ""}`} style={{ "--w": i ? 0 : 1 } as CSSProperties} onClick={() => { if (i !== open) go.current(i); }}>
            <div className="dw-fi">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.image.src} alt={x.image.alt} loading="lazy" draggable={false} />
            </div>
            <div className="dw-fc" inert={i !== open}>
              <span className="dw-tag"><i />{x.category}</span>
              <h3 className="font-display">{x.heading}</h3>
              <p>{x.description}</p>
              {x.ctaLink && (
                <ActionButton slug={x.ctaLink} draggable={false} {...(x.ctaLink.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {x.ctaText || "View Case Study"}
                </ActionButton>
              )}
            </div>
            <div className="dw-nm font-display" aria-hidden="true"><span>{x.heading}</span></div>
          </article>
        ))}
      </div>
      <div className="dw-fb">
        <button type="button" className="dw-ar" aria-label="Previous project" onClick={() => go.current((open - 1 + n) % n)}><ArrowLeft size={20} strokeWidth={2} aria-hidden="true" /></button>
        {items.map((x, i) => (
          <button key={x.heading} type="button" className="dw-dt" aria-label={`Show case study ${i + 1}: ${x.category}`} aria-current={i === open} onClick={() => go.current(i)}><span /></button>
        ))}
        <span className="dw-ct" aria-live="polite">{two(open + 1)} / {two(n)}</span>
        <button type="button" className="dw-ar" aria-label="Next project" onClick={() => go.current((open + 1) % n)}><ArrowRight size={20} strokeWidth={2} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
