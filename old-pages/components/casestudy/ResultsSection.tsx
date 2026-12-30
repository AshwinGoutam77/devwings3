import React from "react";
import { Monitor, Search, Gauge, BarChart2, type LucideIcon } from "lucide-react";

// Several of the original .webp icons are missing from /public, so use one consistent icon set.
const RESULT_ICONS: Record<string, LucideIcon> = {
  "/icons/monitar.webp": Monitor,
  "/icons/searchs.webp": Search,
  "/icons/performance.webp": Gauge,
  "/icons/growth.webp": BarChart2,
};
const ResultIcon = ({ src }: { src: string }) => {
  const Icon = RESULT_ICONS[src] ?? BarChart2;
  return <Icon className="w-8 h-8 text-primary" strokeWidth={1.6} aria-hidden="true" />;
};
import Container from "../Container";
import Heading from "../Heading";

// --- Types ---
export interface CardData {
  icon: string;
  title: string;
  description: string;
}

export interface MetricData {
  value: string;
  label: string;
}

export interface ResultsSectionProps {
  sectionTag?: string;
  title?: string;
  introText?: string;
}

// --- Data extracted strictly from your original input ---
const leftCards: CardData[] = [
  {
    icon: "/icons/monitar.webp",
    title: "A Stronger Digital Presence",
    description: "A modern website that better represents the Big Bang brand.",
  },
  {
    icon: "/icons/searchs.webp",
    title: "Improved Organic Visibility",
    description:
      "The migration preserved search visibility while strengthening the site's technical SEO foundation.",
  },
];

const rightCards: CardData[] = [
  {
    icon: "/icons/performance.webp",
    title: "5× Faster Page Speed",
    description:
      "Improved performance created a faster and more reliable browsing experience.",
  },
  {
    icon: "/icons/growth.webp",
    title: "Built For Future Growth",
    description:
      "A scalable platform that's ready for new content, features, and continued business growth.",
  },
];

const centerMetrics: MetricData[] = [
  { value: "5×", label: "FASTER PAGE SPEED" },
  { value: "+20%", label: "LEAD CONVERSION" },
];

export const ResultsSection: React.FC<ResultsSectionProps> = ({
  title = "The Results",
  introText = "The new platform delivered measurable improvements across performance, usability, and lead generation while providing a stronger foundation for future growth.",
}) => {
  return (
    <section className="section-gap bg-background-light">
      <Container>
        <div className="xl:hidden block">
          <Heading heading={title} centerHeading={false} subheading={introText} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

          {/* Left Column: Heading + Intro + 2 Cards */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="xl:block hidden">
              <Heading heading={title} centerHeading={false} subheading={introText} />

            </div>

            <div className="space-y-4">
              {leftCards.map((card, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-card border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex items-start space-x-10 lg:flex-col sm:flex-row flex-col gap-y-4"
                >
                  <div className="p-3 bg-primary/10 rounded-xl flex-shrink-0 w-16 h-16 flex items-center justify-center ">
                    <ResultIcon src={card.icon} />
                  </div>
                  <div>
                    <h3 className="text-xl  font-semibold text-slate-900 mb-1">
                      {card.title}
                    </h3>
                    <p className=" leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center Column: Hero Big Metrics */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-10 py-6 relative">
            {/* Background Decorative Orbit Circle */}
            <div className="absolute w-[340px] h-[340px] rounded-full border border-pink-200/50 -z-10 pointer-events-none top-2">
              <div className="absolute top-10 right-6 w-3 h-3 bg-purple-400 rounded-full blur-[1px]" />
            </div>

            {centerMetrics.map((metric, index) => (
              <div key={index} className="text-center">
                <span className="text-7xl md:text-8xl  font-light highlight block leading-none">
                  {metric.value}
                </span>

                <div className="mt-3">
                  <span className="font-bold tracking-widest highlight uppercase  block ">
                    {metric.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: 2 Cards */}
          <div className="lg:col-span-4 space-y-4 flex flex-col justify-center">
            {rightCards.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-card border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] flex items-start space-x-10 lg:flex-col sm:flex-row flex-col gap-y-4"
              >
                <div className="p-3 bg-primary/10 rounded-xl flex-shrink-0 w-16 h-16 flex items-center justify-center ">
                  <ResultIcon src={card.icon} />
                </div>
                <div>
                  <h3 className="text-xl  font-semibold text-slate-900 mb-1">
                    {card.title}
                  </h3>
                  <p className=" leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
};

export default ResultsSection;