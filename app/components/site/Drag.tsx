"use client";

import { useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** A row of pictures to swipe, drag or step through with two buttons. */
export default function Drag({ label, children }: { label: string; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null);
  const from = useRef<{ x: number; left: number } | null>(null);
  const step = (d: number) => {
    const el = row.current!;
    el.scrollBy({ left: d * el.clientWidth * 0.7, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <div className="drg">
      <ul
        ref={row} tabIndex={0} aria-label={label}
        onPointerDown={(e) => { if (e.pointerType === "mouse" && !e.button) { from.current = { x: e.clientX, left: row.current!.scrollLeft }; e.currentTarget.setPointerCapture(e.pointerId); } }}
        onPointerMove={(e) => { if (from.current) row.current!.scrollLeft = from.current.left - (e.clientX - from.current.x); }}
        onPointerUp={() => (from.current = null)} onPointerCancel={() => (from.current = null)}
      >
        {children}
      </ul>
      <div className="drb">
        <button type="button" onClick={() => step(-1)} aria-label="Earlier designs"><ArrowLeft aria-hidden="true" /></button>
        <button type="button" onClick={() => step(1)} aria-label="More designs"><ArrowRight aria-hidden="true" /></button>
      </div>
    </div>
  );
}
