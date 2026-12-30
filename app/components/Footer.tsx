"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { motion, Variants } from "framer-motion";
import Container from "./Container";
import { ActionButton } from "./ui/Button";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

/* One consistent outline icon set (inline SVG, same stroke + size) */
const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const socials = [
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/company/devwings",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </svg>
    ),
  },
  {
    title: "X",
    href: "https://twitter.com/devwingsdigital",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 1200 1226.37"
        fill="currentColor"
        aria-hidden="true"
        className="x-svg"
      >
        <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z" />
      </svg>
    ),
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/devwings_digital/",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5v.01" />
      </svg>
    ),
  },
  {
    title: "Facebook",
    href: "https://www.facebook.com/devwings.digital/",
    icon: (
      <svg {...iconProps} aria-hidden="true">
        <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
      </svg>
    ),
  },
];

const footerHeading = "font-display text-xl font-bold tracking-tight text-white";

/* Columns, names and order follow the navigation document of 2026-12-29. */
const columns = [
  {
    title: "Services",
    links: [
      { label: "Product Engineering", href: "/product-engineering" },
      { label: "Digital Experience Systems", href: "/digital-experience" },
      { label: "SEO & Performance Growth", href: "/seo-performance-growth" },
      { label: "AI & Automation Systems", href: "/ai-automation" },
      { label: "Custom Software Development", href: "/services/custom-software" },
      { label: "SaaS & MVP Development", href: "/services/saas-development" },
      { label: "Mobile App Development", href: "/services/mobile-apps" },
      { label: "Website & Ecommerce Development", href: "/services/websites" },
      { label: "Project Recovery & Takeover", href: "/services/project-recovery" },
      { label: "Support & Maintenance", href: "/services/maintenance-support" },
      { label: "All Services →", href: "/services" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Business Portals & Platforms", href: "/solutions/business-portals" },
      { label: "System Integration", href: "/solutions/system-integration" },
      { label: "Legacy Modernization", href: "/solutions/legacy-modernization" },
      { label: "All Solutions →", href: "/solutions" },
    ],
  },
  {
    title: "Who We Help",
    links: [
      { label: "Startups & Founders", href: "/startups-founders" },
      { label: "Businesses & Brands", href: "/businesses-brands" },
      { label: "Scale-ups & Enterprise", href: "/scale-ups-enterprise" },
      { label: "Agencies & Studios", href: "/agencies-studios" },
      { label: "Industries →", href: "/industries" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Our Work", href: "/work" },
      { label: "Our Process", href: "/process" },
      { label: "Engagement Models", href: "/engagement-models" },
      { label: "Pricing & Investment", href: "/pricing" },
      { label: "Technology", href: "/technology" },
      { label: "Platforms", href: "/services#platforms" },
      { label: "Where We Work", href: "/where-we-work" },
    ],
  },
  {
    title: "Intelligence",
    links: [
      { label: "Devwings Intelligence", href: "/intelligence" },
      { label: "Digital Presence Intelligence", href: "/intelligence/digital-presence" },
      { label: "AI Opportunity Intelligence", href: "/intelligence/ai-opportunity" },
      { label: "Product Investment Intelligence", href: "/intelligence/product-investment" },
    ],
  },
  {
    title: "Company & Insights",
    links: [
      { label: "About Devwings", href: "/about" },
      { label: "Insights", href: "/insights" },
      { label: "Resources", href: "/resources" },
      { label: "FAQ", href: "/faq" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const LONG_NAMES = ["Services", "Solutions", "Intelligence"];

/** Big plain wordmark. It brightens softly while the pointer is over it. */
function DevwingsWordmark() {
  return (
    <div aria-hidden="true" className="group w-full select-none">
      <svg viewBox="0 0 1900 220" preserveAspectRatio="none" className="block h-[60px] w-full sm:h-[120px] md:h-[106px] lg:h-[165px]">
        <text
          x={950}
          y={208}
          textLength={1880}
          lengthAdjust="spacingAndGlyphs"
          textAnchor="middle"
          fontSize={275}
          fontWeight={800}
          className="font-display fill-[#1f4b31] transition-[fill] duration-500 ease-out group-hover:fill-lime-bg"
        >
          DEVWINGS
        </text>
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0a2414] text-white/80 section-gap-top">
      <Container classes="relative z-10">
        {/* Top pitch bar */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-8 lg:flex-row lg:items-center lg:gap-10"
        >
          <h3 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-3xl lg:text-[1.9rem]">
            Have a product in mind? Let&apos;s build it,
            <span className="block font-normal text-lime-bg">
              launch it, and grow it together.
            </span>
          </h3>
          <div className="flex w-full flex-wrap items-center gap-6 sm:gap-8 lg:w-auto lg:flex-nowrap">
            <div className="flex flex-col gap-1 text-left lg:text-right">
              <span className="text-xs text-white/55">
                Prefer email? We reply within 24 hours on working days.
              </span>
              <Link
                href="mailto:info@devwings.com"
                className="font-display w-fit bg-gradient-to-r from-lime-bg to-lime-bg bg-[length:0%_2px] bg-no-repeat bg-left-bottom pb-0.5 text-lg font-semibold tracking-tight text-white transition-[background-size] duration-300 hover:bg-[length:100%_2px] hover:text-lime-bg sm:text-xl lg:ml-auto"
              >
                info@devwings.com
              </Link>
            </div>
            <ActionButton slug="/contact" className="shrink-0">
              Discuss a Project
            </ActionButton>
          </div>
        </motion.div>

        {/* Brand row: who we are at the left, how to reach us at the right */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="grid items-start gap-x-10 gap-y-6 border-b border-white/15 py-9 md:grid-cols-2 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-x-14"
        >
          <div>
            <img
              src="/images/devwings-logo-white.png"
              alt="Devwings"
              title="Devwings"
              width={190}
              height={63}
              className="mb-4 h-auto w-36 sm:w-40"
            />
            <p className="font-display text-lg font-bold leading-snug text-lime-bg xl:whitespace-nowrap">We listen. We build. We stay.</p>
          </div>
          <p className="max-w-[560px] leading-[1.6] text-white/75">
            A technology and digital product partner bringing business understanding,
            thoughtful design and engineering together to build, improve and grow
            digital experiences.
          </p>
          <div className="md:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-2.5 md:flex-row md:gap-x-7 lg:flex-col">
              <Link
                href="mailto:info@devwings.com"
                className="flex items-center gap-2.5 text-white/85 transition-colors hover:text-lime-bg xl:whitespace-nowrap"
              >
                <Mail className="h-4 w-4 shrink-0 text-lime-bg" strokeWidth={1.8} />
                <span className="break-all xl:break-normal">info@devwings.com</span>
              </Link>
              <Link
                href="tel:+918619410788"
                className="flex items-center gap-2.5 text-white/85 transition-colors hover:text-lime-bg xl:whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0 text-lime-bg" strokeWidth={1.8} />
                <span>+91 861 941 0788</span>
              </Link>
              <div className="flex items-center gap-2.5 text-white/85 xl:whitespace-nowrap">
                <MapPin className="h-4 w-4 shrink-0 text-lime-bg" strokeWidth={1.8} />
                <span>Jaipur, India</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4">
              {socials.map((s) => (
                <Link
                  key={s.title}
                  href={s.href}
                  title={s.title}
                  aria-label={`Devwings on ${s.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 transition-colors duration-200 hover:text-lime-bg [&_svg]:h-5 [&_svg]:w-5"
                >
                  {s.icon}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>

        {/*
          Link columns:
          - mobile: 1 column
          - sm (640+): 2 columns
          - md (768+): 3 columns x 2 rows
          - xl (1280+): all six in one row with vertical dividers.
            On small laptops only the columns with the longest names may break a line
        */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-x-8 gap-y-10 pt-10 sm:grid-cols-2 md:grid-cols-3 xl:flex xl:items-stretch xl:justify-between xl:gap-2.5"
        >
          {/* Link columns */}
          {columns.map((col, i) => (
            <div key={col.title} className="contents">
              <div
                className={`hidden w-px shrink-0 bg-white/5 ${i ? "xl:block" : ""}`}
                aria-hidden="true"
              />
              <motion.div variants={fadeUp} className={`flex min-w-0 flex-col gap-3.5 ${LONG_NAMES.includes(col.title) ? "" : "xl:shrink-0"}`}>
                <h5 className={footerHeading}>{col.title}</h5>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block text-[15px] leading-snug text-white/75 transition-colors duration-200 hover:text-lime-bg"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </motion.div>

        {/* Edge-to-edge wordmark inside container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 w-full select-none"
        >
          <DevwingsWordmark />
        </motion.div>

        {/* Bottom bar (plain div: the outer Container already adds side padding). The extra space keeps its links clear of the "back to top" button. */}
        <div className="relative z-10 flex flex-col items-center justify-between gap-x-5 gap-y-3 border-t border-white/20 bg-[#0a2414] pt-5 pb-20 text-[13px] sm:pb-5 lg:flex-row lg:pr-14 min-[1700px]:pr-0">
          <p className="text-center text-white/75 lg:text-left">
            &copy; {new Date().getFullYear()} Devwings. All rights reserved.
          </p>
          <p className="text-center text-white/75">We ask before we build. We stay after we deliver.</p>
          <nav className="flex items-center gap-4">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms & Conditions", href: "/terms-and-conditions" },
              { label: "Sitemap", href: "/sitemap" },
            ].map((l, k) => (
              <span key={l.href} className="flex items-center gap-4">
                {k > 0 && <span aria-hidden className="h-3.5 w-px bg-white/25" />}
                <Link
                  href={l.href}
                  className="text-white/75 transition-colors duration-200 hover:text-lime-bg"
                >
                  {l.label}
                </Link>
              </span>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
