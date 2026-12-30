"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import NavigationLink from "./ui/Link";
import { ArrowLeft, ArrowRight, Zap, Layers, ShieldCheck, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, type PanInfo, type Transition } from "framer-motion";
import Container from "./Container";
import Heading from "./Heading";
import { ActionButton } from "./ui/Button";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

interface CaseStudyStat {
  value: string;
  label: string;
  icon?: LucideIcon;
}

interface CaseStudy {
  name?: string;
  tags?: string[];
  category: string;
  heading: string;
  description: string;
  ctaText?: string;
  ctaLink?: string;
  tag?: string;
  image?: { src: string; alt?: string; title?: string; width?: number; height?: number };
  /** Optional result figures, e.g. { value: "3×", label: "Faster Operations" } */
  stats?: CaseStudyStat[];
}

interface CaseStudyCarouselProps {
  caseStudiesData: CaseStudy[];
  /** Auto-advance every N ms (pauses on hover). 0 = off. */
  autoPlay?: number;
  /** Optional heading for the carousel */
  heading?: string;
  /** Optional subheading for the carousel */
  subheading?: string;
  /** Optional center heading for the carousel */
  centerheading?: boolean;
  /** Optional background color for the carousel */
  bgcolor?: string;
  /** Link under the carousel */
  more?: { label: string; href: string };
}

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const LIME = "#b8f348";
const STAT_ICONS: LucideIcon[] = [Zap, Layers, ShieldCheck];

/** One smooth spring for every moving part. */
const SPRING: Transition = { type: "spring", stiffness: 210, damping: 30, mass: 0.9 };

type Bp = "sm" | "md" | "lg" | "xl";

/** Same breakpoints as the Tailwind widths on the slides (640 / 1024 / 1280). */
function useBreakpoint(): Bp {
  const [bp, setBp] = useState<Bp>("xl");
  useEffect(() => {
    const qs = ["(min-width: 640px)", "(min-width: 1024px)", "(min-width: 1280px)"].map((q) =>
      window.matchMedia(q),
    );
    const update = () =>
      setBp(qs[2].matches ? "xl" : qs[1].matches ? "lg" : qs[0].matches ? "md" : "sm");
    update();
    qs.forEach((q) => q.addEventListener("change", update));
    return () => qs.forEach((q) => q.removeEventListener("change", update));
  }, []);
  return bp;
}

/**
 * Coverflow settings per screen size.
 *  w   = centre slide width as a share of the frame (must match the Tailwind classes)
 *  max = cap on the centre slide width in px
 *  s   = scale of the side slides, r = their tilt in degrees
 *  fit = keep side slides fully inside the frame (false = let them peek off-screen on phones)
 */
const STACK: Record<Bp, { w: number; max: number; s: number; r: number; fit: boolean }> = {
  xl: { w: 0.56, max: 980, s: 0.8, r: 22, fit: true },
  lg: { w: 0.6, max: 980, s: 0.78, r: 20, fit: true },
  md: { w: 0.7, max: 980, s: 0.8, r: 16, fit: true },
  sm: { w: 0.82, max: 980, s: 0.86, r: 0, fit: false },
};

/** Gap kept between a side slide's outer edge and the frame edge (px). */
const EDGE = 12;

/** CSS perspective on the stage (px) – used in the fit maths, keep in sync with the class. */
const PERSPECTIVE = 1800;

const isVideo = (src?: string) => !!src?.match(/\.(mp4|webm|ogg)$/i);

/** Shortest signed distance from the active slide, so the stack wraps around. */
const offsetOf = (i: number, active: number, n: number) => {
  let d = (i - active + n) % n;
  if (d > n / 2) d -= n;
  return d;
};

/* ------------------------------------------------------------------ */
/* Slide                                                               */
/* ------------------------------------------------------------------ */

function Slide({ study, active, isLeft = false }: { study: CaseStudy; active: boolean; isLeft?: boolean }) {
  const media = study.image?.src;

  return (
    <div
      className="
        relative isolate grid h-full w-full grid-cols-1 overflow-hidden rounded-[32px]
        text-white
        shadow-[0_40px_80px_-40px_rgba(6,29,14,0.65)]
        ring-1 ring-white/10
        lg:grid-cols-12
      "
    >
      {/* Same background on every slide: deep green + soft light in the top-right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_90%_0%,rgba(120,190,90,0.38),transparent_55%),linear-gradient(160deg,#0f3a20_0%,#0b2a17_45%,#071f10_100%)]"
      />

      {/* TEXT */}
      <div className={`order-2 flex flex-col justify-center px-6 pb-7 pt-2 sm:px-10 lg:col-span-6 lg:py-10 ${isLeft ? "lg:order-2 lg:pl-4 lg:pr-12" : "lg:order-1 lg:pl-12 lg:pr-4"}`}>
        <span
          className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold sm:text-sm"
          style={{ borderColor: `${LIME}99`, color: LIME, background: `${LIME}14` }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: LIME }} />
          {study.category}
        </span>

        {study.name && <p className="mb-1.5 font-semibold text-white">{study.name}</p>}
        <h3
          className="font-display text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-white line-clamp-3 sm:text-[30px] lg:text-[clamp(26px,2.2vw,36px)] [&_.highlight]:text-[#b8f348]"
          dangerouslySetInnerHTML={{ __html: study.heading }}
        />

        <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-white line-clamp-5 sm:text-base lg:mt-4 lg:text-base lg:line-clamp-5">
          {study.description}
        </p>

        {study.tags && (
          <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
            {study.tags.map((x) => <li key={x} className="rounded-lg bg-white/10 px-2.5 py-1 text-[13px] font-medium text-white">{x}</li>)}
          </ul>
        )}
        {study.stats && study.stats.length > 0 && (
          <div className="mt-6 hidden gap-8 sm:flex">
            {study.stats.slice(0, 3).map((s, i) => {
              const Icon = s.icon ?? STAT_ICONS[i % STAT_ICONS.length];
              return (
                <div key={s.label}>
                  <Icon className="mb-2 h-7 w-7" style={{ color: LIME }} strokeWidth={1.8} aria-hidden="true" />
                  <p className="font-display text-2xl font-bold leading-none">{s.value}</p>
                  <p className="mt-1 text-xs text-white/75">{s.label}</p>
                </div>
              );
            })}
          </div>
        )} 
        {study.ctaLink && <div className="mt-6 lg:mt-8">
          <ActionButton
            slug={study.ctaLink}
            tabIndex={active ? undefined : -1}
            {...(study.ctaLink?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {study.ctaText || "View Case Study"}
          </ActionButton>
        </div>}
      </div>

      {/* MEDIA */}
      <div className={`relative order-1 flex items-center justify-center px-6 pt-6 sm:px-10 lg:col-span-6 lg:px-0 lg:py-10 ${isLeft ? "lg:order-1 lg:pl-8" : "lg:order-2 lg:pr-8"}`}>
        <div className={`relative aspect-video w-full overflow-hidden rounded-2xl bg-black/30 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)] ring-1 ring-white/10 h-full`}>
          {isVideo(media) ? (
            <video
              src={media}
              className="h-full w-full object-cover"
              autoPlay={active}
              muted
              loop
              playsInline
            />
          ) : (
            media && (
              <img
                src={media}
                width={study.image?.width || 640}
                height={study.image?.height || 360}
                alt={study.image?.alt || "Case study showcase"}
                                draggable={false}
                className="pointer-events-none h-full w-full object-cover"
                loading="lazy"
              />
            )
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Carousel                                                            */
/* ------------------------------------------------------------------ */

const CaseStudyCarousel: React.FC<CaseStudyCarouselProps> = ({ caseStudiesData, autoPlay = 0, bgcolor, more, heading, subheading, centerheading = true }) => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stageW, setStageW] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const bp = useBreakpoint();
  const reduce = useReducedMotion();
  const n = caseStudiesData.length;
  const fmt = (v: number) => String(v).padStart(2, "0");

  /* measure the frame so the side slides can be placed exactly at its edges */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setStageW(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);
  const next = useCallback(() => go(active + 1), [go, active]);
  const prev = useCallback(() => go(active - 1), [go, active]);

  /* optional autoplay */
  useEffect(() => {
    if (!autoPlay || paused || n < 2) return;
    const t = setTimeout(next, autoPlay);
    return () => clearTimeout(t);
  }, [autoPlay, paused, next, n]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -500) next();
    else if (info.offset.x > 60 || info.velocity.x > 500) prev();
  };

  /** Horizontal offset of the side slides, in px. */
  const sideOffset = () => {
    const { w, max, s, r, fit } = STACK[bp];
    const W = stageW || 1200;
    const cardW = Math.min(W * w, max);
    if (!fit) return cardW * 0.19; // phones: neighbours just peek in from the sides

    // Exact 3D projection of the side slide's outer edge.
    // The tilt brings the outer edge toward the viewer (depth z), and the
    // perspective then makes it look wider by k = P / (P - z).
    const rad = (r * Math.PI) / 180;
    const half = cardW / 2;
    const z = half * Math.sin(rad); // scale() is 2D, so depth isn't scaled
    const k = PERSPECTIVE / (PERSPECTIVE - z);
    const reach = W / 2 - EDGE; // furthest the outer edge may appear from the centre
    return Math.max(reach / k - s * half * Math.cos(rad), 0);
  };

  /** Position of each slide in the stack. */
  const layout = (d: number) => {
    const abs = Math.abs(d);
    const { s, r } = STACK[bp];
    return {
      x: d === 0 ? 0 : Math.sign(d) * sideOffset(),
      scale: abs === 0 ? 1 : s,
      rotateY: d === 0 ? 0 : d < 0 ? r : -r,
      opacity: abs <= 1 ? 1 : 0,
      zIndex: 10 - abs,
    };
  };

  if (!n) return null;
  return (
    <section className={`section-gap ${bgcolor}`}>
      <Container>
        <Heading heading={heading} subheading={subheading} centerHeading={centerheading} />
        <div
          className="w-full"
          role="region"
          aria-roledescription="carousel"
          aria-label="Case studies"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* STAGE */}
          <div className="relative overflow-x-clip sm:px-0 px-2">
            <div
              ref={stageRef}
              style={{ perspective: PERSPECTIVE }}
              className="relative h-[600px] select-none sm:h-[660px] lg:h-[500px] xl:h-[540px]"
            >
              {caseStudiesData.map((study, i) => {
                const d = offsetOf(i, active, n);
                const isActive = d === 0;

                return (
                  <motion.div
                    key={i}
                    initial={false}
                    animate={layout(d)}
                    transition={reduce ? { duration: 0 } : SPRING}
                    style={{ transformStyle: "preserve-3d" }}
                    drag={isActive && n > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={onDragEnd}
                    aria-hidden={!isActive}
                    className={`
                  absolute inset-y-0 left-0 right-0 mx-auto
                  w-[82%] will-change-transform sm:w-[70%] lg:w-[60%] xl:w-[56%] xl:max-w-[980px]
                  ${isActive ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"}
                  ${Math.abs(d) > 1 ? "pointer-events-none" : ""}
                `}
                    onClick={!isActive ? () => go(i) : undefined}
                  >
                    <Slide study={study} active={isActive} isLeft={d < 0} />

                    {/* dim the side slides */}
                    <motion.div
                      aria-hidden="true"
                      initial={false}
                      animate={{ opacity: isActive ? 0 : 1 }}
                      transition={{ duration: reduce ? 0 : 0.45, ease: "easeOut" }}
                      className="pointer-events-none absolute inset-0 rounded-[32px] "
                    />
                  </motion.div>
                );
              })}

              {/* side arrows, on the frame edges */}
              {/* {n > 1 && (
            <>
              <button type="button" onClick={prev} aria-label="Previous case study" className={`${arrowBtn} left-0 sm:-left-2`}>
                <ArrowLeft size={22} />
              </button>
              <button type="button" onClick={next} aria-label="Next case study" className={`${arrowBtn} right-0 sm:-right-2`}>
                <ArrowRight size={22} />
              </button>
            </>
          )} */}
            </div>
          </div>

          {/* DOTS + COUNTER */}
          {n > 1 && (
            <div className="mt-2 flex items-center justify-center gap-2.5">
              {caseStudiesData.map((study, i) => (
                <React.Fragment key={i}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show case study ${i + 1}: ${study.category}`}
                    aria-current={i === active}
                    className="group flex h-6 items-center"
                  >
                    <motion.span
                      initial={false}
                      animate={{ width: i === active ? 32 : 26 }}
                      transition={reduce ? { duration: 0 } : SPRING}
                      className={`block h-2.5 rounded-full cursor-pointer transition-colors duration-300 ${i === active ? "bg-primary" : "bg-black/15 group-hover:bg-black/30"
                        }`}
                    />
                  </button>
                  {i === active && (
                    <span aria-live="polite" className="mx-2 text-sm font-semibold tabular-nums text-[#0b2a17]">
                      {fmt(active + 1)} / {fmt(n)}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
        {more && <p className="mt-8 flex justify-center"><NavigationLink slug={more.href} className="font-bold!">{more.label}</NavigationLink></p>}
      </Container>
    </section>
  );
};

export default CaseStudyCarousel;