"use client";

import { useEffect, useRef } from "react";
import s from "./home7.module.css";

/**
 * Shows the 3D laptop behind the transparent parts of the page. Every `data-shot` element is one stop of
 * the camera, so the visitor moves around the laptop by scrolling. Nothing is drawn while the page is still
 * or while the scene is covered.
 */
export default function World() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const main = canvas?.closest<HTMLElement>("[data-page]");
    if (!canvas || !main) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    // the space around each card is measured, because on phones the card itself sticks to the screen
    const stops = [...main.querySelectorAll<HTMLElement>("[data-shot]")].map((el) => el.parentElement!);
    const opening = main.querySelector<HTMLElement>("[data-shot]");
    const windows = [...main.querySelectorAll<HTMLElement>("[data-world]")];
    const aim = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };
    let world: Awaited<ReturnType<typeof load>> | undefined;
    let moment = -1;
    let intro = calm ? 1 : 0;
    let raf = 0;
    let last = 0;
    let gone = false;

    async function load() {
      return (await import("./scene")).createWorld(canvas!, window.innerWidth < 1024);
    }

    const wanted = () => {
      const middle = window.innerHeight / 2;
      const at = stops.map((el) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2;
      });
      let i = 0;
      while (i < at.length - 1 && at[i + 1] <= middle) i++;
      if (i === at.length - 1 || at[i] > middle) return i;
      // the camera rests while a card is being read, and moves in between
      const between = (middle - at[i]) / (at[i + 1] - at[i]);
      const t = Math.min(1, Math.max(0, (between - 0.22) / 0.56));
      return calm ? i + Math.round(t) : i + t;
    };

    const shown = () =>
      windows.some((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
      });

    const tick = (now: number) => {
      raf = 0;
      if (!world || gone) return;
      if (!shown()) {
        moment = -1;
        canvas.style.visibility = "hidden";
        return;
      }
      canvas.style.visibility = "visible";
      const dt = Math.min(50, now - last || 16);
      last = now;
      const goal = wanted();
      if (calm || moment < 0) moment = goal;
      const soft = 1 - Math.exp(-dt / 150);
      moment = Math.abs(goal - moment) < 0.0006 ? goal : moment + (goal - moment) * soft;
      intro = Math.min(1, intro + dt / 2300);
      pointer.x = Math.abs(aim.x - pointer.x) < 0.002 ? aim.x : pointer.x + (aim.x - pointer.x) * soft;
      pointer.y = Math.abs(aim.y - pointer.y) < 0.002 ? aim.y : pointer.y + (aim.y - pointer.y) * soft;
      world.draw(moment, intro, pointer, opening ? opening.getBoundingClientRect().bottom : 0);
      if (moment !== goal || intro < 1 || pointer.x !== aim.x || pointer.y !== aim.y) queue();
    };
    const queue = () => {
      if (!raf && !gone && world) raf = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!raf) last = 0;
      queue();
    };
    const onMove = (e: PointerEvent) => {
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
      onScroll();
    };
    const size = new ResizeObserver(() => {
      world?.resize(canvas.clientWidth, canvas.clientHeight);
      queue();
    });

    load()
      .then((ready) => {
        if (gone) return ready.dispose();
        world = ready;
        if (window.scrollY > 200) intro = 1;
        size.observe(canvas);
      })
      .catch(() => {
        // no 3D on this device: the page keeps working with its plain background
        canvas.style.display = "none";
      });
    window.addEventListener("scroll", onScroll, { passive: true });
    if (mouse && !calm) window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      size.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      world?.dispose();
    };
  }, []);

  return <canvas ref={ref} className={s.world} aria-hidden="true" />;
}
