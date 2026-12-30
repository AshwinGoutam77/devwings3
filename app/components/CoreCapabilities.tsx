"use client";

import type { ComponentType } from "react";
import { motion, useReducedMotion } from "framer-motion";

import Container from "./Container";
import Heading from "./Heading";
import type { ScreenArtProps } from "./ScreenArt";
import {
  AudienceArt, CalendarArt, CapacityArt, ComplexProjectArt, DebtArt, DirectionArt, EfficiencyArt, ExperienceArt, FoundationArt, NoFitArt, QueueArt, RebuildArt, RoadmapArt, ScaleArt, SkillGapArt, TangleArt,
} from "./SolutionArt";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

/** Illustration shown at the top of each tile. */
export type CapabilityArt =
  // Businesses & Brands
  | "target"
  | "cursor"
  | "flow"
  | "stack"
  // Startups & Founders
  | "route"
  | "rebuild"
  | "gauge"
  | "review"
  // Scale-ups & Enterprise
  | "bottleneck"
  | "nofit"
  | "deps"
  | "debt"
  // Agencies & Studios
  | "gears"
  | "timer"
  | "gap"
  | "capacity";

/** Kept for backward compatibility – mapped to an illustration below. */
export type CapabilityIconName =
  | "layers"
  | "gauge"
  | "user-cog"
  | "users"
  | "network"
  | "wrench"
  | "cpu"
  | "clock-alert"
  | "puzzle"
  | "user-plus"
  | "target"
  | "smile"
  | "zap"
  | "server-cog"
  | "hourglass"
  | "boxes"
  | "workflow";

export interface CapabilityItem {
  title: string;
  description: string;
  /** Icon name, or any other string (e.g. an old image path) – then the art is picked from the title. */
  iconName?: CapabilityIconName | (string & {});
  /** Override the illustration. Defaults from iconName, then the title, then position. */
  art?: CapabilityArt;
  /** Dark forest tile. Defaults to the 3rd tile. */
  dark?: boolean;
}

export interface CoreCapabilitiesProps {
  heading?: string;
  data: CapabilityItem[];
  subheading?: string;
  imageSrc?: string;
  imageAlt?: string;
  eyebrow?: string;
  /** Wider photo column, for pictures with details at both sides */
  wideImage?: boolean;
  /** Short list under the cards, e.g. who we work with */
  workingWith?: string[];
  bg?: string;
}

/* ------------------------------------------------------------------ */
/* Icon name / title → illustration                                    */
/* ------------------------------------------------------------------ */

const ICON_TO_ART: Partial<Record<CapabilityIconName, CapabilityArt>> = {
  // Businesses & Brands
  target: "target",
  users: "target",
  smile: "cursor",
  "user-cog": "cursor",
  zap: "flow",
  gauge: "flow",
  layers: "stack",
  "server-cog": "stack",
  cpu: "stack",
  // Scale-ups & Enterprise
  hourglass: "bottleneck",
  boxes: "nofit",
  network: "deps",
  wrench: "debt",
  // Agencies & Studios
  workflow: "gears",
  "clock-alert": "timer",
  puzzle: "gap",
  "user-plus": "capacity",
};

/** Fallback when iconName isn't a known icon (e.g. the Founders page passes image paths). */
const TITLE_TO_ART: [RegExp, CapabilityArt][] = [
  [/direction/i, "route"],
  [/rebuild/i, "rebuild"],
  [/scal/i, "gauge"],
  [/guidance|senior/i, "review"],
  [/mvp|starting/i, "stack"],
  [/slower|delivery/i, "bottleneck"],
  [/architecture/i, "nofit"],
  [/dependenc|complex system/i, "deps"],
  [/debt|maintenance/i, "debt"],
  [/requirement/i, "gears"],
  [/pressure/i, "timer"],
  [/expertise|gap/i, "gap"],
  [/capacity|hiring/i, "capacity"],
];

const DEFAULT_ART: CapabilityArt[] = ["target", "cursor", "flow", "stack"];

const pickArt = (item: CapabilityItem, index: number): CapabilityArt =>
  item.art ??
  (item.iconName && ICON_TO_ART[item.iconName as CapabilityIconName]) ??
  TITLE_TO_ART.find(([re]) => re.test(item.title))?.[1] ??
  DEFAULT_ART[index % DEFAULT_ART.length];

/* Bento placement (≥1100px): photo spans 2 rows, tiles 4/4 then 5/3 cols */
const TILE_SPAN = [
  "min-[1100px]:col-[5/9]",
  "min-[1100px]:col-[9/13]",
  "min-[1100px]:col-[5/10]",
  "min-[1100px]:col-[10/13]",
];
const TILE_SPAN_WIDE = [
  "min-[1100px]:col-[6/10]",
  "min-[1100px]:col-[10/13]",
  "min-[1100px]:col-[6/9]",
  "min-[1100px]:col-[9/13]",
];

const ART: Record<CapabilityArt, ComponentType<ScreenArtProps>> = {
  target: AudienceArt,
  cursor: ExperienceArt,
  flow: EfficiencyArt,
  stack: FoundationArt,
  route: RoadmapArt,
  rebuild: RebuildArt,
  gauge: ScaleArt,
  review: DirectionArt,
  bottleneck: QueueArt,
  nofit: NoFitArt,
  deps: TangleArt,
  debt: DebtArt,
  gears: ComplexProjectArt,
  timer: CalendarArt,
  gap: SkillGapArt,
  capacity: CapacityArt,
};

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const ease = [0.22, 0.8, 0.2, 1] as const;

export default function CoreCapabilities({
  heading = "Where Businesses Need <br/>a Better <span class='highlight'>Digital Approach</span>",
  subheading = "As businesses grow, their digital requirements change. Existing platforms, processes, and systems don't always keep pace.",
  imageSrc = "/images/core-capabilities-challenge.webp",
  imageAlt = "A business owner reviewing plans at his laptop",
  data,
  wideImage = false,
  workingWith,
  bg = "bg-white",
}: CoreCapabilitiesProps) {
  const reduceMotion = useReducedMotion();

  const items = data.slice(0, 4);

  return (
    <section
      className={`relative section-gap ${bg}`}
    >
      <Container classes="relative z-10">
        {/* HEADING: title left, copy right */}
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5 lg:flex-nowrap">
          <Heading heading={heading} preventGap centerHeading={false} />

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="m-0 max-w-[52ch] subheading lg:w-[42%] lg:shrink-0"
          >
            {subheading}
          </motion.p>
        </div>

        {/* BENTO GRID */}
        <ul
          className="
            mt-[clamp(40px,4vw,56px)] grid list-none gap-4 p-0
            grid-cols-1
            min-[621px]:grid-cols-2
            min-[1100px]:grid-cols-12 min-[1100px]:auto-rows-[minmax(300px,auto)]
          "
        >
          {/* PHOTO */}
          <li
            className={`
              group relative col-span-full overflow-hidden rounded-[26px] bg-[#E6ECE1]
              ${wideImage ? "max-[640px]:aspect-[1/1] max-[1099px]:aspect-[4/3] min-[1100px]:col-[1/6]" : "h-[clamp(240px,46vw,420px)] min-[1100px]:col-[1/5]"}
              min-[1100px]:row-[1/3] min-[1100px]:h-auto min-[1100px]:min-h-[420px]
            `}
          >
            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              className={`
                absolute inset-0 h-full w-full object-cover
                ${wideImage ? "object-[100%_25%]" : "object-[58%_35%] transition-transform duration-[1400ms] ease-[cubic-bezier(.22,.8,.2,1)] group-hover:scale-[1.04]"}
              `}
            />
          </li>

          {/* TILES */}
          {items.map((item, index) => {
            const Picture = ART[pickArt(item, index)];
            const dark = item.dark ?? index === 2;

            return (
              <motion.li
                key={item.title}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease }}
                className={`
                  relative flex flex-col overflow-hidden rounded-[26px]
                  px-4 pb-7 pt-4
                  transition-shadow duration-[400ms]
                  hover:shadow-[0_26px_50px_-34px_rgba(12,50,32,0.45)]
                  ${(wideImage ? TILE_SPAN_WIDE : TILE_SPAN)[index] ?? ""}
                  ${dark ? "bg-deep text-white" : "bg-surface"}
                `}
              >
                {/* PICTURE */}
                <div aria-hidden="true" className={`h-[138px] shrink-0 overflow-hidden rounded-[18px] pt-3 min-[621px]:h-[160px] ${dark ? "bg-hero" : "bg-white shadow-[inset_0_0_0_1px_#e2e8df]"}`}>
                  <Picture className="h-full w-full" />
                </div>

                {/* TEXT */}
                <h3
                  className="card-title mt-5"
                >
                  {item.title}
                </h3>

                <p
                  className={`card-description
                    ${dark ? "text-white!" : ""}
                  `}
                >
                  {item.description}
                </p>
              </motion.li>
            );
          })}
        </ul>

        {workingWith && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            <span className="mr-1 font-semibold text-ink">Working with:</span>
            {workingWith.map((x) => <span key={x} className="rounded-lg bg-hero px-3 py-1.5 text-[15px] font-medium text-ink">{x}</span>)}
          </div>
        )}
      </Container>
    </section>
  );
}