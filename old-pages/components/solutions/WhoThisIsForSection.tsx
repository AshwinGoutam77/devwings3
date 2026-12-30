"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "../Container";
import Heading from "../Heading";
import InlineCTA from "../InlineCTA";
import {
  Clock,
  ShieldAlert,
  Puzzle,
  EyeOff,
  Activity,
  Database,
  TrendingDown,
  CheckCircle2,
  HelpCircle,
  Layers,
  Sparkles,
  Wrench,
  Gauge,
  Network,
  Compass,
  Route,
  Unplug,
  SearchX,
  FileQuestion,
  WalletCards,
  MousePointerClick,
  BarChart3,
  AlertTriangle,
  type LucideIcon,
  Lightbulb,
  Check,
  ClipboardCheck,
  ArrowUpRight,
} from "lucide-react";

export type WhoPointIconName =
  | "clock"
  | "shield-alert"
  | "puzzle"
  | "eye-off"
  | "activity"
  | "database"
  | "trending-down"
  | "sparkles"
  | "wrench"
  | "gauge"
  | "network"
  | "layers"
  | "compass"
  | "route"
  | "unplug"
  | "search-x"
  | "file-question"
  | "wallet-cards"
  | "mouse-pointer-click"
  | "bar-chart-3"
  | "alert-triangle";

const ICON_MAP: Record<WhoPointIconName, LucideIcon> = {
  clock: Clock,
  "shield-alert": ShieldAlert,
  puzzle: Puzzle,
  "eye-off": EyeOff,
  activity: Activity,
  database: Database,
  "trending-down": TrendingDown,
  sparkles: Sparkles,
  wrench: Wrench,
  gauge: Gauge,
  network: Network,
  layers: Layers,
  compass: Compass,
  route: Route,
  unplug: Unplug,
  "search-x": SearchX,
  "file-question": FileQuestion,
  "wallet-cards": WalletCards,
  "mouse-pointer-click": MousePointerClick,
  "bar-chart-3": BarChart3,
  "alert-triangle": AlertTriangle,
};

export interface PointItem {
  title: string;
  description: string;
  iconName?: WhoPointIconName;
}

interface WhoThisIsForSectionProps {
  badge?: string;
  title: string;
  description?: string;
  isDarkSection?: boolean;
  bgColor?: string;
  points: PointItem[];
  ctaLabel?: string;
  ctaHeading?: string;
  ctaDescription?: string;
  ctaChecklist?: string[];
  ctaButtonText?: string;
  ctaHref?: string;
  showROwCollepsSection?: boolean;
  /** Optional dark call-to-action strip under the section */
  strip?: { title: string; text: string; label: string; slug?: string };
}

const defaultIcons: LucideIcon[] = [
  Clock,
  ShieldAlert,
  Puzzle,
  EyeOff,
  Activity,
  Database,
  TrendingDown,
];

const DEFAULT_CTA_CHECKLIST = [
  "Your team spends too much time on repetitive tasks.",
  "Existing automation requires constant monitoring and manual fixes.",
  "Your business systems don't communicate effectively.",
  "You've explored AI but aren't sure where it can make a real difference.",
  "Your processes are becoming harder to manage as operations grow.",
];

export default function WhoThisIsForSection({
  badge,
  title,
  description,
  points,
  isDarkSection = false,
  bgColor = "bg-white",
  ctaLabel = "",
  ctaHeading = "Does This Sound Familiar?",
  ctaDescription = "The right solution starts with understanding your workflows, not buying more tools or introducing AI for the sake of it.",
  ctaChecklist = DEFAULT_CTA_CHECKLIST,
  showROwCollepsSection = true,
  strip,
}: WhoThisIsForSectionProps) {
  return (
    <section
      className={`w-full ${isDarkSection ? "bg-white" : bgColor
        } section-gap overflow-x-clip relative`}
    >
      <Container>
        {/* HEADER */}
        <Heading
          upText={badge}
          heading={title}
          subheading={description}
          isDarkSection={isDarkSection}
          centerHeading={false}
        />

        {/* MAIN CONTENT: LEFT HORIZONTAL LIST CARDS + RIGHT FAMILIARITY PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* LEFT COLUMN: SPACIOUS POINT CARDS */}
          <div
            className={`flex flex-col divide-y divide-slate-200 ${showROwCollepsSection ? "lg:col-span-7 lg:border-r lg:border-slate-200 lg:pr-8" : "lg:col-span-12"
              }`}
          >
            {points.map((point, index) => {
              const Icon =
                (point.iconName && ICON_MAP[point.iconName]) ||
                defaultIcons[index % defaultIcons.length];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 sm:gap-5 py-5 first:pt-0 last:pb-0 lg:py-6"
                >
                  {/* Icon Box */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </div>

                  {/* Title + Description */}
                  <div className="min-w-0 flex-1 py-0.5">
                    <h3 className="card-title">
                      {point.title}
                    </h3>
                    <p className="card-description">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* RIGHT COLUMN: TINTED "DOES THIS SOUND FAMILIAR?" CARD */}
          {showROwCollepsSection && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              viewport={{ once: true }}
              className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col rounded-2xl bg-linear-to-br from-[#0e3a1f] to-[#0b2c18] p-6 sm:p-7 lg:p-9"
            >
              <div>
                {ctaLabel && (
                  <span className="eyebrow">{ctaLabel}</span>
                )}

                {/* Card Heading with Question Icon */}
                <div className="flex items-center gap-2.5">
                  <ClipboardCheck className="h-6 w-6 shrink-0 text-lime-bg" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {ctaHeading}
                  </h3>
                </div>

                {/* Checkmark List */}
                {ctaChecklist && ctaChecklist.length > 0 && (
                  <ul className="my-7 space-y-4 text-sm sm:text-base text-slate-700">
                    {ctaChecklist.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-lime-bg" strokeWidth={2.2} aria-hidden="true" />
                        <span className="leading-relaxed text-white">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Bottom Summary Note */}
              <div className="space-y-5">
                <div className="border-t border-white/20 pt-6 flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lime-bg">
                    <Lightbulb size={22} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-white leading-relaxed">
                    {ctaDescription}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {strip && (
          <InlineCTA dark className="mt-10 lg:mt-12" icon={ArrowUpRight} title={strip.title} text={strip.text} label={strip.label} slug={strip.slug} />
        )}
      </Container>
    </section>
  );
}