import React from "react";
import { Rocket, Handshake, Layers, type LucideIcon } from "lucide-react";

const STAT_ICONS: LucideIcon[] = [Rocket, Handshake, Layers];
import Container from "../Container";
import Heading from "../Heading";

export interface StatItem {
  number: string;
  label: string;
  icon: string;
  gradientText: string;
  badgeBg: string;
  badgeBorder: string;
  podiumGlow: string;
}

const stats: StatItem[] = [
  {
    number: "200+",
    label: "Digital Solutions Delivered",
    icon: "/icons/rocket.webp",
    gradientText: "from-primary to-[#4f9a35]",
    badgeBg: "bg-primary/5",
    badgeBorder: "border-primary/15",
    podiumGlow: "shadow-primary/20 bg-primary/10",
  },
  {
    number: "80+",
    label: "Client Partnerships",
    icon: "/icons/hand-shake.webp",
    gradientText: "from-indigo-600 to-purple-600",
    badgeBg: "bg-indigo-50/80",
    badgeBorder: "border-indigo-100",
    podiumGlow: "shadow-indigo-500/20 bg-indigo-500/10",
  },
  {
    number: "50+",
    label: "Platform Transformations",
    icon: "/icons/layers-scale.webp",
    gradientText: "from-blue-600 to-indigo-600",
    badgeBg: "bg-blue-50/80",
    badgeBorder: "border-blue-100",
    podiumGlow: "shadow-blue-500/20 bg-blue-500/10",
  },
];

export const WhyChooseDevwings: React.FC = () => {
  return (
    <section className="relative  section-gap bg-white overflow-hidden">
      <Container classes="relative z-0">
        <Heading heading="Why Businesses Choose <span class='highlight'>Devwings</span>" subheading="Years of building products across different industries have shaped the way we approach every project." />
        <div className="relative max-w-5xl mx-auto mt-10 sm:block hidden">
          <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 pointer-events-none hidden md:block">
            <svg className="w-full h-32 overflow-visible" viewBox="0 0 800 100" fill="none">
              <path
                d="M 130 50 C 260 110, 270 10, 400 50 C 530 90, 540 10, 670 50"
                stroke="url(#line-gradient)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-60"
              />
              <defs>
                <linearGradient id="line-gradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#367f23" />
                  <stop offset="50%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-end">
            {stats.map((stat, idx) => (
              <div key={idx} className="relative flex flex-col items-center group z-0 bg-transparent ">

                {/* <div className="absolute w-full h-full bg-amber-300/10 max-w-[260px]  z-0"></div> */}
                {/* Floating Glass Card */}
                <div className="relative w-full max-w-[260px] bg-transparent backdrop-blur-xs border border-[#eef6e9]  rounded-3xl p-8 pt-10 shadow-[0_-1px_7px_#eef6e9] transition-all duration-300 hover:-translate-y-2 z-10 flex flex-col items-center min-h-75 justify-center">

                  {/* Floating Icon Badge */}
                  <div className={`absolute -top-6 w-16 h-16 rounded-xl bg-[#eef6e9] backdrop-blur-md flex items-center justify-center shadow-sm`}>
                    {(() => { const Icon = STAT_ICONS[idx % STAT_ICONS.length]; return <Icon className="w-8 h-8 text-primary" strokeWidth={1.6} aria-hidden="true" />; })()}
                  </div>


                  <div className={`text-4xl sm:text-5xl  font-semibold  mb-3 tracking-tight`}>
                    <span className="highlight">
                      {stat.number}
                    </span>
                  </div>

                  {/* Label */}
                  <div className="text-xs sm:text-sm font-semibold text-slate-800 text-center leading-snug px-2">
                    {stat.label}
                  </div>
                </div>

                {/* 3D Pedestal Base Element */}
                <div className="relative w-full max-w-[280px] -mt-6 z-0 flex flex-col items-center">
                  {/* Top Layer Disk */}
                  <div className="w-[85%] h-5 invisible bg-gradient-to-b from-slate-100 to-slate-200/80 rounded-full border border-white/80 shadow-inner" />

                  {/* Bottom Tier Base */}
                  <div className="w-full  h-8 -mt-2 bg-gradient-to-b from-slate-100/90 via-slate-200/50 to-slate-100/30 rounded-[100%] border border-slate-200/60 shadow-md relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/40 blur-xs" />
                  </div>

                  {/* Colored Bottom Glow */}
                  <div className={`absolute bottom-0 w-[90%] h-4 rounded-full blur-md ${stat.podiumGlow}`} />
                </div>

              </div>
            ))}
          </div>
        </div>


        <div className="space-y-3 divide-y divide-slate-200 sm:hidden block">
          {
            stats.map((stat, idx) => (
              <div key={idx} className="flex justify-start items-center gap-5 pb-4 last:pb-0">
                <div className="flex items-center justify-center">
                  {(() => { const Icon = STAT_ICONS[idx % STAT_ICONS.length]; return <Icon className="w-8 h-8 text-primary" strokeWidth={1.6} aria-hidden="true" />; })()}
                </div>
                <div className="text-base font-semibold space-y-2">
                  <h3 className="text-3xl highlight">
                    {stat.number}
                  </h3>
                  <p>
                    {stat.label}
                  </p>
                </div>
               

              </div>
            ))
          }
        </div>

        {/* Footer Subtext */}
        <p className="max-w-lg mx-auto mt-16 font-medium text-center">
          From startups to established businesses, we help teams build digital products that continue to perform long after launch.
        </p>
      </Container>
    </section>
  );
};

export default WhyChooseDevwings;