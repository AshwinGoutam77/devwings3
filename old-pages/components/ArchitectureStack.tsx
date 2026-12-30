import React from "react";
import { Code2, Layers, Settings, CircleCheck, Zap, ShieldCheck } from "lucide-react";

/* Isometric slab: top face rhombus + visible thickness, drawn in one SVG */
export function Slab({ y, dark = false, shadow = false }: { y: number; dark?: boolean; shadow?: boolean }) {
  const w = 300, h = 150, t = 16, cx = 170, r = 22;
  const top = `M${cx} ${y} Q${cx + r} ${y + r / 2} ${cx + r * 1.6} ${y + r * 0.8} L${cx + w / 2 - r * 1.6} ${y + h / 2 - r * 0.8} Q${cx + w / 2} ${y + h / 2} ${cx + w / 2 - r * 1.6} ${y + h / 2 + r * 0.8} L${cx + r * 1.6} ${y + h - r * 0.8} Q${cx} ${y + h} ${cx - r * 1.6} ${y + h - r * 0.8} L${cx - w / 2 + r * 1.6} ${y + h / 2 + r * 0.8} Q${cx - w / 2} ${y + h / 2} ${cx - w / 2 + r * 1.6} ${y + h / 2 - r * 0.8} L${cx - r * 1.6} ${y + r * 0.8} Q${cx - r} ${y + r / 2} ${cx} ${y} Z`;
  const side = `M${cx - w / 2 + r * 0.6} ${y + h / 2 + r * 0.3} L${cx - r * 1.6} ${y + h - r * 0.8} Q${cx} ${y + h} ${cx + r * 1.6} ${y + h - r * 0.8} L${cx + w / 2 - r * 0.6} ${y + h / 2 + r * 0.3} L${cx + w / 2 - r * 0.6} ${y + h / 2 + r * 0.3 + t} L${cx + r * 1.6} ${y + h - r * 0.8 + t} Q${cx} ${y + h + t} ${cx - r * 1.6} ${y + h - r * 0.8 + t} L${cx - w / 2 + r * 0.6} ${y + h / 2 + r * 0.3 + t} Z`;
  return (
    <g>
      {/* {shadow && <ellipse cx={cx} cy={y + h + t + 14} rx={w / 2.3} ry={22} fill={dark ? "#1f5a24" : "#9cc98a"} opacity={dark ? 0.28 : 0.18} filter="url(#as-blur)" />} */}
      <path d={side} fill={dark ? "url(#as-side-dark)" : "url(#as-side)"} className="svg-path-line"/>
      <path d={top} fill={dark ? "url(#as-top-dark)" : "url(#as-top)"} stroke={dark ? "#4f9a35" : "#ffffff"} strokeWidth="1.5" />
    </g>
  );
}

const OUTCOMES = [
  { icon: CircleCheck, label: "Aligned to business needs" },
  { icon: Layers, label: "Built for scalability" },
  { icon: Zap, label: "High performance" },
  { icon: ShieldCheck, label: "Easy to maintain and evolve" },
];

export default function ArchitectureStack() {
  return (
    <div className="flex flex-col items-center gap-0 sm:flex-row sm:items-center sm:justify-center xl:gap-10">
      {/* stack */}
      <div className="relative w-[300px] shrink-0 ">
        <svg viewBox="0 0 310 480" className="block w-full" aria-hidden="true">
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
          { top: "15.5%", icon: Code2, title: "Technology", sub: "Selection", dark: false },
          { top: "43.5%", icon: Layers, title: "Architecture", sub: "(The Foundation)", dark: true },
          { top: "71.5%", icon: Settings, title: "Implementation", sub: "& Scale", dark: false },
        ].map(({ top, icon: Icon, title, sub, dark }) => (
          <div key={title} className="absolute left-1/2 flex -translate-x-1/2 items-center gap-3" style={{ top }}>
            <Icon className={dark ? "h-7 w-7 text-lime-bg" : "h-7 w-7 text-primary"} strokeWidth={1.7} />
            <p className={`font-display text-[15px] font-semibold leading-tight ${dark ? "text-white" : "text-ink"}`}>
              {title}
              <span className={`block text-[13px] font-medium ${dark ? "text-white/75" : "text-[color:var(--color-muted)]"}`}>{sub}</span>
            </p>
          </div>
        ))}
      </div>

      {/* outcomes */}
      <ul className="relative flex flex-col gap-4 pl-6 before:absolute before:left-0 before:top-5 before:bottom-5 before:w-px before:bg-primary/40">
        {OUTCOMES.map(({ icon: Icon, label }) => (
          <li key={label} className="relative flex items-center gap-3 before:absolute before:-left-6 before:top-1/2 before:h-px before:w-5 before:bg-primary/40 after:absolute after:-left-[3px] after:top-1/2 after:h-1.5 after:w-1.5 after:-translate-y-1/2 after:translate-x-[17px] after:rounded-full after:bg-primary">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#eaf4e2] text-primary">
              <Icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <span className="max-w-[9.5rem] text-[15px] font-medium leading-snug text-ink">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
