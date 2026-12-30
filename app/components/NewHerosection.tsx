"use client";

import { useEffect, useRef } from "react";
import Header from "./Header";
import Container from "./Container";
import { ActionButton } from "./ui/Button";
import Eyebrow from "./Eyebrow";
import Breadcrumbs from "./Breadcrumbs";

interface HerosectionProps {
  label?: string;
  trail?: [name: string, href: string][];
  titleBefore: React.ReactNode | string;
  titleAfter: React.ReactNode | string;
  description?: string;
  video?: string;
  poster?: string;
  primaryButton?: { text: string; slug?: string };
  secondaryButton?: { text: string; slug?: string };
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const isVideo = (src: string) => /\.(mp4|webm|ogg|mov)$/i.test(src);

// Strings are rendered as HTML (so <span class='highlight'> works),
// anything else is rendered as a normal React node.
const Rich = ({ content }: { content: React.ReactNode | string }) =>
  typeof content === "string" ? (
    <span dangerouslySetInnerHTML={{ __html: content }} />
  ) : (
    <>{content}</>
  );

export default function NewHerosection({
  titleBefore,
  titleAfter,
  description,
  video = "/videos/hero-section-video.mp4",
  poster,
  primaryButton,
  secondaryButton,
  label,
  trail,
}: HerosectionProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = mediaRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      el.style.setProperty("--p", "1");
    }

    let ticking = false;
    let cleanup: (() => void) | undefined;

    const update = () => {
      ticking = false;
      const distance = Math.max(1, window.innerHeight * 0.6);
      const p = ease(clamp(window.scrollY / distance));
      el.style.setProperty("--p", p.toFixed(4));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    const start = () => {
      videoRef.current?.play().catch(() => {});
      if (reduceMotion) return;
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      cleanup = () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    };

    const schedule = () => {
      if ("requestIdleCallback" in window) {
        (window as any).requestIdleCallback(start, { timeout: 2000 });
      } else {
        setTimeout(start, 200);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      window.removeEventListener("load", schedule);
      cleanup?.();
    };
  }, []);

  return (
    <div className="relative bg-surface overflow-x-clip">
      <Header whiteBgHeader />
      <Breadcrumbs trail={trail} />

      <div className="pt-8 pb-8 md:pt-10 md:pb-10">
        <Container classes="relative z-10 w-full text-center">
          <div className="max-w-6xl mx-auto">
            {label && (
              <Eyebrow center text={label} />
            )}

            {/* [&_.highlight]:text-primary styles any <span class='highlight'> inside the heading */}
            <h1 className="hero-title max-w-7xl mx-auto text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.1] text-neutral-900">
              <Rich content={titleBefore} />{" "}
              <span className="highlight"><Rich content={titleAfter} /></span>
            </h1>

            {description && (
              <p className="intro max-w-3xl mx-auto">
                {description}
              </p>
            )}

            {(primaryButton || secondaryButton) && (
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-4">
                {primaryButton && (
                  <ActionButton slug={primaryButton.slug || "/contact"}>
                    {primaryButton.text}
                  </ActionButton>
                )}
                {secondaryButton && (
                  <ActionButton
                    slug={secondaryButton.slug || "#"}
                    variant="secondary"
                  >
                    {secondaryButton.text}
                  </ActionButton>
                )}
              </div>
            )}
          </div>
        </Container>
      </div>

      <div
        ref={mediaRef}
        className="w-full h-[200px] sm:h-[340px] md:h-[400px] lg:h-[480px] xl:h-[75vh] max-h-[780px] will-change-[clip-path]"
        style={
          {
            "--p": 0,
            clipPath:
              "inset(0 calc((1 - var(--p)) * 8%) round calc((1 - var(--p)) * 24px))",
          } as React.CSSProperties
        }
      >
        {isVideo(video) ? (
          <video
            ref={videoRef}
            src={video}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            className="block w-full h-full object-cover"
          />
        ) : (
          <img
            src={video}
            alt=""
            decoding="async"
            fetchPriority="high"
            className="block w-full h-full object-cover"
          />
        )}
      </div>
    </div>
  );
}