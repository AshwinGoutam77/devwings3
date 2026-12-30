"use client";
import { rich } from "@/utils/rich";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
} from "framer-motion";
import Container from "./Container";
import Heading from "./Heading";
import { ActionButton } from "./ui/Button";

/* Brand tokens (from your theme)
   --color-primary: #367f23   → primary
   --color-lime-bg: #C2F440   → lime-bg
   Dark surface uses your existing ink #0e2216 */
const INK = "#0e2216";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQSectionProps {
  eyebrow?: string;
  title?: string;
  /** Optional words shown after the title in primary green with the lime underline */
  highlight?: string;
  subheading?: string;
  faqs?: FAQItem[];
  ctaLabel?: string;
  ctaHref?: string;
  /** Section background, e.g. "bg-surface" when the section above is white */
  bgColor?: string;
  /** Only the title and the questions, without the chat card and button */
  plain?: boolean;
  /** Shown under the title in place of the chat card and button */
  aside?: ReactNode;
}

const defaultFaqs: FAQItem[] = [
  {
    question: "What is the difference between product engineering and software development?",
    answer:
      "Product engineering focuses on the holistic lifecycle of a product from strategy and user experience to scalable architecture and growth. Traditional software development often focuses strictly on writing code to meet specified requirements.",
  },
  {
    question: "Can an existing product be improved without rebuilding everything?",
    answer:
      "Yes. We assess your system to identify bottleneck areas, allowing us to refactor critical components and optimize performance without requiring a full code rebuild.",
  },
  {
    question: "When should a company invest in product engineering?",
    answer:
      "Companies should invest when scaling, facing technical debt, or needing rapid iteration to capture market share effectively.",
  },
  {
    question: "What happens first?",
    answer:
      "We begin with a technical and strategic discovery phase to evaluate your goals, assess risks, and align on a clear architectural blueprint.",
  },
  {
    question: "Do you support long-term growth after launch?",
    answer:
      "Yes, we partner long-term to continuously monitor performance, optimize user flows, and scale infrastructure as your platform grows.",
  },
  {
    question: "Can Devwings work with existing systems?",
    answer:
      "Absolutely. Our team seamlessly integrates with legacy systems and existing tech stacks to streamline modern features without disruption.",
  },
];

/* ------------------------------------------------------------------ */
/* Dark chat card (left column)                                        */
/* ------------------------------------------------------------------ */
function ChatCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  // 0 = nothing, 1 = user bubble, 2 = typing, 3 = reply
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setStep(3);
      return;
    }
    const t = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 1000),
      setTimeout(() => setStep(3), 1600),
    ];
    return () => t.forEach(clearTimeout);
  }, [inView, reduce]);

  const pop = {
    initial: { opacity: 0, y: 10, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.5, ease: [0.2, 0.8, 0.2, 1] as const },
  };

  return (
    <div
      ref={ref}
      className="relative mt-9 overflow-hidden rounded-[28px] p-6 text-white sm:p-[26px]"
      style={{
        background: INK,
        boxShadow: "0 30px 60px -25px rgba(14,34,22,.55)",
      }}
    >
      {/* lime glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[90px] -top-[100px] h-[260px] w-[260px]"
        style={{ background: "radial-gradient(circle, rgba(194,244,64,.45), transparent 65%)" }}
      />

      {/* head */}
      <div className="relative mb-5 flex items-center gap-3">
        <div className="flex">
          {[
            { l: "A", c: "bg-lime-bg" },
            { l: "R", c: "bg-[#7ddc8f]" },
            { l: "M", c: "bg-white" },
          ].map((a, i) => (
            <span
              key={a.l}
              className={`grid h-[38px] w-[38px] place-items-center rounded-full border-2 text-[13px] font-bold ${a.c} ${i ? "-ml-2.5" : ""}`}
              style={{ borderColor: INK, color: INK }}
            >
              {a.l}
            </span>
          ))}
        </div>
        <div>
          <b className="font-display block text-xl font-bold tracking-tight">Still have a question?</b>
          <small className="flex items-center gap-1.5 text-[13px] text-[#a9c6b2]">
            <span className="h-[7px] w-[7px] rounded-full bg-lime-bg" />
            Our team replies within 24 hours
          </small>
        </div>
      </div>

      {/* bubbles */}
      <div className="relative flex min-h-[132px] flex-col gap-2.5 text-sm leading-[1.45]">
        {step >= 1 && (
          <motion.div
            {...pop}
            className="max-w-[86%] self-end rounded-[18px] rounded-br-[5px] bg-lime-bg px-[15px] py-[11px] font-medium"
            style={{ color: INK }}
          >
            Not sure where to begin with our product...
          </motion.div>
        )}

        <AnimatePresence>
          {step === 2 && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, height: 0, paddingTop: 0, paddingBottom: 0 }}
              transition={{ duration: 0.3 }}
              className="flex gap-[5px] self-start rounded-[18px] rounded-bl-[5px] bg-white/10 px-4 py-[13px]"
              aria-label="Typing"
            >
              {[0, 0.15, 0.3].map((d) => (
                <motion.span
                  key={d}
                  className="h-1.5 w-1.5 rounded-full bg-[#cfe6d6]"
                  animate={{ y: [0, -5, 0, 0] }}
                  transition={{ duration: 1, times: [0, 0.4, 0.8, 1], repeat: Infinity, delay: d }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {step >= 3 && (
          <motion.div
            {...pop}
            className="max-w-[350px] self-start rounded-[18px] rounded-bl-[5px] bg-white/10 px-[15px] py-[11px]"
          >
            No worries. Tell us your goals and we&apos;ll map the best way forward.
          </motion.div>
        )}
      </div>

    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */
export default function FAQSection({
  eyebrow = "",
  title = "Frequently Asked",
  highlight = "",
  subheading = "Straight answers to the things most teams wonder about before we kick off a project together.",
  faqs = defaultFaqs,
  ctaLabel = "Discuss a Project",
  ctaHref = "/contact",
  bgColor = "",
  aside,
  plain = false,
}: FAQSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(faqs[0] ? 0 : null);
  const toggleFAQ = (index: number) =>
    setActiveIndex((prev) => (prev === index ? null : index));

  return (
    <section className={`relative section-gap ${bgColor}`}>
      <Container>
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-16">
          {/* ---------------- LEFT ---------------- */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">

            <Heading heading={title} subheading={subheading} centerHeading={false} preventGap={plain} />


            {!plain && (aside ?? (
              <>
                <ChatCard />
                <ActionButton slug={ctaHref} className="mt-6">{ctaLabel}</ActionButton>
              </>
            ))}
          </div>

          {/* ---------------- RIGHT: accordion ---------------- */}
          <div className="flex flex-col gap-3.5 lg:col-span-7">
            {faqs.map((faq, index) => {
              const isActive = activeIndex === index;
              const panelId = `faq-panel-${index}`;
              const btnId = `faq-btn-${index}`;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative"
                >
                  <div
                    className={`relative overflow-hidden rounded-3xl border transition-[background,border-color,transform,box-shadow] duration-[450ms] ${isActive
                      ? "border-lime-bg/70"
                      : "border-[#dfe7d9] bg-white"
                      }`}
                    style={
                      isActive
                        ? {
                          background: "linear-gradient(135deg, rgba(194,244,64,.14) 0%, #fff 60%)",
                          boxShadow: "0 24px 44px -30px rgba(54,127,35,.45)",
                        }
                        : undefined
                    }
                  >
                    {/* left accent bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 w-[5px] origin-top bg-lime-bg transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${isActive ? "scale-y-100" : "scale-y-0"
                        }`}
                    />
                    {/* soft glow */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-[60px] -top-20 h-[220px] w-[220px]"
                        style={{ background: "radial-gradient(circle, rgba(194,244,64,.35), transparent 65%)" }}
                      />
                    )}

                    <button
                      id={btnId}
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      className="relative flex w-full cursor-pointer items-center gap-3.5 rounded-3xl p-[18px] text-left outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-primary sm:gap-5 sm:px-[26px] sm:py-6"
                    >
                      {/* number */}
                      <span
                        className={`font-display grid h-10 w-10 shrink-0 place-items-center rounded-[14px] text-[17px] font-bold transition-all duration-[450ms] sm:h-[46px] sm:w-[46px] ${isActive
                          ? "-rotate-[8deg] scale-105 bg-lime-bg text-[#0e2216]"
                          : "bg-lime-bg/25 text-primary"
                          }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* question */}
                      <span className="font-display flex-1 text-lg font-semibold leading-[1.35] text-[#0e2216] sm:text-xl">
                        {faq.question}
                      </span>

                      {/* plus / minus */}
                      <span
                        aria-hidden="true"
                        className={`relative h-10 w-10 shrink-0 rounded-xl border-[1.5px] transition-all duration-[450ms] ${isActive
                          ? "rotate-180 border-lime-bg bg-lime-bg"
                          : "border-[#dfe7d9] group-hover:bg-lime-bg"
                          }`}
                      >
                        <span className="absolute left-1/2 top-1/2 h-0.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-[#0e2216]" />
                        <span
                          className={`absolute left-1/2 top-1/2 h-0.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-[#0e2216] transition-transform duration-[450ms] ${isActive ? "rotate-0" : "rotate-90"
                            }`}
                        />
                      </span>
                    </button>

                    {/* Closed answers stay in the page, so search engines and AI tools can read them */}
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      inert={!isActive}
                      className={`relative grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-[18px] pb-[22px] text-[15px] leading-[1.7] text-body sm:pb-7 sm:pl-[92px] sm:pr-[26px]">{rich(faq.answer)}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}