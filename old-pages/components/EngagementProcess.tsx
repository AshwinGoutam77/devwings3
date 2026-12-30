"use client";

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, useInView, useMotionValue, animate, useTransform } from 'framer-motion';
import Container from './Container';
import Heading from './Heading';
import { useIsMobile } from '@/hooks/useIsMobile';
import { ActionButton } from './ui/Button';
import { Box, CircleGauge, FileBox, SearchCheck } from 'lucide-react';

const ANIMATION_LOOP_DURATION = 5000; // Total duration in ms for 1 full flow loop

interface StepItem {
  icon: string | React.ReactNode;
  title: string;
  description: string;
}

interface EngagementProcessProps {
  isLight?: boolean;
  bgClassName?: string;
  headingText?: string;
  subheadingText?: string;
  buttonText?: string;
  buttonSlug?: string;
  steps?: StepItem[];
  isfixheight?: boolean;
  upText?: string;
}

const icons = [
  <SearchCheck key="search" size={30} strokeWidth={1} />,
  <FileBox key="filebox" size={30} strokeWidth={1} />,
  <Box key="box" size={30} strokeWidth={1} />,
  <CircleGauge key="gauge" size={30} strokeWidth={1} />,
];

const renderIcon = (icon: StepItem['icon'], index: number) =>
  typeof icon === 'string' ? icons[index] ?? null : icon;

const defaultSteps: StepItem[] = [
  {
    icon: "/icons/searchs.webp",
    title: "Assessment",
    description: "Identify what is working, what is limiting performance, and where revenue is being lost."
  },
  {
    icon: "/icons/network.webp",
    title: "Blueprint",
    description: "Define the right system, technical direction, and execution priorities before development begins."
  },
  {
    icon: "/icons/build.webp",
    title: "Build",
    description: "Execute with full visibility into what is being built, why it matters, and the outcomes it is designed to deliver."
  },
  {
    icon: "/icons/setting.webp",
    title: "Optimize & Grow",
    description: "Refine performance using real data and scale what delivers results."
  },
];

const getDesktopGridCols = (count: number) => {
  switch (count) {
    case 1:
      return "grid-cols-1 max-w-md mx-auto";
    case 2:
      return "grid-cols-2 max-w-3xl mx-auto";
    case 3:
      return "grid-cols-3";
    case 4:
    default:
      return "grid-cols-4";
  }
};

const getSvgPathData = (count: number) => {
  if (count <= 3) {
    return "M 20 80 C 95 10 180 110 275 65 C 370 20 455 95 550 37 C 640 -12 730 110 820 55 C 885 15 935 85 965 35";
  }
  return "M 20 80 C 80 10 160 110 240 65 C 320 20 400 90 480 37 C 543 -6 646 110 720 58 C 800 10 880 95 940 70";
};

export const EngagementProcess: React.FC<EngagementProcessProps> = ({
  isLight = true,
  bgClassName,
  headingText = 'The Architecture-First <span class="highlight">Delivery Model</span>',
  subheadingText = 'Assessment before architecture. Architecture before development.<br />No execution begins until the right system is defined.',
  buttonText = "Explore Our Process",
  buttonSlug = "/process",
  steps = defaultSteps,
  isfixheight = false,
  upText,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [, setIsAnimationEnded] = useState(false);
  const totalSteps = Math.max(steps.length, 1);
  const isMobile = useIsMobile();

  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.3, once: false });

  const progressVal = useMotionValue(0);

  const pathRef = useRef<SVGPathElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const stepNodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stepRatiosRef = useRef<number[]>([]);
  // The mobile/tablet timeline is vertical, so it needs its own measurements (by Y, not X).
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const mobileNodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileRatiosRef = useRef<number[]>([]);

  if (isMobile) {
    isfixheight = true;
  }

  const svgPathData = getSvgPathData(steps.length);

  const measureStepPositions = useCallback(() => {
    // Desktop: horizontal wavy path, measure each icon's X along the overlay
    const container = overlayRef.current;
    if (container) {
      const containerRect = container.getBoundingClientRect();
      if (containerRect.width > 0) {
        stepRatiosRef.current = steps.map((_, idx) => {
          const node = stepNodeRefs.current[idx];
          if (!node || node.offsetParent === null) return (idx + 0.5) / totalSteps;
          const rect = node.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2 - containerRect.left;
          return Math.min(Math.max(centerX / containerRect.width, 0), 1);
        });
      }
    }
    // Mobile/tablet: vertical line, measure each icon's Y along the line
    const line = mobileLineRef.current;
    if (line) {
      const lineRect = line.getBoundingClientRect();
      if (lineRect.height > 0) {
        mobileRatiosRef.current = steps.map((_, idx) => {
          const node = mobileNodeRefs.current[idx];
          if (!node) return idx / Math.max(totalSteps - 1, 1);
          const rect = node.getBoundingClientRect();
          const centerY = rect.top + rect.height / 2 - lineRect.top;
          return Math.min(Math.max(centerY / lineRect.height, 0), 1);
        });
      }
    }
  }, [steps, totalSteps]);

  useEffect(() => {
    measureStepPositions();
    window.addEventListener("resize", measureStepPositions);
    return () => window.removeEventListener("resize", measureStepPositions);
  }, [measureStepPositions]);

  const getPointOnPath = (v: number) => {
    const p = pathRef.current;
    if (!p) return null;
    const len = p.getTotalLength();
    const clamped = Math.min(Math.max(v, 0), 1);
    const pt = p.getPointAtLength(clamped * len);
    const ahead = p.getPointAtLength(Math.min(clamped * len + 2, len));
    const behind = p.getPointAtLength(Math.max(clamped * len - 2, 0));
    return { pt, ahead, behind };
  };

  const rocketLeft = useTransform(progressVal, (v) => {
    const r = getPointOnPath(v);
    return r ? `${(r.pt.x / 1000) * 100}%` : "2%";
  });

  const rocketTop = useTransform(progressVal, (v) => {
    const r = getPointOnPath(v);
    return r ? `${(r.pt.y / 120) * 100}%` : "66%";
  });

  const rocketRotate = useTransform(progressVal, (v) => {
    const r = getPointOnPath(v);
    if (!r) return 0;
    const w = overlayRef.current?.offsetWidth || 1000;
    const h = overlayRef.current?.offsetHeight || 128;
    const dx = (r.ahead.x - r.behind.x) * (w / 1000);
    const dy = (r.ahead.y - r.behind.y) * (h / 120);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
    return angle + 45;
  });

  useEffect(() => {
    if (!isInView) return;

    measureStepPositions();

    const controls = animate(progressVal, [0, 1], {
      duration: ANIMATION_LOOP_DURATION / 1000,
      ease: "linear",
      repeat: Infinity,
      repeatDelay: 0.5,
      onUpdate: (latest) => {
        // Which timeline is on screen? The desktop overlay has no width when hidden.
        const desktopVisible = (overlayRef.current?.offsetWidth ?? 0) > 0;
        let position: number;
        let ratios: number[];
        if (desktopVisible) {
          const point = getPointOnPath(latest);
          position = point ? point.pt.x / 1000 : latest;
          ratios = stepRatiosRef.current;
        } else {
          position = latest; // the vertical line fills linearly from top to bottom
          ratios = mobileRatiosRef.current;
        }

        // A step only lights up once the progress has actually reached its icon.
        let reachedStep = 0;
        for (let i = 0; i < totalSteps; i++) {
          const stepPos = ratios[i] ?? (i + 0.5) / totalSteps;
          if (position >= stepPos - 0.005) {
            reachedStep = i;
          }
        }

        setActiveStep(reachedStep);
        setIsAnimationEnded(latest >= 0.98);
      }
    });

    return () => controls.stop();
  }, [isInView, progressVal, totalSteps, measureStepPositions]);

  const wrapperBg = bgClassName || (isLight ? "bg-surface" : "bg-white");
  const fillColor = isLight ? "#dadada91" : "#dadada91";
  const desktopGridClass = getDesktopGridCols(steps.length);

  return (
    <div
      ref={sectionRef}
      data-fixed-height={isfixheight ? "true" : "false"}
      className={`section-gap process-section ${wrapperBg} relative overflow-hidden z-0`}
    >
      <Container>
        <div className="flex flex-col items-center justify-center mx-auto overflow-hidden">

          {/* Header Section */}
          <div className="text-center max-w-6xl">
            <Heading
              isDarkSection={false}
              upText={upText}
              heading={headingText}
              subheading={subheadingText}
              centerHeading
            />
          </div>

          {/* Desktop Flow View (Wavy Horizontal Path + Inline Columns) */}
          <div className="w-full hidden lg:block relative">

            {/* Wavy SVG Connector Line spanning behind the circles */}
            <div className="absolute left-0 right-0 w-full z-0 pointer-events-none top-10">
              <svg
                className="w-full h-32 overflow-visible"
                viewBox="0 0 1000 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="gradientFillDesktop" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#123126" stopOpacity="0.4" />
                    <stop offset="40%" stopColor="#123126" stopOpacity="0.6" />
                    <stop offset="80%" stopColor="#123126" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#123126" stopOpacity="0.8" />
                  </linearGradient>
                </defs>

                {/* Background Track Path */}
                <path
                  d={svgPathData}
                  stroke={fillColor}
                  strokeWidth="8"
                  strokeLinecap="round"
                />

                {/* Continuous Smooth Fill Path */}
                <motion.path
                  ref={pathRef}
                  d={svgPathData}
                  stroke="url(#gradientFillDesktop)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  style={{ pathLength: progressVal }}
                />
              </svg>

              {/* Rocket travelling along the path */}
              <div ref={overlayRef} className="absolute top-0 left-0 w-full h-32">
                <motion.div
                  className="absolute w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-md border border-slate-200"
                  style={{ left: rocketLeft, top: rocketTop, x: "-50%", y: "-50%" }}
                >
                  <motion.svg
                    style={{ rotate: rocketRotate }}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                  </motion.svg>
                </motion.div>
              </div>
            </div>

            {/* Dynamic Step Content Grid (3 columns for 3 steps, 4 columns for 4 steps) */}
            <div className={`grid ${desktopGridClass} gap-4 lg:gap-8 relative z-10 sm:pt-4`}>
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                const isPast = index <= activeStep;

                return (
                  <div
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className="flex flex-col items-center text-center group cursor-pointer"
                  >
                    {/* Step Number */}
                    <span
                      className={`text-4xl lg:text-5xl font-semibold tabular-nums tracking-tight mb-3 inline-block transition-colors duration-300 ${
                        isActive ? "text-primary" : "text-primary/40"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Circular Icon Node */}
                    <motion.div
                      ref={(el) => {
                        stepNodeRefs.current[index] = el;
                      }}
                      animate={{
                        boxShadow: isActive
                          ? "0px 10px 25px rgba(54, 127, 35, 0.15)"
                          : "0px 2px 6px rgba(0,0,0,0.05)"
                      }}
                      transition={{ duration: 0.3 }}
                      className={`w-14 h-14 relative rounded-xl border-2 flex items-center justify-center mb-6 transition-all duration-300 overflow-hidden ${
                        isActive || isPast
                          ? "border-primary shadow-lg bg-primary"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <span className={`text-xl ${isActive || isPast ? "text-white" : ""}`}>
                        {renderIcon(step.icon, index)}
                      </span>
                      <div
                        className={`absolute w-px transition-all duration-300 ${
                          isActive ? "-bottom-6 h-5" : "-bottom-8 h-7"
                        } bg-black/50`}
                      />
                    </motion.div>

                    {/* Title & Description */}
                    <h3 className="card-title mb-2">{step.title}</h3>
                    <p className="card-description px-2">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Vertical Timeline View */}
          <div className="block lg:hidden w-full relative mx-auto px-1">
            <div ref={mobileLineRef} className="absolute left-6.75 top-6 bottom-16 w-1 z-0 pointer-events-none">
              <svg
                className="w-full h-full"
                viewBox="0 0 4 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="gradientFillMobile"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#123126" />
                    <stop offset="40%" stopColor="#123126" />
                    <stop offset="80%" stopColor="#123126" />
                    <stop offset="100%" stopColor="#123126" />
                  </linearGradient>
                </defs>

                <line
                  x1="2"
                  y1="0"
                  x2="2"
                  y2="100"
                  stroke="#e2e8f0"
                  strokeWidth="4"
                  strokeLinecap="round"
                />

                <motion.line
                  x1="2"
                  y1="0"
                  x2="2"
                  y2="100"
                  stroke="url(#gradientFillMobile)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  style={{ pathLength: progressVal }}
                />
              </svg>
            </div>

            <div className="flex flex-col gap-10 relative z-10">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                const isPast = index <= activeStep;

                return (
                  <div
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className="flex items-start gap-5 cursor-pointer"
                  >
                    <div
                      ref={(el) => {
                        mobileNodeRefs.current[index] = el;
                      }}
                      className="relative shrink-0 flex items-center justify-center"
                    >
                      <motion.div
                        animate={{
                          scale: isActive ? 1.1 : 1,
                          boxShadow: isActive
                            ? "0px 8px 24px rgba(54, 127, 35, 0.18)"
                            : "0px 4px 12px rgba(0,0,0,0.04)"
                        }}
                        transition={{ duration: 0.3 }}
                        className={`w-12 h-12 relative rounded-xl border-2 flex items-center justify-center mb-6 transition-all duration-300 overflow-hidden ${
                          isActive || isPast
                            ? "border-primary shadow-lg bg-primary"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <span className={`text-xl ${isActive || isPast ? "text-white" : ""}`}>
                          {renderIcon(step.icon, index)}
                        </span>
                      </motion.div>
                    </div>

                    <div className="pt-1">
                      <h3 className="card-title">{step.title}</h3>
                      <p className="card-description">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Action Button */}
          <div className="flex flex-col items-center gap-3 w-full mt-8 lg:mt-6">
            <ActionButton slug={buttonSlug}>
              {buttonText}
            </ActionButton>
          </div>

        </div>
      </Container>
    </div>
  );
};

export default EngagementProcess;