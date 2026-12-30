"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { CARD, CARD_HOVER, CheckList, IconBox, TextLink } from "./sections";
import Container from "./Container";
import Heading from "./Heading";
import { Slab } from "./ArchitectureStack";

interface CapabilityCard {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  outcome: string;
  href: string;
  cta: string;
}

interface SystemCapabilitiesGridProps {
  badge?: string;
  title: string;
  subtitle?: string;
  cards: CapabilityCard[];
  bgcolor?: string;
}


function CenterHubSvg() {
  return (
    <div className="relative flex items-center justify-center">
      <div className="relative w-[300px] shrink-0">
        <svg viewBox="0 0 340 480" className="block w-full" aria-hidden="true">
          <defs>
            <linearGradient id="as-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#eef6e9" />
            </linearGradient>
            <linearGradient id="as-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#dfeedb" />
              <stop offset="1" stopColor="#cfe4c8" />
            </linearGradient>
            <linearGradient id="as-top-dark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3f8a33" />
              <stop offset="1" stopColor="#245f22" />
            </linearGradient>
            <linearGradient id="as-side-dark" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#1d4d1d" />
              <stop offset="1" stopColor="#143a16" />
            </linearGradient>
            <filter id="as-blur"><feGaussianBlur stdDeviation="10" /></filter>
          </defs>
          <Slab y={290} shadow />
          <Slab y={155} dark />
          <Slab y={20} />
        </svg>
        {/* labels sit on the slab faces */}
        {[
          { top: "15.5%", title: "Existing", sub: "Systems", dark: false },
          { top: "42%", title: "Architecture-First", sub: "Modernization", dark: true },
          { top: "70%", title: "Scalable & Connected", sub: "Platform", dark: false },
        ].map(({ top, title, sub, dark }) => (
          <div key={title} className="absolute left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap text-[15px]" style={{ top }}>
            <p className={`font-display whitespace-nowrap! text-center font-semibold leading-tight ${dark ? "text-white" : "text-ink"}`}>
              {title}<br />{sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CapabilityCardItem({ card, index }: { card: CapabilityCard; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      className={`flex h-full flex-col p-6 ${CARD} ${CARD_HOVER}`}
    >
      <div className="mb-4 flex items-center gap-4">
        <IconBox icon={card.icon} />
        <h3 className="card-title mb-0!">{card.title}</h3>
      </div>
      <p className="card-description">{card.description}</p>
      <CheckList items={card.points} className="mt-4" />
      <div className="mt-auto">
        <p className="mt-5 rounded-xl bg-hero px-4 py-3 text-[15px] leading-relaxed text-ink"><strong className="block font-semibold text-primary">Outcome</strong>{card.outcome}</p>
        <TextLink href={card.href} className="mt-4">{card.cta}</TextLink>
      </div>
    </motion.article>
  );
}

export default function SystemCapabilitiesGrid({
  badge = "",
  title,
  subtitle,
  cards,
  bgcolor = "bg-surface",
}: SystemCapabilitiesGridProps) {

  return (
    <section className={`${bgcolor} section-gap relative z-0 overflow-hidden`}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Heading
            upText={badge}
            heading={title}
            isDarkSection={false}
            headingLevel="h2"
            centerHeading={true}
            subheading={subtitle}
          />
        </motion.div>

        {/* Cards at both sides of the middle picture on wide screens, one or two columns below that */}
        <div className="relative grid gap-5 md:grid-cols-2 xl:grid-cols-[1fr_300px_1fr] xl:gap-6">
          {cards.map((card, i) => (
            <div key={card.title} className={`relative z-10 ${i % 2 ? "xl:col-start-3" : "xl:col-start-1"} ${i < 2 ? "xl:row-start-1" : "xl:row-start-2"}`}>
              <CapabilityCardItem card={card} index={i} />
            </div>
          ))}
          {/* Center hub + connector lines */}
          <div className="relative hidden h-full items-center justify-center xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:flex">
            {["left-0 top-[42%]", "left-0 top-[58%]", "right-0 top-[42%]", "right-0 top-[58%]"].map((pos) => (
              <span key={pos} aria-hidden="true" className={`absolute h-px w-14 bg-primary/60 ${pos}`}>
                <i className={`absolute -top-[3.5px] h-2 w-2 rounded-full bg-primary ${pos.startsWith("left") ? "-left-1" : "-right-1"}`} />
              </span>
            ))}

            <CenterHubSvg />
          </div>

        </div>
      </Container>
    </section>
  );
}
