"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ActionButton } from "../components/ui/Button";
import Heading from "../components/Heading";

// Match these to your Header container
const HEADER_MAX = "1540px"; // header max-width
const HEADER_PAD = "10px"; // header inner left padding (logo inset). Use "0px" to align with the white box edge
const SCROLLBAR = "0px"; // set to "17px" if it sits slightly off on Windows

interface FounderProps {
  heading?: string;
  subHeading?: string;
}

const POINTS = [
  {
    title: "Senior Engineers Stay Involved",
    text: "The senior engineer who scopes your project stays with it through technical planning.",
  },
  {
    title: "Business First, Technology Second",
    text: "Technology choices based on your goals, existing systems and where you're heading next.",
  },
  {
    title: "Talk to the People Who Build",
    text: "Clear, direct communication with the engineers responsible for your product.",
  },
];

const Founder = ({
  heading = "We Ask Before We Build. We Stay After We Deliver.",
  subHeading = "We understand your goals, users and current systems before we recommend anything. After launch, we keep supporting and improving what we built.",
}: FounderProps) => {
  const words = heading.trim().split(/\s+/);
  const highlightCount = Math.min(2, words.length - 1);
  const normalHeading = words.slice(0, -highlightCount).join(" ");
  const highlightedHeading = words.slice(-highlightCount).join(" ");

  return (
    <section
      className="relative grid w-full overflow-hidden bg-white lg:grid-cols-[61%_39%]"
      style={
        {
          "--header-max": HEADER_MAX,
          "--header-pad": HEADER_PAD,
          "--scrollbar": SCROLLBAR,
        } as CSSProperties
      }
    >
      {/* LEFT: CONTENT (left edge aligned with the header) */}
      <div
        className="
          relative flex flex-col justify-center
          bg-white px-6 section-gap-top section-gap-bottom
          sm:px-10
          lg:pl-[max(40px,calc((100vw-var(--scrollbar)-var(--header-max))/2+var(--header-pad)))]
          lg:pr-[42px]
          xl:pr-[50px]
        "
      >
        <div className="w-full max-w-[1050px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <Heading heading={`${normalHeading} ${highlightedHeading}`} subheading={subHeading} centerHeading={false} />

          </motion.div>

          <div className="mt-9 grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-0 lg:mt-11">
            {POINTS.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="min-w-0 sm:border-l sm:border-[#e1e8df] sm:px-5 sm:first:border-l-0 sm:first:pl-0 lg:px-6 lg:first:pl-0"
              >
                <span className="mb-3 inline-flex rounded bg-[#eef7df] px-3 py-1 font-display text-sm font-extrabold leading-5 text-[#172519]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="relative card-title">{point.title}</h3>
                <p className="card-description">{point.text}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-8 lg:mt-9"
          >
            <ActionButton slug="/about" className="w-fit">
              More About Devwings
            </ActionButton>
          </motion.div>
        </div>
      </div>

      {/* RIGHT: FOUNDER IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: 35 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative isolate min-h-[480px] overflow-hidden bg-[#0c3020] lg:[clip-path:polygon(13%_0,100%_0,100%_100%,0_100%)]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Same markup as the shared founder section. */}
        <img
          src="/images/prafull-linkedin.jpeg"
          alt="Prafull Gupta, Founder of Devwings"
          title="Prafull Gupta, Founder of Devwings"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#061f14]" />

        <div className="absolute bottom-0 right-0 z-10 w-full px-7 pb-10 pt-20 text-white sm:px-10 sm:pb-8 lg:w-[88%] lg:px-10 ">
          <div className="flex items-center gap-3">
            <h3 className="font-display text-[23px] font-bold tracking-tight sm:text-[25px]">
              Prafull Gupta
            </h3>
            <Link
              href="https://www.linkedin.com/in/prafullgupta-devwings/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Prafull Gupta on LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0A63BC] text-white transition-colors hover:bg-white hover:text-[#0A63BC]"
            >
              <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3 0-3-1.85-3s-2.13 1.45-2.13 2.9V21H10V9Z" />
              </svg>
            </Link>
          </div>

          <p className="mt-1 text-[14px] text-white/80">Founder, Devwings</p>

          <div className="my-4 h-[2px] w-full max-w-[340px] bg-[#b9f324]" />

          <p className="text-[13px] leading-[1.6] text-white/80">
            18+ years in software development.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Founder;
