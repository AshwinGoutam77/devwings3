"use client";

import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { SCENES, type Pen, type SceneName } from "./scenes";
import s from "./home8.module.css";

const TURN = 1.25; // seconds for one full turn of the wall
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const smooth = (n: number) => { const k = clamp(n); return k * k * k * (k * (6 * k - 15) + 10); };

type Props = {
  faces: SceneName[];
  /** one text panel for each face */
  panels: ReactNode[];
  /** stays in place while the faces between `first` and the last one turn */
  fixed?: ReactNode;
  first?: number;
  names: string[];
  id?: string;
};

/** A screen-high wall of square columns. Scrolling chooses a face, and the columns then turn to it by
    themselves, so the wall never stops half-way. */
export default function Wall({ faces, panels, fixed, first = 0, names, id }: Props) {
  const root = useRef<HTMLElement>(null);
  const jump = useRef<(i: number) => void>(() => {});
  const key = faces.join();

  useEffect(() => {
    const section = root.current!, list = key.split(",") as SceneName[];
    const stage = section.firstElementChild as HTMLElement, canvas = stage.querySelector("canvas")!, out = canvas.getContext("2d")!;
    const layers = [...stage.querySelectorAll<HTMLElement>("[data-panel]")];
    const arts = layers.map((el) => el.querySelector<HTMLElement>("[data-art]")!);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sheets = [0, 1].map(() => document.createElement("canvas").getContext("2d")! as Pen);
    const last = list.length - 1;
    let W = 1, H = 1, px = 1, count = 1, frame = 0, before = 0, visible = false, arrived = false, alive = true;
    let now = 0, next = 0, p = 1, t = 0, shown = -1, painted = "", dirty = true;
    let bend: number[] = [], pointer = -1, height = 0, moved = 0;

    const wanted = () => {
      const box = section.getBoundingClientRect(), way = box.height - stage.offsetHeight;
      return Math.round(clamp(-box.top / Math.max(1, way)) * last);
    };
    const show = (i: number) => {
      if (shown === i) return;
      shown = i;
      layers.forEach((el, n) => el.toggleAttribute("data-on", n === i));
      stage.toggleAttribute("data-turning", i < 0);
      if (i < 0) return;
      stage.style.background = SCENES[list[i]].back;
      stage.toggleAttribute("data-late", i >= first);
      stage.toggleAttribute("data-dark", !!SCENES[list[i]].dark);
      stage.querySelectorAll("[data-stop]").forEach((el) => el.toggleAttribute("data-now", +el.getAttribute("data-stop")! === i));
    };
    // the free space comes from the page layout, so picture and text never overlap
    const place = (art: HTMLElement) => {
      const home = stage.getBoundingClientRect(), box = art.getBoundingClientRect();
      return { x: box.left - home.left, y: box.top - home.top, w: box.width, h: box.height };
    };
    const paint = (pen: Pen, i: number, time: number) => {
      const scene = SCENES[list[i]], art = arts[i];
      pen.mouse = pointer < 0 ? undefined : { x: pointer, y: height };
      pen.calm = calm.matches;
      pen.setTransform(px, 0, 0, px, 0, 0);
      pen.fillStyle = scene.back;
      pen.fillRect(0, 0, W, H);
      pen.fillStyle = scene.dark ? "rgba(255,255,255,0.045)" : "rgba(16,36,26,0.05)";
      for (let n = 1; n < count; n++) pen.fillRect(Math.round((n * W * px) / count) / px, 0, 1 / px, H);
      const box = place(art);
      return box.w > 60 && box.h > 60 && !!scene.draw(pen, box, time);
    };
    /** One column of the wall at angle `turn` (0 = first sheet, 1 = second sheet) */
    const column = (i: number, turn: number, back: boolean) => {
      const x0 = Math.round((i * canvas.width) / count), x1 = Math.round(((i + 1) * canvas.width) / count), w = x1 - x0, tall = canvas.height;
      if (turn <= 0 || turn >= 1) { out.drawImage(sheets[turn >= 1 ? 1 : 0].canvas, x0, 0, w, tall, x0, 0, w, tall); return; }
      const angle = (turn * Math.PI) / 2, sin = Math.sin(angle), cos = Math.cos(angle), half = w / 2, corner = half * (sin - cos), step = 2;
      out.fillStyle = "#0a120d"; // the dark gap seen above and below a turning column
      out.fillRect(x0, 0, w, tall);
      for (let x = -half; x < half; x += step) {
        const mid = x + step / 2, side = mid < corner; // the new face comes in from the edge
        const z = side ? (half + mid * cos) / sin : (half - mid * sin) / cos;
        const u = side ? mid * sin + z * cos : mid * cos - z * sin, wide = side ? step / sin : step / cos;
        const grow = 1 + ((z - half) / half) * 0.12, source = sheets[side ? 1 : 0].canvas;
        const from = clamp((back ? -u : u) + half - wide / 2, 0, w - 1), size = Math.min(wide, w - from);
        out.drawImage(source, x0 + from, 0, size, tall, x0 + half + (back ? -mid : mid) - step / 2, (tall * (1 - grow)) / 2, step + 0.5, tall * grow);
      }
      const edge = back ? x0 + half - corner : x0 + half + corner, dark = (a: number, l: number, r: number) => { out.fillStyle = `rgba(6,16,11,${a})`; out.fillRect(l, 0, r - l, tall); };
      dark(0.5 * cos, back ? edge : x0, back ? x1 : edge);
      dark(0.4 * sin, back ? x0 : edge, back ? edge : x1);
      out.fillStyle = `rgba(255,255,255,${0.35 * Math.sin(2 * angle)})`;
      out.fillRect(edge - px / 2, 0, px, tall);
    };

    const tick = (time: number) => {
      frame = 0;
      if (!alive || !visible) return;
      const dt = Math.min(0.05, (time - before) / 1000 || 0.016);
      before = time;
      const target = wanted(), still = calm.matches;
      if (p >= 1 && target !== now) { next = target; p = 0; t = 0; painted = ""; show(-1); }
      let busy = false;
      if (p < 1) {
        busy = true;
        p = still ? 1 : p + (dt / TURN) * (target !== next ? 1.8 : 1);
        if (p > 0.42) { show(next); t += dt; }
        const fresh = painted !== `${now}>${next}`;
        if (fresh) { paint(sheets[0], now, SCENES[list[now]].length); painted = `${now}>${next}`; }
        if (t > 0 || fresh) paint(sheets[1], next, t);
        const back = next < now;
        for (let i = 0; i < count; i++) column(i, p >= 1 ? 1 : smooth((p - ((back ? count - 1 - i : i) / count) * 0.45) / 0.55), back);
        if (p >= 1) { now = next; painted = ""; dirty = true; }
      } else {
        show(now);
        const length = SCENES[list[now]].length, play = t < length && (arrived || still);
        t = still ? length : t + (arrived ? dt : 0);
        // columns near the mouse open a little and close again
        const near = pointer >= 0 && time - moved < 260 && now < last && !still && !SCENES[list[now]].pick;
        let open = 0;
        bend = Array.from({ length: count }, (_, i) => {
          const goal = near ? 0.17 * Math.exp(-(((((i + 0.5) / count) * W - pointer) / (W * 0.075)) ** 2)) : 0, v = (bend[i] ?? 0) + (goal - (bend[i] ?? 0)) * Math.min(1, dt * 7);
          open = Math.max(open, v);
          return v;
        });
        if (open > 0.004) {
          paint(sheets[0], now, t);
          if (painted !== `peek${now}`) { paint(sheets[1], now + 1, SCENES[list[now + 1]].length); painted = `peek${now}`; }
          bend.forEach((v, i) => column(i, v < 0.004 ? 0 : v, false));
          busy = dirty = true;
        } else {
          bend = [];
          const moving = play || dirty ? paint(out as Pen, now, t) : false;
          dirty = play || moving;
          busy = dirty || near;
        }
      }
      if (busy || dirty || wanted() !== now) frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame && visible && alive) { before = performance.now(); frame = requestAnimationFrame(tick); } };
    const resize = () => {
      if (!stage.clientWidth || !stage.clientHeight) return; // the page is not laid out yet
      W = stage.clientWidth; H = stage.clientHeight; px = Math.min(2, window.devicePixelRatio || 1);
      count = clamp(Math.round(W / 92), 6, 18);
      for (const c of [canvas, sheets[0].canvas, sheets[1].canvas]) { c.width = Math.round(W * px); c.height = Math.round(H * px); }
      painted = ""; dirty = true;
      if (p >= 1) paint(out as Pen, now, t); // at once, so resizing never shows an empty wall
      wake();
    };
    /** the hero columns lead to their service */
    const picked = (e: MouseEvent) => {
      const pick = SCENES[list[now]].pick, home = stage.getBoundingClientRect();
      return !pick || p < 1 || (e.target as HTMLElement).closest("a, button") ? undefined : pick(place(arts[now]), e.clientX - home.left, e.clientY - home.top);
    };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { const home = stage.getBoundingClientRect(); pointer = e.clientX - home.left; height = e.clientY - home.top; moved = performance.now(); if (SCENES[list[now]].pick) { dirty = true; stage.style.cursor = picked(e) === undefined ? "" : "pointer"; } else stage.style.cursor = ""; wake(); } };
    const leave = () => { pointer = -1; dirty = true; wake(); };
    const click = (e: MouseEvent) => { const i = picked(e); if (i !== undefined) goTo(i); };
    const goTo = (i: number) => {
      const top = section.getBoundingClientRect().top + scrollY, way = section.offsetHeight - stage.offsetHeight;
      window.scrollTo({ top: top + (way * i) / last, behavior: "instant" });
    };
    jump.current = goTo;
    // keyboard users: the panel with the focused link turns into view
    const focus = (e: FocusEvent) => { const i = layers.findIndex((el) => el.contains(e.target as Node)); if (i >= 0 && i !== wanted()) goTo(i); };

    const family = getComputedStyle(stage.querySelector("h1, h2, h3")!).fontFamily;
    for (const pen of [out as Pen, ...sheets]) pen.family = family;
    now = next = wanted();
    show(now);
    const size = new ResizeObserver(resize), seen = new IntersectionObserver((all) => {
      const e = all[all.length - 1];
      visible = e.isIntersecting;
      arrived = arrived || e.intersectionRatio > 0.6; // the drawing starts when the wall is in front of the reader
      wake();
    }, { threshold: [0, 0.62] });
    Promise.all([500, 600, 700].map((w) => document.fonts.load(`${w} 20px ${family}`))).catch(() => {}).then(() => { if (alive) { size.observe(stage); seen.observe(stage); } });
    addEventListener("scroll", wake, { passive: true });
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("click", click);
    stage.addEventListener("focusin", focus);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      size.disconnect(); seen.disconnect();
      removeEventListener("scroll", wake);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("click", click);
      stage.removeEventListener("focusin", focus);
    };
  }, [key, first]);

  return (
    <section ref={root} id={id} className={s.wall} style={{ height: `${faces.length * 100}vh` }}>
      <div className={s.stage}>
        <canvas className={s.canvas} aria-hidden="true" />
        {panels.map((panel, i) => (
          <Fragment key={faces[i]}>
          {i === first && fixed && <div className={s.fixed}>{fixed}</div>}
          <div data-panel data-on={i === 0 || undefined} className={`${s.panel} ${i < first ? s.opening : ""} ${SCENES[faces[i]].dark ? s.dark : ""}`}>
            <div className={s.words}>{panel}</div>
            <div className={s.art} data-art aria-hidden="true" />
          </div>
          </Fragment>
        ))}
        <div className={s.stops}>
          {names.map((name, i) => (
            <button key={name} type="button" data-stop={first + i} onClick={() => jump.current(first + i)}><span>{name}</span></button>
          ))}
        </div>
      </div>
    </section>
  );
}
