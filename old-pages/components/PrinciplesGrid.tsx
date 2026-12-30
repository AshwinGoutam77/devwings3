"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Layers,
  BrainCircuit,
  Gauge,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Container from "./Container";
import Heading from "./Heading";

interface PrincipleItem {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

const principles: PrincipleItem[] = [
  {
    id: 1,
    title: "Structure Before Speed",
    description:
      "Strong systems begin with strong foundations. Architecture decisions are made before development accelerates.",
    icon: Compass,
  },
  {
    id: 2,
    title: "Clean Architecture",
    description:
      "Platforms should remain maintainable as they grow. Clear separation of responsibilities simplifies future changes.",
    icon: Layers,
  },
  {
    id: 3,
    title: "AI-Ready Systems",
    description:
      "Systems are designed so AI and automation can be introduced without structural rework as business needs evolve.",
    icon: BrainCircuit,
  },
  {
    id: 4,
    title: "Performance As Standard",
    description:
      "Speed, stability, and reliability are built into the architecture, not treated as later optimization tasks.",
    icon: Gauge,
  },
  {
    id: 5,
    title: "Security-First Mindset",
    description:
      "Security is designed into the architecture from day one, protecting systems as they continue to evolve.",
    icon: ShieldCheck,
  },
];

export default function PrinciplesGrid() {
  return (
    <section className="section-gap w-full overflow-hidden bg-surface">
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          {/* ================= LEFT ================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between"
          >
            <div>
              <Heading
                centerHeading={false}
                heading="Technology Philosophy"
                subheading="We build technology with a long-term perspective combining solid engineering principles, modern practices, and future-ready thinking to create platforms that last."
              />
            </div>

            {/* Image */}
            <div className="relative min-h-65 sm:min-h-[420px] lg:min-h-65 flex-1 overflow-hidden rounded-2xl">
              <img
                src="/images/technology-philosophy.webp"
                alt="Modern curved architecture"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* ================= RIGHT: 3 + 2 cards ================= */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-6">
            {principles.map((item, index) => {
              const Icon = item.icon;
              // first three cards share the row in thirds, last two in halves
              const span = index < 3 ? "sm:col-span-2" : "sm:col-span-3";

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative rounded-2xl bg-white p-6 shadow-[0_0_0_1px_#e2e8df] transition-shadow duration-300 hover:shadow-[0_0_0_1px_#e2e8df,0_24px_46px_-26px_rgba(16,36,26,0.5)] ${span}`}
                >
                  {/* Number */}
                  <span className="absolute right-6 top-6 text-sm font-semibold text-gray-400">
                    {String(item.id).padStart(2, "0")}
                  </span>

                  {/* Icon */}
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-[22px] w-[22px]" strokeWidth={1.8} />
                  </span>

                  {/* Title */}
                  <h3 className="card-title mt-5">{item.title}</h3>

                  <p className="card-description">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}