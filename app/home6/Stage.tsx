"use client";

import { useEffect, useRef } from "react";
import s from "./home6.module.css";

/**
 * Draws the sculpture over the coloured sections and under their text. Every `data-stop` element is one shape.
 * It moves with scrolling and with the mouse, and nothing is drawn while the page is still.
 */
export default function Stage() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const main = canvas?.closest("main");
    if (!canvas || !main) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const stops = [...main.querySelectorAll<HTMLElement>("[data-stop]")];
    const aim = { x: 0, y: 0, push: 0 };
    const hand = { x: 0, y: 0, push: 0 };
    let sculpture: ReturnType<typeof import("./sculpture").createSculpture> | undefined;
    let moment = -1, drift = 0, intro = calm ? 1 : 0, raf = 0, last = 0, rest = 0, gone = false;

    /** Exact place on the page, counted in stops. */
    const place = () => {
      const middle = innerHeight / 2;
      const at = stops.map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; });
      let i = 0;
      while (i < at.length - 1 && at[i + 1] <= middle) i++;
      return i === at.length - 1 || at[i] > middle ? i : i + (middle - at[i]) / (at[i + 1] - at[i]);
    };
    const shown = () => stops.some((el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
    // on small screens the shape leaves together with the last text of its group, so it never covers it
    const ends = stops.filter((el, i) => i === stops.length - 1 || el.nextElementSibling !== stops[i + 1]);
    const lift = () => {
      if (innerWidth >= 1024) return 0;
      const last = ends.find((el) => el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().bottom < innerHeight);
      return last ? last.getBoundingClientRect().bottom - innerHeight : 0;
    };
    const near = (from: number, to: number, soft: number) => (Math.abs(to - from) < 0.0008 ? to : from + (to - from) * soft);

    const tick = (now: number) => {
      raf = 0;
      if (!sculpture || gone) return;
      const on = shown();
      canvas.style.visibility = on ? "visible" : "hidden";
      if (!on) { moment = -1; return; }
      const up = lift();
      canvas.style.transform = up ? `translateY(${up.toFixed(1)}px)` : "";
      const dt = Math.min(50, last ? now - last : 16);
      last = now;
      const exact = place(), whole = Math.floor(exact);
      // the finished shape rests while its text is being read
      const part = Math.min(1, Math.max(0, (exact - whole - 0.2) / 0.6));
      const goal = whole + (calm ? Math.round(part) : part);
      if (calm || moment < 0) { moment = goal; drift = calm ? goal : exact; }
      const soft = 1 - Math.exp(-dt / 130);
      moment = near(moment, goal, soft);
      drift = near(drift, calm ? goal : exact, soft);
      hand.x = near(hand.x, aim.x, soft);
      hand.y = near(hand.y, aim.y, soft);
      hand.push = near(hand.push, aim.push, soft);
      intro = Math.min(1, intro + dt / 2400);
      sculpture.draw(moment, drift, intro, hand, hand.push);
      if (intro < 1 || moment !== goal || (!calm && drift !== exact) || hand.x !== aim.x || hand.y !== aim.y || hand.push !== aim.push) queue();
      else last = 0;
    };
    const queue = () => { if (!raf && !gone && sculpture) raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => {
      aim.x = (e.clientX / innerWidth) * 2 - 1;
      aim.y = (e.clientY / innerHeight) * 2 - 1;
      aim.push = 1;
      clearTimeout(rest);
      // pieces fall back into place when the mouse stops
      rest = window.setTimeout(() => { aim.push = 0; queue(); }, 260);
      queue();
    };
    const size = new ResizeObserver(() => { sculpture?.resize(canvas.clientWidth, canvas.clientHeight); queue(); });

    import("./sculpture")
      .then(({ createSculpture }) => {
        if (gone) return;
        sculpture = createSculpture(canvas);
        if (scrollY > 200) intro = 1;
        size.observe(canvas);
      })
      .catch(() => { canvas.style.display = "none"; }); // no 3D on this device: colours and text stay
    addEventListener("scroll", queue, { passive: true });
    if (mouse && !calm) addEventListener("pointermove", move, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      clearTimeout(rest);
      size.disconnect();
      removeEventListener("scroll", queue);
      removeEventListener("pointermove", move);
      sculpture?.dispose();
    };
  }, []);

  return <canvas ref={ref} className={s.stage} aria-hidden="true" />;
}
