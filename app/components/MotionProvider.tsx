"use client";
import { MotionConfig } from "motion/react";
import { MotionConfig as FramerMotionConfig } from "framer-motion";

/** Turns off transform/scroll animations for visitors who ask for reduced motion. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <FramerMotionConfig reducedMotion="user">{children}</FramerMotionConfig>
    </MotionConfig>
  );
}
