import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, CircleCheck, Lightbulb } from "lucide-react";
import CaseStudyCarousel from "./CaseStudyCarousel";
import FAQSection from "./FAQSection";
import Footer from "./Footer";
import HeroMockup from "./HeroMockups";
import InlineCTA from "./InlineCTA";
import JsonLd from "./JsonLd";
import ProcessSection from "./ProcessSection";
import ServiceCards, { type ServiceCard } from "./ServiceCards";
import ServicesHero from "./ServicesHero";
import StrategicReviewCTA from "./StrategicReviewCTA";
import { CARD, CardGrid, CheckList, IconBox, Section } from "./sections";
import { workSlides, type SlideText } from "../portfolio/slides";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";

export interface ServiceDetail {
  name: string;
  kind: "product" | "digital" | "seo" | "ai";
  title: string;
  highlight: string;
  description: string;
  cta: string;
  servicesTitle: string;
  servicesText: string;
  services: ServiceCard[];
  /** Honest advice: when this is the right choice, and when something else is better */
  fitTitle: string;
  fitText: string;
  goodFit: string[];
  otherFit: string[];
  stepsTitle: string;
  stepsText: string;
  steps: { title: string; description: string }[];
  relatedTitle: string;
  related: { icon: LucideIcon; title: string; text: string; href: string; cta: string }[];
  faqs: { question: string; answer: string }[];
  closingTitle: string;
  closingText: string;
  /** Strip under the service cards */
  strip?: { title: string; text: string };
  fitLabels?: [string, string];
  /** A section only this page has. Use tone="soft" for the first one. */
  extra?: ReactNode;
  /** Set when `extra` finishes with a white section */
  extraEndsWhite?: boolean;
  work?: { heading: string; text: string; items: SlideText[] };
  faqTitle?: string;
  faqText?: string;
}

/** One layout for the platform, video and social pages. */
export default function ServiceDetailPage({ page: p }: { page: ServiceDetail }) {
  // `extra` is grey. Without the white work section after it, the rest of the page swaps white and grey.
  const swap = Boolean(p.extra) && !p.extraEndsWhite && !p.work;
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(p.faqs)])} />
      <ServicesHero
        eyebrow={p.name}
        visual={<HeroMockup kind={p.kind} />}
        titleMain={p.title}
        titleHighlight={p.highlight}
        description={p.description}
        primaryCtaText={p.cta}
        bgColorClass="bg-hero"
      />

      <ServiceCards title={p.servicesTitle} text={p.servicesText} items={p.services}>
        <InlineCTA className="mt-8" icon={ArrowUpRight} title={p.strip?.title ?? "Have something different in mind?"} text={p.strip?.text ?? "Tell us what you need and we will tell you honestly if we are the right team for it."} label={p.cta} />
      </ServiceCards>

      {p.extra}
      {p.work && <CaseStudyCarousel caseStudiesData={workSlides(p.work.items)} bgcolor="bg-white" heading={p.work.heading} subheading={p.work.text} />}

      <Section tone={swap ? "white" : "soft"} title={p.fitTitle} text={p.fitText}>
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          <div className={`p-6 sm:p-7 ${CARD}`}>
            <div className="mb-5 flex items-center gap-4"><IconBox icon={CircleCheck} /><h3 className="card-title mb-0!">{p.fitLabels?.[0] ?? "A good choice when"}</h3></div>
            <CheckList items={p.goodFit} />
          </div>
          <div className="rounded-2xl bg-deep p-6 sm:p-7">
            <div className="mb-5 flex items-center gap-4"><IconBox icon={Lightbulb} dark /><h3 className="card-title mb-0! text-white!">{p.fitLabels?.[1] ?? "We may suggest something else when"}</h3></div>
            <CheckList items={p.otherFit} dark />
          </div>
        </div>
      </Section>

      <ProcessSection bgColor={swap ? "bg-surface" : ""} headingText={p.stepsTitle} subheadingText={p.stepsText} steps={p.steps} cta={{ label: "Explore Our Process", href: "/process" }} />

      <Section tone={swap ? "white" : "soft"} title={p.relatedTitle}>
        <CardGrid items={p.related} />
      </Section>

      <FAQSection bgColor={swap ? "bg-surface" : ""} title={p.faqTitle ?? "Questions Before <span class='highlight'>Getting Started</span>"} subheading={p.faqText ?? `Clear answers about ${p.name} at Devwings.`} faqs={p.faqs} />
      <StrategicReviewCTA
        tone={swap ? "white" : "hero"}
        headingHtml={p.closingTitle}
        subheading={p.closingText}
        primaryButton={{ label: p.cta, href: "/contact" }}
        secondaryButton={{ label: "Get Your Estimate", href: "/estimate" }}
        sublineHtml=""
      />
      <Footer />
    </main>
  );
}
