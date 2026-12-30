"use client";

import { useRef } from "react";
import { ActionButton } from "../components/ui/Button";
import { HERO, HERO_PICTURES } from "./content";
import { MOVES, SWING, gsap, useGSAP } from "./motion";
import s from "./home9.module.css";

type Picture = { src: string; alt: string };

const Window = ({ pictures }: { pictures: Picture[] }) => (
  <i className={s.window}>
    {pictures.map((picture, i) => (
      <img key={picture.src} src={picture.src} alt={picture.alt} width={460} height={378} loading="eager" fetchPriority={i ? "low" : "auto"} data-second={i ? "" : undefined} />
    ))}
  </i>
);

/* How wide each word is. Row by row; the windows take the room that is left. */
const REST = [[70, 84], [104, 84], [78, 96, 112]];
const OPEN = [[84, 64], [80, 108], [104, 74, 92]];
const LEAVE = [[62, 62], [64, 64], [62, 62, 66]];
const REST_PHONE = [[72, 84], [84, 88], [64, 64, 76]];
const OPEN_PHONE = [[82, 68], [100, 70], [66, 66, 66]];

/* "The headline makes room": words get narrow or wide and windows with real projects open between them. */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const rows = gsap.utils.toArray<HTMLElement>("[data-row]", root);
      const words = rows.map((row) => gsap.utils.toArray<HTMLElement>("b", row));
      const seconds = gsap.utils.toArray<HTMLElement>("[data-second]", root);
      const pose = (tl: gsap.core.Timeline, widths: number[][], at: string | number, duration: number) =>
        words.forEach((row, y) => row.forEach((word, x) => tl.to(word, { "--w": widths[y][x], duration, ease: SWING }, typeof at === "number" ? at + y * 0.09 : at)));

      const mm = gsap.matchMedia();
      mm.add({ moves: MOVES, phone: "(max-width: 767px)", mouse: "(hover: hover) and (pointer: fine) and (min-width: 1024px)" }, (context) => {
        const { moves, phone, mouse } = context.conditions as Record<string, boolean>;
        if (!moves) return;
        const rest = phone ? REST_PHONE : REST;
        gsap.set(words.flat(), { "--w": 62 });
        gsap.set(seconds, { clipPath: "inset(0% 0% 0% 100%)" });

        // entrance: narrow letters, then the words widen, then they trade places once and stop
        const intro = gsap.timeline({ paused: true });
        pose(intro, rest, 0.15, 1.1);
        pose(intro, phone ? OPEN_PHONE : OPEN, 2.1, 1.2);
        intro.to(seconds, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: SWING, stagger: 0.12 }, 2.2);
        let alive = true;
        document.fonts.ready.then(() => {
          if (alive) intro.play();
        });

        // leaving: the letters step aside and the windows take the row
        if (!phone) {
          const leave = gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom 35%", scrub: 0.5, onEnter: () => intro.progress(1), invalidateOnRefresh: true } });
          words.forEach((row, y) => row.forEach((word, x) => leave.fromTo(word, { "--w": OPEN[y][x] }, { "--w": LEAVE[y][x], ease: "none", immediateRender: false }, 0)));
        }

        // the window follows the mouse along its row
        const stops: (() => void)[] = [];
        if (mouse)
          rows.forEach((row, y) => {
            const set = words[y].map((word) => gsap.quickTo(word, "--w", { duration: 0.7, ease: "power3" }));
            const move = (event: PointerEvent) => {
              if (intro.progress() < 1 || window.scrollY > 40) return;
              const box = row.getBoundingClientRect(), at = (event.clientX - box.left) / box.width, last = set.length - 1;
              // the word nearest the mouse steps aside, the ones further away widen
              set.forEach((to, i) => to(gsap.utils.clamp(64, y ? 108 : 90, 64 + Math.abs(at - i / last) * (y ? 58 : 34)), Number(gsap.getProperty(words[y][i], "--w"))));
            };
            const back = () => {
              if (intro.progress() < 1 || window.scrollY > 40) return;
              set.forEach((to, i) => to(OPEN[y][i], Number(gsap.getProperty(words[y][i], "--w"))));
            };
            row.addEventListener("pointermove", move);
            row.addEventListener("pointerleave", back);
            stops.push(() => {
              row.removeEventListener("pointermove", move);
              row.removeEventListener("pointerleave", back);
            });
          });

        return () => {
          alive = false;
          stops.forEach((stop) => stop());
        };
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={s.hero}>
      <div className={s.wrap}>
        <p className={s.topics}>
          {HERO.topics.map((topic) => (
            <span key={topic}>{topic}</span>
          ))}
        </p>
        <h1 className={s.headline} aria-label="Engineering-Led Platforms, Architected Before They Are Built.">
          <span className={s.row} data-row="" aria-hidden="true">
            <b>Engineering-Led</b> <Window pictures={HERO_PICTURES.a} /> <b>Platforms</b>
          </span>{" "}
          <span className={s.row} data-row="" aria-hidden="true">
            <b>Architected</b> <Window pictures={HERO_PICTURES.b} /> <b>Before</b>
          </span>{" "}
          <span className={`${s.row} ${s.short}`} data-row="" aria-hidden="true">
            <b>They</b> <Window pictures={HERO_PICTURES.c} /> <b>Are</b> <Window pictures={HERO_PICTURES.d} /> <b>Built.</b>
          </span>
        </h1>
        <div className={s.heroFoot}>
          <p className={s.lead}>{HERO.sub}</p>
          <div className={s.actions}>
            <ActionButton slug="/contact">Start a Project</ActionButton>
            <ActionButton variant="secondary" slug="/case-studies">See Our Work</ActionButton>
          </div>
        </div>
      </div>
    </section>
  );
}
