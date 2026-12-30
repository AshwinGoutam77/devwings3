"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Heading from "../Heading";
import Container from "../Container";
import Link from "next/link";
import NavigationLink from "../ui/Link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";

interface SolutionCard {
  icon: string | LucideIcon;
  title: string;
  description?: string;
  points?: string[];
  bullets?: string[];
  url?: string;
  ctaText?: string;
  bottomImage?: string;
}

interface WhatWeDoSectionProps {
  badge?: string;
  title: string;
  subtitle?: string;
  cards: SolutionCard[];
  bgcolor?: string;
  cardsBgColor?: string;
  info?: string;
  ctaText?: string;
  cardtitleheight?: string;
  carddescriptionheight?: string;
  alignHeadingWithIcon?: boolean;
}

/** Renders a link only when there is a real destination (no more dead "#" links). */
function PointRow({
  href,
  className,
  children,
}: {
  href?: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (!href) return <div className={className}>{children}</div>;
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/** Renders either an image src string or a Lucide icon component. */
function CardIcon({
  icon,
  alt,
  size = 24,
  className = "",
}: {
  icon: string | LucideIcon;
  alt: string;
  size?: number;
  className?: string;
}) {
  if (typeof icon === "string") {
    return (
      <img
        src={icon}
        alt={alt}
        width={size}
        height={size}
        title={alt}
        className={`object-contain ${className}`}
      />
    );
  }

  const IconComponent = icon;
  return (
    <IconComponent
      size={size}
      aria-hidden="true"
      className={`text-primary shrink-0 ${className}`}
    />
  );
}

export default function WhatWeDoSection({
  badge,
  title,
  subtitle,
  cards,
  bgcolor,
  cardsBgColor,
  info,
  cardtitleheight,
  carddescriptionheight,
  alignHeadingWithIcon = false,
}: WhatWeDoSectionProps) {
  const [openAccordionIndex, setOpenAccordionIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenAccordionIndex(openAccordionIndex === index ? null : index);
  };

  return (
    <section
      className={`${bgcolor ? bgcolor : "bg-background-dark"} section-gap relative z-0`}
    >
      <Container>
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-5xl"
        >
          <Heading
            upText={badge}
            heading={title}
            isDarkSection={bgcolor ? false : true}
            headingLevel="h2"
            centerHeading={false}
            subheading={subtitle}
          />
        </motion.div>

        {/* ========================================================= */}
        {/* MOBILE & TABLET DESIGN: ACCORDION (< xl screens)          */}
        {/* ========================================================= */}
        <div className="flex flex-col gap-3 mt-6 xl:hidden">
          {cards.map((card, index) => {
            const isOpen = openAccordionIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-white border border-gray-200/90 shadow-md"
                    : "bg-white border border-gray-200/80 shadow-xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full p-4 flex justify-between text-left focus:outline-none items-center outline-0"
                >
                  <div className="flex gap-3.5 items-center">
                    <div className="w-11 h-11 rounded-xl bg-[#eef7ea] border border-[#cde5c2] flex items-center justify-center shrink-0">
                      <CardIcon icon={card.icon} alt={card.title} size={22} />
                    </div>

                    <div>
                      <h4 className="card-title mb-0!">
                        {card.title}
                      </h4>
                    </div>
                  </div>

                  <div
                    className={`w-6 h-6 aspect-square flex justify-center items-center rounded-full text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-primary/10" : "bg-primary/5"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-2 text-gray-600 border-t border-gray-100">
                        {card.description && (
                          <p className="text-gray-600 leading-relaxed mb-3">
                            {card.description}
                          </p>
                        )}

                        {card.bullets && (
                          <div className="flex flex-wrap gap-2">
                            {card.bullets.map((bullet, bulletIndex) => (
                              <span
                                key={bulletIndex}
                                className="px-3.5 py-1 rounded-full text-xs font-medium bg-white border border-gray-200 shadow-2xs"
                              >
                                {bullet}
                              </span>
                            ))}
                          </div>
                        )}

                        <div
                          className={
                            card.points && card.bottomImage
                              ? "sm:grid sm:grid-cols-2 xl:items-center items-start sm:gap-6"
                              : ""
                          }
                        >
                          {card.points && (
                            <div className="border-t border-gray-100 pt-2">
                              {card.points.map((point, pointIndex) => (
                                <div
                                  key={pointIndex}
                                  className="flex items-center justify-between border-b last:border-0 first:pt-0 border-gray-100 py-2.5 last:pb-0"
                                >
                                  <PointRow
                                    href={card.url}
                                    className="flex items-center justify-between w-full text-sm font-medium text-gray-800 transition-colors hover:text-primary"
                                  >
                                    <span className="flex items-center gap-2.5">
                                      <Check
                                        size={15}
                                        className="text-[#4c9a2a] shrink-0"
                                        strokeWidth={2.2}
                                      />
                                      <span>{point}</span>
                                    </span>
                                    <ArrowRight
                                      size={14}
                                      className="text-gray-400 shrink-0 ml-2"
                                    />
                                  </PointRow>
                                </div>
                              ))}
                            </div>
                          )}

                          {card.bottomImage && (
                            <div className="mt-3 sm:mt-0 rounded-xl border border-gray-200/80 bg-[#f9fbf8] p-2 overflow-hidden">
                              <img
                                src={card.bottomImage}
                                alt={card.title}
                                width={400}
                                height={200}
                                className="w-full object-contain max-h-48 sm:max-h-none rounded-lg"
                              />
                            </div>
                          )}
                        </div>

                        {card.url && card.ctaText && (
                          <div className="mt-4 pt-2">
                            <NavigationLink slug={card.url}>
                              {card.ctaText}
                            </NavigationLink>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ========================================================= */}
        {/* DESKTOP GRID DESIGN (xl screens)                          */}
        {/* ========================================================= */}
        <div className="hidden xl:grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4 items-stretch">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="relative flex flex-col rounded-2xl overflow-hidden group transition-all duration-300"
            >
              {card.url && (
                <Link
                  href={card.url}
                  aria-label={card.title}
                  rel="noopener noreferrer"
                  className="absolute inset-0 z-30"
                />
              )}

              <div
                className={`relative z-20 flex-1 h-full rounded-2xl border border-gray-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 group-hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)] ${
                  bgcolor && cardsBgColor
                    ? cardsBgColor
                    : bgcolor
                      ? "bg-white"
                      : "bg-[linear-gradient(181deg,rgba(11,26,48,1)_9%,rgba(25,35,72,1)_97%)]"
                } p-6 flex flex-col justify-between gap-6`}
              >
                <div>
                  {/* ICON BOX & TITLE */}
                  <div
                    className={`flex ${
                      alignHeadingWithIcon
                        ? "items-center mb-4"
                        : "flex-col items-start"
                    } gap-4`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <CardIcon
                        icon={card.icon}
                        alt={card.title}
                        size={26}
                        className="stroke-[2]"
                      />
                    </div>
                    <h3
                      className={`card-title ${
                        !alignHeadingWithIcon && cardtitleheight ? cardtitleheight : ""
                      }`}
                    >
                      {card.title}
                    </h3>
                  </div>

                  {/* DESCRIPTION */}
                  {card.description && (
                    <p
                      className={`card-description ${carddescriptionheight ?? ""} ${
                        bgcolor ? "text-gray-600" : "text-white/65"
                      }`}
                    >
                      {card.description}
                    </p>
                  )}

                  {/* CHECKLIST ITEMS */}
                  {card.points && (
                    <div className="mt-5 border-t border-gray-100">
                      {card.points.map((point, pointIndex) => (
                        <div
                          key={pointIndex}
                          className="flex items-center gap-3 border-b last:border-b-0 border-gray-200 py-3"
                        >
                          <Check
                            size={16}
                            className="text-[#4c9a2a] shrink-0"
                            strokeWidth={2.2}
                          />
                          <span className="text-sm font-medium text-gray-800 leading-snug">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* BULLET TAGS */}
                  {card.bullets && (
                    <div className="mt-4 flex items-center flex-wrap gap-2 pt-4">
                      {card.bullets.map((bullet, bulletIndex) => (
                        <span
                          key={bulletIndex}
                          className="px-3.5 pl-2 py-1 rounded-full flex gap-2 items-center text-xs font-medium bg-white border border-gray-200 text-gray-800 shadow-2xs"
                        >
                          <span className="bg-primary/10 flex items-center justify-center rounded-full">
                            <Check size={18} className="text-xs opacity-50" />
                          </span>
                          {bullet}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* BOTTOM METRIC / VISUAL CARD – only rendered when there is something to show (no empty gap) */}
                {(card.bottomImage || (card.url && card.ctaText)) && (
                  <div className="mt-auto flex flex-col gap-3">
                    {card.bottomImage && (
                      <div className="w-full flex items-center justify-center">
                        <img
                          src={card.bottomImage}
                          alt={card.title}
                          title={card.title}
                          className="h-full w-full! rounded-lg object-contain"
                        />
                      </div>
                    )}

                    {card.url && card.ctaText && (
                      <NavigationLink slug={card.url}>
                        {card.ctaText}
                      </NavigationLink>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {info && (
          <div className="mt-8 mx-auto max-w-7xl text-center">
            <p
              dangerouslySetInnerHTML={{
                __html: info || "",
              }}
            />
          </div>
        )}
      </Container>
    </section>
  );
}