"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import { useAnimationFrame } from "framer-motion";
import { Pause, Play } from "lucide-react";
import Container from "../Container";
import Heading from "../Heading";

interface CardItem { image: string; title: string; category: string; size: string }

const WIDE = "w-[260px] sm:w-[620px] h-[168px] sm:h-[400px]";
const TALL = "w-[126px] sm:w-[300px] h-[168px] sm:h-[400px]";

/* Concept designs, not client projects. The label on the section says so. */
const topRowCards: CardItem[] = [
  { image: "/images/desktop-1.webp", title: "AERO-7", category: "Drone product website", size: WIDE },
  { image: "/images/mobile-2.webp", title: "Delivery assistant", category: "Logistics app", size: TALL },
  { image: "/images/desktop-2.webp", title: "Vibe TRVL", category: "Travel website", size: WIDE },
  { image: "/images/mobile-1.webp", title: "Solaire", category: "App identity", size: TALL },
  { image: "/images/desktop-4.webp", title: "Flaren", category: "AI product website", size: WIDE },
];

const bottomRowCards: CardItem[] = [
  { image: "/images/desktop-5.webp", title: "Cognix", category: "AI learning platform", size: WIDE },
  { image: "/images/mobile-5.webp", title: "Fitness coach", category: "Health and fitness app", size: TALL },
  { image: "/images/desktop-3.webp", title: "Morphos", category: "Research institute website", size: WIDE },
  { image: "/images/mobile-3.webp", title: "Cubee", category: "Home energy app", size: TALL },
  { image: "/images/mobile-4.webp", title: "Wallet", category: "Finance app", size: TALL },
];

interface PortfolioCarouselprops {
  upText?: string;
  heading?: string;
  subheading?: string;
  bg?: string;
}

const CardLabel = ({ title, category }: { title: string; category: string }) => {
  if (!title) return null;
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 pb-3 pt-12 sm:px-5 sm:pb-4 sm:pt-20">
      <span className="text-xs font-semibold leading-tight text-white sm:text-base">
        {title}
      </span>
      {category && (
        <span className="mt-0.5 text-[11px] leading-tight text-white/80 sm:text-sm">
          {category}
        </span>
      )}
    </div>
  );
};

interface DraggableRowProps {
  cards: CardItem[];
  rowPrefix: string;
  direction?: "left" | "right";
  speed?: number; // px per second
  isPausedRef: React.MutableRefObject<boolean>;
}

const DraggableRow = ({
  cards,
  rowPrefix,
  direction = "left",
  speed = 45,
  isPausedRef,
}: DraggableRowProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);

  const xPos = useRef(0);
  const singleSetWidth = useRef(0);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartOffset = useRef(0);
  const initialized = useRef(false);

  const [grabbing, setGrabbing] = useState(false);

  const wrapPosition = (val: number, width: number) => {
    if (width <= 0) return val;
    let wrapped = val % width;
    if (wrapped > 0) wrapped -= width;
    return wrapped;
  };

  const measureWidth = useCallback(() => {
    if (setRef.current) {
      // Include the 20px (gap-5) trailing gap between sets
      const width = setRef.current.offsetWidth + 20;
      singleSetWidth.current = width;

      // Start right-moving rows offset by -1 set so rightward movement has immediate buffer
      if (!initialized.current && direction === "right") {
        xPos.current = -width;
        initialized.current = true;
      }
    }
  }, [direction]);

  useEffect(() => {
    measureWidth();
    window.addEventListener("resize", measureWidth);
    return () => window.removeEventListener("resize", measureWidth);
  }, [measureWidth]);

  useAnimationFrame((_, delta) => {
    if (!trackRef.current || singleSetWidth.current === 0) return;

    if (!isDragging.current && !isPausedRef.current) {
      const step = (speed * delta) / 1000;
      xPos.current += direction === "left" ? -step : step;
      xPos.current = wrapPosition(xPos.current, singleSetWidth.current);
      trackRef.current.style.transform = `translate3d(${xPos.current}px, 0, 0)`;
    }
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;

    isDragging.current = true;
    setGrabbing(true);

    dragStartX.current = e.clientX;
    dragStartOffset.current = xPos.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || !trackRef.current) return;

    const diff = e.clientX - dragStartX.current;
    xPos.current = wrapPosition(dragStartOffset.current + diff, singleSetWidth.current);
    trackRef.current.style.transform = `translate3d(${xPos.current}px, 0, 0)`;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    setGrabbing(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`edge-fade flex overflow-hidden w-full touch-pan-y select-none ${
        grabbing ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div ref={trackRef} className="flex w-max gap-5 will-change-transform">
        {[0, 1, 2].map((setIndex) => (
          <div
            key={setIndex}
            ref={setIndex === 0 ? setRef : undefined}
            className="flex shrink-0 gap-5"
            aria-hidden={setIndex > 0}
          >
            {cards.map((card, index) => (
              <div
                key={`${rowPrefix}-${setIndex}-${index}`}
                className={`relative overflow-hidden rounded-2xl sm:rounded-3xl shrink-0 bg-neutral-900 group/card cursorglow ${card.size}`}
              >
                <img
                  src={card.image}
                  alt={setIndex ? "" : `Concept design: ${card.title}, ${card.category.toLowerCase()}`}
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover/card:bg-transparent transition-colors duration-300" />
                <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold leading-4 text-ink sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-sm">Concept</span>
                <CardLabel title={card.title} category={card.category} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default function PortfolioCarousel({
  heading = "Real systems built for <br class='xl:block hidden'> scale, performance, <span class='highlight'> and growth</span> ",
  subheading = "",
  bg = "",
  upText = "",
}: PortfolioCarouselprops) {
  const hovered = useRef(false);
  const stopped = useRef(false);
  const isPaused = useRef(false);
  const [playing, setPlaying] = useState(true);
  const update = () => { isPaused.current = hovered.current || stopped.current; };
  const toggle = () => {
    stopped.current = playing;
    setPlaying(!playing);
    update();
  };

  return (
    <section className={`w-full section-gap overflow-hidden flex flex-col gap-6 ${bg}`}>
      <Container>
        <div className="max-w-5xl mx-auto">
          <Heading upText={upText} heading={heading} subheading={subheading} />
        </div>

        <div
          className="flex flex-col gap-6 select-none group"
          onPointerEnter={(e) => {
            hovered.current = e.pointerType === "mouse";
            update();
          }}
          onPointerLeave={() => {
            hovered.current = false;
            update();
          }}
        >
          <DraggableRow
            cards={topRowCards}
            rowPrefix="top"
            direction="left"
            speed={50}
            isPausedRef={isPaused}
          />
          <DraggableRow
            cards={bottomRowCards}
            rowPrefix="bottom"
            direction="right"
            speed={45}
            isPausedRef={isPaused}
          />
        </div>
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={toggle}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-primary/30 bg-white px-5 text-[15px] font-semibold text-ink outline-none transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-primary/50"
          >
            {playing ? <Pause size={18} aria-hidden="true" className="text-primary" /> : <Play size={18} aria-hidden="true" className="text-primary" />}
            {playing ? "Pause" : "Play"}<span className="sr-only"> the design showcase</span>
          </button>
        </div>
      </Container>
    </section>
  );
}