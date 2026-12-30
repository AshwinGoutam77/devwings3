"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Container from "../components/Container";
import Drawing from "../components/art/Drawing";
import type { Art } from "../components/art/kit";
import Heading from "../components/Heading";

type Link_ = { name: string; href: string };
export type SitemapGroup = { title: string; subtitle: string; links: Link_[] };


const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function SitemapGroups({ title, groups, arts }: { title: string; groups: SitemapGroup[]; /** One small drawing for each group */ arts: Art[] }) {
  return (
    <>
      <section className="section-gap relative overflow-hidden bg-surface">
        <Container>
          <div className="relative z-10">
            <Heading heading={title} />
            {/* Cards grid (3 columns) */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="gap-12 md:columns-2 lg:columns-3"
            >
              {groups.map((group, g) => {
                return (
                  <motion.div
                    key={group.title}
                    variants={cardVariants} 
                    className="relative mb-12 break-inside-avoid"
                  >
                    {/* Card header */}
                    <div className="relative z-10 flex items-center gap-4 border-b-[3px] border-primary pb-4">
                      <Drawing art={arts[g]} />
                      <div className="min-w-0">
                        <h3 className="card-title mb-0! text-xl!">
                          {group.title}
                        </h3>
                        <p className="mt-0.5 text-sm leading-snug text-muted">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Links */}
                    <ul className="relative z-10 mt-2">
                      {group.links.map((link, idx) => (
                        <motion.li
                          key={link.href}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.35, delay: idx * 0.04 }}
                          viewport={{ once: true }}
                          className="border-b border-[#d5dfd0]"
                        >
                          <Link
                            href={link.href}
                            className="group flex w-full items-center justify-between py-2.5 text-[15px] text-ink transition-colors duration-300 hover:text-primary"
                          >
                            <span>{link.name}</span>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1"
                              strokeWidth={2}
                            />
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Full-width Legal Banner */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col items-start justify-between gap-4 rounded-[28px] bg-[#e4f0dc] px-6 py-6 sm:px-9 md:flex-row md:items-center"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="h-[22px] w-[22px]" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="card-title mb-0! text-xl!">Legal & Policies</h3>
                  <p className="text-sm text-muted">Policies and terms</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {[
                  { name: "Privacy Policy", href: "/privacy-policy" },
                  { name: "Terms & Conditions", href: "/terms-and-conditions" },
                  { name: "XML Sitemap", href: "/sitemap.xml" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center gap-2 text-[15px] font-medium text-ink hover:text-primary transition-colors"
                  >
                    <span>{item.name}</span>
                    <ArrowRight
                      className="h-4 w-4 text-primary transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

    </>
  );
}