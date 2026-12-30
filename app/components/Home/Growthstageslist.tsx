"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Link2 } from "lucide-react";
import Container from "../Container";
import Heading from "../Heading";
import Drawing from "../art/Drawing";
import type { Art } from "../art/kit";

export interface StageCard {
  title: string;
  description: string;
  href: string;
  rightGraphic: string;
  mobImage?: string;
  linkText?: string;
  info?: string;
}

export interface GrowthStagesListProps {
  heading?: string;
  subheading?: string;
  cards?: StageCard[];
  /** One drawing for each card */
  arts: Art[];
}

const defaultCards: StageCard[] = [
  {
    title: "Product Engineering",
    info: "Custom software, SaaS platforms, web and mobile applications, APIs, system integrations and platform modernization.",
    description:
      "Build the right system before growth makes rebuilding expensive.",
    linkText: "Explore",
    rightGraphic: "/images/product-engineering-graphic.webp",
    href: "/product-engineering",
  },
  {
    title: "Websites & Digital Experience",
    info: "High-performing websites, ecommerce platforms and digital experiences built around customers and conversions.",
    description:
      "Improve how your platform turns visitors into customers.",
    linkText: "Explore",
    rightGraphic: "/images/digital-experience-graphic.webp",
    href: "/digital-experience",
  },
  {
    title: "SEO & Performance Growth",
    info: "Technical SEO, content strategy and website optimization for stronger search visibility and organic growth.",
    description:
      "Turn the traffic you already have into steady, compounding growth.",
    linkText: "Explore",
    rightGraphic: "/images/seo-growth-graphic.webp",
    href: "/seo-performance-growth",
  },
  {
    title: "AI & Workflow Automation",
    info: "LLM integrations, AI agents and intelligent workflows that connect systems and automate complex tasks.",
    description:
      "Automate repetitive work so your team can focus on higher-value tasks.",
    linkText: "Explore",
    rightGraphic: "/images/ai-automation-graphic.webp",
    href: "/ai-automation",
  },
];

const stagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

const GrowthStagesList: React.FC<GrowthStagesListProps> = ({
  heading = "Built Around the Problems <br class='xl:block hidden' /> Platforms <span class='highlight'> Actually Face.</span>",
  subheading =
  "Technology should solve the problem, not become another one.",
  cards = defaultCards,
  arts,
}) => {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(0);

  return (
    <section
      className="growth-stages-section section-gap relative overflow-hidden bg-surface"
    >
      <div className="absolute left-0 bottom-0 xl:block hidden">
        <img src="/images/section-3-1-Photoroom.png" alt="background illustract" className="xl:max-w-[962px] lg:max-w-[562px] md:max-w-[362px] w-full"/>
      </div>
      <Container classes="relative z-10">
        {/* MAIN GRID */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          variants={stagger}
          className="grid grid-cols-1 items-start gap-x-7 md:gap-x-8 xl:grid-cols-12 xl:gap-x-10"
        >
          {/* LEFT: HEADING */}
          <motion.div
            variants={fadeUp}
            className="min-w-0 xl:col-span-5">
            <Heading
                            heading={heading}
              centerHeading={false}
              subheading={subheading}
            />
          </motion.div>

          {/* RIGHT: SERVICE CARDS */}
          <motion.ul
            variants={stagger}
            className="dw-caps grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 xl:col-span-7"
          >
            <li className="dw-hub" role="presentation" aria-hidden="true"><Link2 size={28} strokeWidth={2.2} /></li>
            {cards.map((card, index) => {
              const featured = hoveredIndex === index;

              return (
                <motion.li
                  key={card.title}
                  variants={fadeUp}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onFocus={() => setHoveredIndex(index)}
                  onBlur={() => setHoveredIndex(null)}
                  className="h-full min-w-0"
                >
                  <Link
                    href={card.href}
                    className={`group relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-[22px] border bg-white p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-h-[290px] sm:p-7 lg:min-h-[300px] lg:p-8 z-50
                      ${featured
                        ? "dw-feat -translate-y-1 border-transparent text-white!"
                        : "border-transparent text-ink! shadow-[0_14px_34px_-26px_rgba(16,36,26,0.4)] hover:shadow-[0_26px_50px_-28px_rgba(16,36,26,0.45)]"
                      }
                    `}
                  >
                    {/* SMOOTH GRADIENT OVERLAY */}
                    <span
                      aria-hidden="true"
                      className={`
                        pointer-events-none
                        absolute 
                        bg-linear-to-br
                        from-[#0e3a1f]
                        to-[#0b2c18]
                        transition-opacity
                        duration-500
                        bg-[#0f3a20] 
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        w-full h-full top-0 left-0 right-0 bottom-0 z-0
                        ${featured ? "opacity-100" : "opacity-0"}
                      `}
                    />

                    {/* DRAWING */}
                    <span className="dw-pn block"><Drawing art={arts[index]} /></span>

                    {/* TITLE */}
                    <h3
                      className={`card-title ${featured ? "text-white!" : "text-ink!"} relative z-10
                      `}
                    >
                      {card.title}
                    </h3>

                    {/* INFORMATION */}
                    <p
                      className={`card-description ${featured ? "text-white/85!" : "text-body!"}  relative z-10
                      `}
                    >
                      {card.info}
                    </p>

                    {/* ARROW BUTTON */}
                    <span className="relative z-10 mt-auto block pt-6">
                      <span
                        className={`
                          flex
                          h-11
                          w-11
                          items-center
                          justify-center
                          rounded-full
                          transition-all
                          duration-500
                          ease-[cubic-bezier(0.22,1,0.36,1)]
                          group-hover:translate-x-1
                          ${featured
                            ? "bg-lime-bg text-ink"
                            : "bg-[#eef7df] text-ink group-hover:bg-lime-bg"
                          }
                        `}
                      >
                        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />

                        <span className="sr-only">
                          {card.linkText ?? "Explore"} {card.title}
                        </span>
                      </span>
                    </span>
                  </Link>
                </motion.li>
              );
            })}
          </motion.ul>
        </motion.div>
      </Container>
    </section>
  );
};

export default GrowthStagesList;