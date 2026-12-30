"use client";

import { useEffect, useRef } from "react";
import { buildRoutes } from "./routes";
import s from "./home2.module.css";

type Line = { el: SVGPathElement; length: number; reach: Float32Array; step: number; goal: number };

/**
 * The ribbon: four stripes, one for each service. It draws itself as the visitor scrolls down,
 * stays drawn afterwards, and does nothing while the page is still.
 */
export default function Ribbon() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const main = svg?.closest("main");
    if (!svg || !main) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const drawn = new Map<string, number>(); // how much of each stripe is drawn, from 0 to 1
    let lines = new Map<string, Line>();
    let raf = 0;
    let last = 0;
    let opening = 0;

    const paint = (id: string, line: Line) => {
      const done = drawn.get(id) ?? 0;
      line.el.style.visibility = done > 0 ? "visible" : "hidden";
      line.el.style.strokeDasharray = done >= 1 ? "none" : `${done * line.length} ${line.length + 99}`;
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(40, now - last || 16);
      last = now;
      let busy = false;
      lines.forEach((line, id) => {
        const at = (drawn.get(id) ?? 0) * line.length;
        if (at >= line.goal) return;
        const left = line.goal - at;
        const next = left < 0.5 ? line.goal : at + Math.min(left * (1 - Math.exp(-dt / 190)), dt * 2.6);
        drawn.set(id, next / line.length);
        paint(id, line);
        if (next < line.goal) busy = true;
      });
      if (busy) raf = requestAnimationFrame(tick);
    };

    const aim = () => {
      const atEnd = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 40;
      // the opening is always drawn completely, the rest follows the visitor
      const y = atEnd ? Infinity : Math.max(opening, window.innerHeight * 0.82 - main.getBoundingClientRect().top);
      let busy = false;
      lines.forEach((line, id) => {
        let i = 0;
        while (i < line.reach.length && line.reach[i] <= y) i++;
        line.goal = calm || i === line.reach.length ? line.length : Math.max(0, (i - 1) * line.step);
        if ((drawn.get(id) ?? 0) * line.length < line.goal) busy = true;
      });
      if (busy && !raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const build = () => {
      const height = main.offsetHeight;
      svg.setAttribute("viewBox", `0 0 ${main.clientWidth} ${height}`);
      svg.style.height = `${height}px`;
      opening = main.querySelector("section")?.offsetHeight ?? 0;
      lines = new Map();
      svg.replaceChildren(
        ...buildRoutes(main).map((stripe) => {
          const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
          el.setAttribute("d", stripe.d);
          el.setAttribute("class", s[`c${stripe.color}`]);
          el.setAttribute("stroke-width", String(stripe.width));
          if (stripe.round) el.setAttribute("stroke-linecap", "round");
          const length = el.getTotalLength();
          const count = Math.ceil(length / 20) + 1;
          const step = length / (count - 1);
          const reach = new Float32Array(count);
          let low = -Infinity;
          for (let i = 0; i < count; i++) reach[i] = low = Math.max(low, el.getPointAtLength(i * step).y);
          const line = { el, length, reach, step, goal: 0 };
          if (calm) drawn.set(stripe.id, 1);
          lines.set(stripe.id, line);
          paint(stripe.id, line);
          return el;
        }),
      );
      aim();
    };

    const size = new ResizeObserver(build);
    size.observe(main);
    document.fonts.ready.then(() => svg.isConnected && build());
    window.addEventListener("scroll", aim, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      window.removeEventListener("scroll", aim);
    };
  }, []);

  return <svg ref={ref} className={s.ribbon} aria-hidden="true" fill="none" />;
}
