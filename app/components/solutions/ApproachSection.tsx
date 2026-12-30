"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Compass,
  ChartNoAxesColumnIncreasing,
  Layers,
  Users,
  UserCheck,
  ClipboardCheck,
  Sprout,
  Handshake,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Rocket,
  type LucideIcon,
  Route,
  Brain,
} from "lucide-react";

import Container from "../Container";
import Heading from "../Heading";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

interface FeatureItem {
  title: string;
  desc: string;
  /** Kept for backward compatibility – not used by this design. */
  image?: string;
  /** Override the auto-picked icon. */
  icon?: LucideIcon;
}

interface ApproachSectionProps {
  isLight?: boolean;
  bgClassName?: string;
  /** Optional small label above the heading, e.g. "02 / Founder Challenges". Hidden when empty. */
  eyebrow?: string;
  headingText?: string;
  subheadingText?: string;
  features?: FeatureItem[];
  /** Image shown on the left. */
  featuredImage?: string;
  featuredImageAlt?: string;
  motionVariantsStagger?: Variants;
  motionVariantsFadeUp?: Variants;
}

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

/** Crisp vector icon picked from the card title. */
const pickIcon = (title: string): LucideIcon => {
  const t = title.toLowerCase();
  if (t.includes("consistent") || t.includes("direction")) return Route;
  if (t.includes("senior") || t.includes("engineer")) return UserCheck;
  if (t.includes("relationship") || t.includes("client")) return Handshake;
  if (t.includes("ownership")) return ShieldCheck;
  if (t.includes("flexible")) return SlidersHorizontal;
  if (t.includes("transparent") || t.includes("delivery")) return ClipboardCheck;
  if (t.includes("thinking") || t.includes("term")) return Brain;
  if (t.includes("mvp") || t.includes("start")) return Rocket;
  if (t.includes("scal") || t.includes("growth")) return ChartNoAxesColumnIncreasing;
  if (t.includes("rebuild") || t.includes("architecture")) return Layers;
  if (t.includes("guidance") || t.includes("team")) return Users;
  if (t.includes("grow")) return Sprout;
  if (t.includes("compass")) return Compass;
  return Sparkles;
};

/* ------------------------------------------------------------------ */
/* Defaults                                                            */
/* ------------------------------------------------------------------ */

const defaultStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const defaultFadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const defaultFeaturesList: FeatureItem[] = [
  {
    title: "Senior Engineering Involvement",
    desc: "Experienced engineers involved in important technical decisions and delivery.",
  },
  {
    title: "Clear Technical Direction",
    desc: "Technology choices based on business requirements, not unnecessary complexity.",
  },
  {
    title: "Transparent Delivery",
    desc: "Clear priorities, regular updates, and visibility throughout the work.",
  },
  {
    title: "Long-Term Thinking",
    desc: "Solutions designed with maintainability and future business needs in mind.",
  },
];

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export const ApproachSection: React.FC<ApproachSectionProps> = ({
  isLight = false,
  bgClassName,
  eyebrow,
  headingText = "Working With <span class='highlight'>Devwings</span>",
  subheadingText = "We bring experienced engineering leadership and practical technical direction to every engagement.",
  features = defaultFeaturesList,
  featuredImage = "/images/why-dewings.webp",
  featuredImageAlt = "Team working together",
  motionVariantsStagger = defaultStagger,
  motionVariantsFadeUp = defaultFadeUp,
}) => {
  const reduce = useReducedMotion();
  const wrapperBg = bgClassName || (isLight ? "bg-surface" : "bg-background-light");

  return (
    <section className={`section-gap ${wrapperBg} overflow-hidden`}>
      <Container>
        {/* HEADER */}
        <motion.div
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={motionVariantsStagger}
        >
          <motion.div variants={motionVariantsFadeUp}>
            <Heading heading={headingText} centerHeading upText={eyebrow} subheading={subheadingText} />
          </motion.div>
        </motion.div>

        {/* CONTENT */}
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          {/* LEFT: image only */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="dw-slant group relative min-h-[300px] overflow-hidden rounded-[28px] bg-primary/10 sm:min-h-[420px] lg:min-h-[520px]"
          >
            <img
              src={featuredImage}
              alt={featuredImageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </motion.div>

          {/* RIGHT: all features */}
          <motion.ul
            variants={motionVariantsStagger}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col justify-center divide-y divide-black/10"
          >
            {features.map((feature) => {
              const Icon = feature.icon ?? pickIcon(feature.title);
              return (
                <motion.li
                  key={feature.title}
                  variants={motionVariantsFadeUp}
                  className="group grid items-center gap-4 py-6 first:pt-2 last:pb-2 grid-cols-[48px_1fr] sm:gap-5"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <Icon
                        aria-hidden="true"
                        size={22}
                        strokeWidth={1.8}
                        className="text-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="card-title">
                      {feature.title}
                    </h3>
                    <p className="card-description mt-1.5">{feature.desc}</p>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
};

export default ApproachSection;
