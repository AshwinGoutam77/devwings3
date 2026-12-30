"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ShieldCheck, type LucideIcon } from "lucide-react";
import { CARD, CARD_HOVER, IconBox } from "../sections";
import Container from "../Container";
import Heading from "../Heading";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface FeatureItem {
  title?: string;
  description?: string;
  icon: LucideIcon;
}

export interface FlowDiagram {
  from: string; // e.g. "Your Agency"
  via: string; // e.g. "Delivery Team"
  to: string; // e.g. "Client"
  brand: string; // e.g. "your brand"
}

interface WhiteLabelSectionProps {
  title: string;
  subtitle: string;
  features: FeatureItem[];
  /** Text in the pill with the shield, under the subtitle. */
  footerText?: string;
  /** Small label above the heading. */
  eyebrow?: string;
  /** `from` is used as the label on the agency window in the illustration. */
  flow?: FlowDiagram;
  /** Partner name shown on the floating card in the illustration. */
  partnerName?: string;
  /** Optional logo image instead of the partner name. */
  partnerLogo?: string;
  partnerCaption?: string;
}

const DEFAULT_FLOW: FlowDiagram = {
  from: "Your Agency",
  via: "Delivery Team",
  to: "Client",
  brand: "your brand",
};

/* ------------------------------------------------------------------ */
/* Motion                                                              */
/* ------------------------------------------------------------------ */

const ease = [0.22, 1, 0.36, 1] as const;

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

/* ------------------------------------------------------------------ */
/* Illustration: the white-label stack                                 */
/* Your agency window in front, your engineering partner behind it,    */
/* linked by a dashed wire with a travelling dot.                      */
/* ------------------------------------------------------------------ */

function PartnerIllustration({
  agencyLabel,
  partnerName,
  partnerLogo,
  partnerCaption,
}: {
  agencyLabel: string;
  partnerName: string;
  partnerLogo?: string;
  partnerCaption: string;
}) {
  const reduce = useReducedMotion();
  const wireId = `wl-wire-${React.useId().replace(/:/g, "")}`;

  return (
    <motion.div
      aria-hidden="true"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2, ease }}
      className="relative mt-10 lg:max-w-[560px] overflow-hidden rounded-[26px] border border-black/[0.06] bg-[radial-gradient(130%_110%_at_85%_0%,#FFFFFF_0%,#F4F8F2_55%,#EDF3EA_100%)] px-[18px] pb-7 pt-6 shadow-[0_2px_6px_rgba(16,25,15,0.05),0_18px_44px_rgba(28,58,26,0.10)] sm:px-[30px] sm:pb-[38px] sm:pt-[34px] lg:mt-14 lg:max-w-none"
    >
      {/* dot texture, top-right */}
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(60,124,58,0.16)_1px,transparent_1px)] [background-size:16px_16px] opacity-50 [mask-image:radial-gradient(90%_80%_at_80%_10%,#000,transparent_70%)]" />

      <div className="relative z-[2]">
        {/* ---------- Front: your agency (client facing) ---------- */}
        <div className="relative w-full lg:max-w-[370px] rounded-2xl border border-[#E9EEE7] bg-white p-[18px] shadow-[0_18px_40px_rgba(21,48,15,0.10)]">
          <div className="mb-4 flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <i key={i} className="h-[7px] w-[7px] rounded-full bg-[#DDE4DA]" />
            ))}
          </div>

          <div className="mb-4 flex items-center gap-[11px]">
            <span className="h-[30px] w-[30px] shrink-0 rounded-[9px] bg-linear-to-br from-primary to-primary/70 shadow-[0_6px_14px_rgba(60,124,58,0.32)]" />
            <span className="truncate text-[15px] font-semibold tracking-[-0.01em] text-ink">
              {agencyLabel}
            </span>
            <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-primary">
              <motion.b
                className="h-[5px] w-[5px] rounded-full bg-primary"
                animate={reduce ? undefined : { opacity: [1, 0.25, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
              Client Facing
            </span>
          </div>

          <div className="grid gap-[9px]">
            <span className="block h-[9px] w-[82%] rounded-full bg-gradient-to-r from-[#EDF1EB] to-[#F5F8F3]" />
            <span className="block h-[9px] w-[58%] rounded-full bg-gradient-to-r from-[#EDF1EB] to-[#F5F8F3]" />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-[9px]">
            <i className="h-[34px] rounded-[9px] border border-[#EAF0E8] bg-[#F3F7F1]" />
            <i className="h-[34px] rounded-[9px] border border-[#EAF0E8] bg-[#F3F7F1]" />
            <i className="h-[34px] rounded-[9px] border border-primary/20 bg-linear-to-br from-primary/[0.12] to-primary/[0.04]" />
          </div>
        </div>

        {/* ---------- Wire between the two layers ---------- */}
        <svg
          viewBox="0 0 190 120"
          className="absolute left-[46px] top-[150px] z-[1] hidden h-[120px] w-[190px] overflow-visible text-primary sm:block"
        >
          <path
            id={wireId}
            d="M18 4 C18 64, 92 56, 150 104"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.42}
            strokeWidth={1.5}
            strokeDasharray="5 6"
          />
          {!reduce && (
            <circle r="3.5" fill="currentColor" style={{ filter: "drop-shadow(0 0 6px rgba(60,124,58,.6))" }}>
              <animateMotion dur="3.6s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                <mpath href={`#${wireId}`} />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" dur="3.6s" repeatCount="indefinite" />
            </circle>
          )}
        </svg>

        {/* ---------- Back: your engineering partner ---------- */}
        <div className="relative z-[3] ml-auto -mt-5 w-full rounded-[15px] bg-linear-to-br from-[#15300F] to-[#27551F] px-[18px] py-4 text-white shadow-[0_22px_48px_rgba(21,48,15,0.30)] sm:-mt-7 sm:max-w-[300px]">
          <div className="flex items-center gap-2.5">
            <span className="grid h-[26px] w-[26px] shrink-0 place-items-center rounded-lg border border-white/20 bg-white/10">
              <svg viewBox="0 0 24 24" fill="none" stroke="#BFE6B5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5">
                <path d="M8 16 4 12l4-4" />
                <path d="m16 8 4 4-4 4" />
              </svg>
            </span>
            <span className="min-w-0">
              {partnerLogo ? (
                <img src={partnerLogo} alt="" className="h-5 w-auto" />
              ) : (
                <span className="block text-[15px] font-semibold tracking-[-0.01em]">{partnerName}</span>
              )}
              <span className="mt-0.5 block text-[11.5px] tracking-[0.03em] text-white/60">{partnerCaption}</span>
            </span>
          </div>

          <div className="mt-3.5 h-1 overflow-hidden rounded-full bg-white/15">
            <motion.i
              className="block h-full rounded-full bg-gradient-to-r from-[#7FC173] to-[#BFE6B5]"
              initial={{ width: "42%" }}
              animate={reduce ? undefined : { width: ["24%", "86%", "24%"] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Card                                                                */
/* ------------------------------------------------------------------ */

const FeatureCard: React.FC<{ feature: FeatureItem }> = ({ feature }) => (
  <motion.li
    variants={cardVariants}
    className={`flex items-start gap-4 p-5 sm:gap-5 ${CARD} ${CARD_HOVER}`}
  >
    <IconBox icon={feature.icon} />

    {/* text */}
    <div className="min-w-0">
      {feature.title && (
        <h3 className="card-title m-0 flex items-center gap-4"> 
          <span>{feature.title}</span>
        </h3>
      )}
      {feature.description && (
        <p className="card-description mt-1.5">{feature.description}</p>
      )}
    </div>
  </motion.li>
);

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export const WhiteLabelSection: React.FC<WhiteLabelSectionProps> = ({
  title,
  subtitle,
  features,
  footerText = "",
  eyebrow = "",
  flow = DEFAULT_FLOW,
  partnerName = "devwings",
  partnerLogo,
  partnerCaption = "Your Engineering Partner",
}) => {
  const reduce = useReducedMotion();

  return (
    <section className="section-gap relative isolate overflow-hidden">
      
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 xl:gap-20">
          {/* LEFT */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
            >
              <Heading upText={eyebrow} heading={title} centerHeading={false} preventGap />
            </motion.div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08, ease }}
              className="subheading mt-5 lg:max-w-[46ch] leading-relaxed"
            >
              {subtitle}
            </motion.p>

            {footerText && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.14, ease }}
                className="mt-8 inline-flex max-w-full items-center gap-3 rounded-full bg-gradient-to-r from-primary/[0.10] to-primary/[0.02] py-2.5 pl-2.5 pr-6 ring-1 ring-primary/10"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
                  <ShieldCheck className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="font-display text-[15px] font-bold text-ink sm:text-[17px]">{footerText}</span>
              </motion.div>
            )}

            <PartnerIllustration
              agencyLabel={flow.from}
              partnerName={partnerName}
              partnerLogo={partnerLogo}
              partnerCaption={partnerCaption}
            />
          </div>

          {/* RIGHT: cards */}
          <motion.ul
            variants={listVariants}
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="flex list-none flex-col gap-4 p-0"
          >
            {features.map((feature, i) => (
              <FeatureCard key={feature.title ?? i} feature={feature} />
            ))}
          </motion.ul>
        </div>
      </Container>
    </section>
  );
};

export default WhiteLabelSection;