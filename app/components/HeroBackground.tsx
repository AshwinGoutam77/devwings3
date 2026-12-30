// components/HeroBackground.tsx
import React, { useId } from "react";

interface HeroBackgroundProps {
  className?: string;
  /** "center": soft arcs top-left + bottom-right (centred heroes). "wing": glossy wing on the right (left-aligned heroes). */
  variant?: "center" | "wing";
  /** legacy prop: false = wing layout */
  isLeftWave?: boolean;
}

/** Soft pale-green banner with two large faint arcs (matches the Insights reference). */
function CenterArcs({ g }: { g: (n: string) => string }) {
  return (
    <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 1440 520" preserveAspectRatio="none">
      <defs>
        <linearGradient id={g("a1")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9ebcd" stopOpacity="0.95" />
          <stop offset="1" stopColor="#e8f2e0" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={g("a2")} x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#d4e8c6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#e8f2e0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 0 H300 C 250 120 150 230 0 330 Z" fill={`url(#${g("a1")})`} />
      <path d="M0 0 H210 C 170 90 100 170 0 230 Z" fill="#ffffff" opacity="0.35" />
      <path d="M1440 520 H930 C 1080 470 1260 380 1440 230 Z" fill={`url(#${g("a2")})`} />
      <path d="M1440 520 H1120 C 1230 480 1340 420 1440 340 Z" fill="#ffffff" opacity="0.3" />
    </svg>
  );
}

/** Glossy layered wing on the right (matches the Privacy Policy reference). */
function GlossyWing({ g }: { g: (n: string) => string }) {
  return (
    <svg
      aria-hidden
      className="absolute bottom-0 right-0 h-full w-[85%] max-w-[1000px] opacity-50 sm:opacity-75 lg:w-[58%] lg:opacity-100"
      viewBox="0 0 1000 620"
      preserveAspectRatio="xMaxYMax meet"
    >
      <defs>
        <linearGradient id={g("w1")} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#e3f1d8" stopOpacity="0.85" />
          <stop offset="1" stopColor="#c6e2b0" />
        </linearGradient>
        <linearGradient id={g("w2")} x1="0.1" y1="1" x2="0.9" y2="0">
          <stop offset="0" stopColor="#e9f5df" stopOpacity="0" />
          <stop offset="0.5" stopColor="#8cc96a" stopOpacity="0.85" />
          <stop offset="0.85" stopColor="#4f9a35" />
          <stop offset="1" stopColor="#3f8a2a" />
        </linearGradient>
        <linearGradient id={g("w3")} x1="0" y1="0.6" x2="1" y2="0.4">
          <stop offset="0" stopColor="#d7f27a" stopOpacity="0" />
          <stop offset="0.35" stopColor="#a6dd2c" />
          <stop offset="0.7" stopColor="#7fc61d" />
          <stop offset="1" stopColor="#5fae1f" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={g("w4")} x1="0" y1="1" x2="1" y2="0.3">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#cfe7bd" stopOpacity="0.8" />
          <stop offset="1" stopColor="#e6f2dc" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={g("edge")} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id={g("shade")} cx="0.62" cy="0.78" r="0.4">
          <stop offset="0" stopColor="#2f7d1f" stopOpacity="0.28" />
          <stop offset="1" stopColor="#2f7d1f" stopOpacity="0" />
        </radialGradient>
        <filter id={g("blur")} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* back sheet: large pale wing rising to the top-right */}
      <path d="M40 620 C 360 560 560 470 700 360 C 820 265 900 150 960 0 C 990 120 980 230 930 320 C 860 440 700 520 520 620 Z" fill={`url(#${g("w1")})`} />
      {/* soft shadow under the folds */}
      <ellipse cx="640" cy="500" rx="300" ry="90" fill={`url(#${g("shade")})`} filter={`url(#${g("blur")})`} />
      {/* main darker green sheet */}
      <path d="M380 620 C 560 540 700 470 800 400 C 890 335 950 250 985 40 C 1000 200 980 320 900 410 C 820 500 680 560 560 620 Z" fill={`url(#${g("w2")})`} />
      {/* lower crossing sheet */}
      <path d="M0 620 C 220 560 420 500 560 455 C 700 412 820 400 1000 380 L1000 420 C 860 430 740 450 620 490 C 470 540 300 590 200 620 Z" fill={`url(#${g("w4")})`} />
      {/* bright lime band where the sheets cross */}
      <path d="M470 520 C 590 470 700 440 790 420 C 880 400 950 360 1000 300 L1000 340 C 940 400 870 430 780 450 C 690 470 600 495 520 530 Z" fill={`url(#${g("w3")})`} />
      {/* light edges for gloss */}
      <path d="M40 620 C 360 560 560 470 700 360 C 820 265 900 150 960 0" fill="none" stroke={`url(#${g("edge")})`} strokeWidth="2" />
      <path d="M380 620 C 560 540 700 470 800 400 C 890 335 950 250 985 40" fill="none" stroke={`url(#${g("edge")})`} strokeWidth="1.6" />
      <path d="M470 520 C 590 470 700 440 790 420 C 880 400 950 360 1000 300" fill="none" stroke="#f4ffd6" strokeOpacity="0.8" strokeWidth="1.4" />
    </svg>
  );
}

/** Shared light hero background. */
export const HeroBackground: React.FC<HeroBackgroundProps> = ({ className = "", variant, isLeftWave = true }) => {
  const id = useId().replace(/:/g, "");
  const g = (n: string) => `${id}-${n}`;
  const v = variant ?? (isLeftWave ? "center" : "wing");
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${
        v === "center" ? "bg-[#f1f7ed]" : "bg-gradient-to-b from-[#fbfcf9] to-[#f5f8f1]"
      } ${className}`}
    >
      {v === "center" ? <CenterArcs g={g} /> : <GlossyWing g={g} />}
    </div>
  );
};

export default HeroBackground;
