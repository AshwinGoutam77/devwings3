"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, animate } from "framer-motion";
import {
  Activity,
  Blocks,
  Clapperboard,
  ClipboardCheck,
  Compass,
  Cpu,
  FileText,
  Hammer,
  Layers,
  LayoutGrid,
  LifeBuoy,
  LineChart,
  PenTool,
  Rocket,
  Search,
  Send,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import Container from "./Container";
import Heading from "./Heading";
import { StepDiamond, StepSquare } from "./StepNode";
import { ActionButton } from "./ui/Button";

/**
 * An icon can be:
 *  - an image path / string:   resolved automatically to a Lucide icon by step title
 *  - a rendered element:       <MessageCircleMore />
 *  - an icon component:        MessageCircleMore
 */
export type StepIcon = string | React.ReactElement | React.ElementType;

const TITLE_ICON_MAP: [RegExp, LucideIcon][] = [
  [/^review$|^brief$/i, ClipboardCheck],
  [/script/i, FileText],
  [/create/i, Clapperboard],
  [/review & deliver/i, Send],
  [/blueprint/i, Layers],
  [/understand/i, Search],
  [/assess/i, ClipboardCheck],
  [/plan|structure/i, LayoutGrid],
  [/define/i, Compass],
  [/design the right|system/i, Cpu],
  [/design for/i, PenTool],
  [/search intent/i, Target],
  [/connect discovery/i, Share2],
  [/build.*integrate|integrate/i, Workflow],
  [/build.*performance/i, Sparkles],
  [/build|deliver/i, Hammer],
  [/monitor|measure/i, Activity],
  [/optimize/i, LineChart],
  [/support/i, LifeBuoy],
  [/evolve|improve/i, TrendingUp],
  [/launch/i, Rocket],
  [/block/i, Blocks],
];

function resolveStepIcon(title: string): LucideIcon {
  return TITLE_ICON_MAP.find(([re]) => re.test(title))?.[1] ?? Layers;
}

export interface ProcessStep {
  number?: string; // falls back to "01", "02", …
  category?: string;
  title: string;
  description: string;
  accentColor?: string; // Tailored glow & icon theme per node
  icon?: StepIcon;
  /** Same as `icon` – either one works. */
  iconName?: StepIcon;
}

/* Global icon sizing & stroke applied in one place for all ProcessSection steps */
const GLOBAL_ICON_PROPS = { size: 30, strokeWidth: 1.6 } as const;

/* Renders a ready-made element, an icon component, or resolves a Lucide icon by title */
function StepIconView({
  icon,
  alt,
}: {
  icon?: StepIcon;
  alt: string;
}) {
  // Already rendered element, e.g. <Flag /> — enforce global size & strokeWidth
  if (React.isValidElement(icon)) {
    return (
      <span className="flex items-center justify-center text-primary" aria-hidden="true">
        {React.cloneElement(
          icon as React.ReactElement<{ size?: number; strokeWidth?: number }>,
          GLOBAL_ICON_PROPS
        )}
      </span>
    );
  }

  // Component reference or fallback resolved from title when icon is a string/image or omitted
  const Icon =
    icon && typeof icon !== "string"
      ? (icon as React.ElementType)
      : resolveStepIcon(alt);

  return (
    <span className="flex items-center justify-center text-primary" aria-hidden="true">
      <Icon {...GLOBAL_ICON_PROPS} />
    </span>
  );
}

export interface ProcessSectionProps {
  sectionTag?: string;
  headingText?: string;
  subheadingText?: string;
  startPillText?: string;
  endPillText?: string;
  steps?: ProcessStep[];
  bgColor?: string;
  bgClassName?: string;
  animationDuration?: number; // Duration of 1 continuous flow cycle in ms
  isLight?: boolean;
  /** Button under the steps */
  cta?: { label: string; href: string };
}

const defaultSteps: ProcessStep[] = [
  {
    number: "01",
    category: "ASSESS",
    title: "Understand The System",
    description:
      "Understand the current system, constraints, dependencies, and technical debt.",
    accentColor: "from-pink-500 to-rose-400 text-pink-500 shadow-pink-200",
    icon: Search,
  },
  {
    number: "02",
    category: "ARCHITECT",
    title: "Define The Direction",
    description:
      "Define the structure, priorities, integrations, and technical direction.",
    accentColor: "from-purple-500 to-indigo-400 text-purple-500 shadow-purple-200",
    icon: Compass,
  },
  {
    number: "03",
    category: "BUILD",
    title: "Implement With Ownership",
    description:
      "Implement through controlled iterations with senior engineering ownership.",
    accentColor: "from-indigo-500 to-blue-400 text-indigo-500 shadow-indigo-200",
    icon: Blocks,
  },
  {
    number: "04",
    category: "EVOLVE",
    title: "Improve Continuously",
    description:
      "Measure, optimize, and continue improving without destabilizing the system.",
    accentColor: "from-blue-500 to-cyan-400 text-blue-500 shadow-blue-200",
    icon: TrendingUp,
  },
];

export const ProcessSection: React.FC<ProcessSectionProps> = ({
  headingText = "From Assessment To\nA System That Can Evolve",
  subheadingText = "We start by understanding the existing system, then define the right architecture,\nimplement deliberately, and improve it as your product grows.",
  steps = defaultSteps,
  animationDuration = 7000,
  bgColor = '',
  cta,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3, once: false });
  const progressVal = useMotionValue(0);

  // Smooth continuous flow loop
  useEffect(() => {
    if (!isInView) return;

    const controls = animate(progressVal, [0, 1], {
      duration: animationDuration / 1000,
      ease: "linear",
      repeat: Infinity,
      repeatDelay: 0.8,
    });

    return () => controls.stop();
  }, [isInView, progressVal, animationDuration]);

  const hasCategory = steps.some((step) => step.category?.trim());
  const position = hasCategory ? "top-[60px]" : "top-0";

  // Columns follow the number of steps (3 steps -> 3 columns, 4 -> 4, …)
  const cols = Math.max(1, steps.length);
  // Line runs from the centre of the first column to the centre of the last
  const lineStart = 1200 / (cols * 2);
  const lineEnd = 1200 - lineStart;
  const gradientId = `processGradient-${React.useId().replace(/:/g, "")}`;
  // Fewer columns get a narrower row so the steps don't spread too far apart
  const desktopWidth = cols <= 2 ? "max-w-3xl mx-auto" : cols === 3 ? "max-w-5xl mx-auto" : "";

  return (
    <section ref={sectionRef} className={`section-gap ${bgColor}`}>
      <Container>
        <div className="max-w-6xl mx-auto lg:mb-10">
          <Heading
            centerHeading
            heading={headingText}
            subheading={subheadingText}
          />
        </div>
        <div className="flex flex-col items-center">
          {/* ========================================================= */}
          {/* DESKTOP VIEW (UNTOUCHED ORIGINAL DESIGN)                 */}
          {/* ========================================================= */}
          <div className={`hidden lg:block w-full relative ${desktopWidth}`}>
            {/* Continuous Wavy Connecting Path */}
            <div
              className={`absolute ${position} left-0 right-0 w-full pointer-events-none z-0`}
            >
              <svg
                className="w-full h-20 overflow-visible text-primary"
                viewBox="0 0 1200 80"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id={gradientId}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="currentColor" />
                    <stop offset="35%" stopColor="currentColor" />
                    <stop offset="70%" stopColor="currentColor" />
                    <stop offset="100%" stopColor="currentColor" />
                  </linearGradient>
                </defs>

                {/* Base track */}
                <path
                  d={`M ${lineStart} 40 L ${lineEnd} 40`}
                  stroke="#e2e8f0"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Animated Progress Path */}
                <motion.path
                  d={`M ${lineStart} 40 L ${lineEnd} 40 L ${lineEnd} 39 L ${lineEnd} 40`}
                  stroke={`url(#${gradientId})`}
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ pathLength: progressVal }}
                />
              </svg>
            </div>

            {/* Grid Layout: one column per step */}
            <div
              className="grid items-start gap-5 relative z-10"
              style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
            >
              {/* Step Nodes */}
              {steps.map((step, idx) => {
                                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Category & Step Number */}
                    {step.category && (
                      <div className="mb-6">
                        <span className="text-xs font-bold text-pink-500 tracking-widest block">
                          {step.number ?? String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[11px] font-extrabold text-slate-700 tracking-widest uppercase">
                          {step.category}
                        </span>
                      </div>
                    )}

                    {/* Isometric Diamond Card Node */}
                    <div className="mb-10">
                      <StepDiamond><StepIconView icon={step.icon ?? step.iconName} alt={step.title} /></StepDiamond>
                    </div>

                    {/* Title & Description */}
                    <h3 className="card-title whitespace-pre-line">
                      {step.title}
                    </h3>
                    <p className="card-description max-w-[300px]">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ========================================================= */}
          {/* MOBILE & TABLET DESIGN: VERTICAL TIMELINE (< lg)          */}
          {/* ========================================================= */}
          <div className="lg:hidden w-full mx-auto">
            <div className="flex flex-col">
              {steps.map((step, idx) => {
                const isLast = idx === steps.length - 1;
                return (
                  <div key={idx} className="relative flex items-start gap-4 sm:gap-6">
                    {/* LEFT COLUMN: ICON NODE + VERTICAL CONNECTOR TRACK */}
                    <StepSquare last={isLast}><StepIconView icon={step.icon ?? step.iconName} alt={step.title} /></StepSquare>

                    {/* RIGHT COLUMN: TEXT CONTENT */}
                    <div className={`pt-1 ${!isLast ? "pb-4" : "pb-0"}`}>
                      {/* STEP NUMBER */}
                      <span className={`text-xs font-semibold bg-primary bg-clip-text text-transparent block mb-0.5 tracking-wider`}>
                        {step.number ?? String(idx + 1).padStart(2, "0")}
                      </span>

                      {/* TITLE */}
                      <h3 className="card-title mb-0!">
                        {step.title}
                      </h3>

                      {/* DESCRIPTION */}
                      <p className="card-description">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {cta && (
            <div className="mt-10 lg:mt-14">
              <ActionButton slug={cta.href}>{cta.label}</ActionButton>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default ProcessSection;