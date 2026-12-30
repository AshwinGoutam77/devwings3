import type { ComponentType, CSSProperties, ReactNode } from "react";

export type IllustrationProps = { className?: string; title?: string };
export type Illustration = ComponentType<IllustrationProps>;

/*
 * Every green in these illustrations comes from the --color-primary theme
 * variable (#367f23). Lighter and darker shades are blended from it with
 * color-mix(), so changing the variable recolours all the artwork.
 */
const P = "var(--color-primary)";
const tint = (pct: number) => `color-mix(in srgb, ${P} ${pct}%, #fff)`;
const shade = (pct: number) => `color-mix(in srgb, ${P} ${pct}%, #000)`;

const C = {
  primary: P,
  dark: shade(80), // ~#2b661c
  mid: tint(70), // ~#6ea35f
  light: tint(25), // ~#cbe0c4
  dash: tint(32), // ~#bcd6b4
  faint: tint(10), // ~#edf5ea
};

const line: CSSProperties = {
  fill: "none",
  stroke: C.primary,
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const S = {
  w: { fill: "#fff", stroke: "#e4e4e7" },
  f: { fill: C.faint },
  l: { fill: C.light },
  m: { fill: C.mid },
  d: { fill: C.primary },
  k: { fill: C.dark },
  hi: { fill: "#fff" },
  o: { fill: "#fff", stroke: C.primary, strokeWidth: 4 },
  s: line,
  ws: { ...line, stroke: "#fff", strokeWidth: 3.5 },
  dash: { ...line, stroke: C.dash, strokeWidth: 1.2, strokeDasharray: "4 5" },
  ring: { ...line, stroke: C.light, strokeWidth: 8 },
  arc: { ...line, strokeWidth: 8, strokeLinecap: "butt" },
  text: { fill: "#fff", fontFamily: "Inter, system-ui, sans-serif", fontWeight: 700, fontSize: 13 },
} satisfies Record<string, CSSProperties>;

const ICONS = {
  bars: "M4 4v16h16M9 16v-5M13 16V8M17 16v-7",
  card: "M3 6h18v12H3zM7 11h10M7 15h6",
  check: "M12 3a9 9 0 100 18 9 9 0 000-18zM8 12l3 3 5-6",
  cloud: "M7 19a5 5 0 010-10 6 6 0 0111-1 5.5 5.5 0 01-1 11z",
  code: "M9 7l-5 5 5 5M15 7l5 5-5 5",
  db: "M5 7c0-4 14-4 14 0s-14 4-14 0v10c0 4 14 4 14 0V7",
  list: "M5 9h14M5 15h9",
  plus: "M12 5v14M5 12h14",
  ring: "M12 6a6 6 0 100 12 6 6 0 000-12zM12 11v2",
  sync: "M5 11a7 7 0 0112-5l2 2M19 3v5h-5M19 13a7 7 0 01-12 5l-2-2M5 21v-5h5",
  target: "M12 6a6 6 0 100 12 6 6 0 000-12zM12 2v4M12 18v4M2 12h4M18 12h4",
  user: "M12 4a4 4 0 100 8 4 4 0 000-8zM5 20c1-7 13-7 14 0",
} as const;

function Icon({ name, x, y, size }: { name: keyof typeof ICONS; x: number; y: number; size: number }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" overflow="visible">
      <path d={ICONS[name]} style={{ ...line, strokeWidth: 1.8 }} />
    </svg>
  );
}

function Frame({ className, title, children }: IllustrationProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 340 140"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label={title}
      className={className}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}

export const CustomSoftwareDevelopmentIllustration = ({ className, title }: IllustrationProps) => (
  <Frame className={className} title={title}>
    <rect x="80" y="20" width="180" height="104" rx="8" style={S.d} />
    <circle cx="91" cy="30" r="2.5" style={S.hi} />
    <circle cx="100" cy="30" r="2.5" style={S.hi} />
    <circle cx="109" cy="30" r="2.5" style={S.hi} />
    <rect x="90" y="44" width="28" height="60" rx="3" style={S.k} />
    <rect x="95" y="52" width="18" height="4" rx="2" style={S.m} />
    <rect x="95" y="61" width="14" height="4" rx="2" style={S.m} />
    <rect x="95" y="70" width="18" height="4" rx="2" style={S.m} />
    <rect x="130" y="52" width="52" height="4" rx="2" style={S.m} />
    <rect x="130" y="64" width="88" height="4" rx="2" style={S.m} />
    <rect x="130" y="76" width="68" height="4" rx="2" style={S.m} />
    <rect x="130" y="88" width="48" height="4" rx="2" style={S.m} />
    <rect x="130" y="100" width="36" height="4" rx="2" style={S.m} />
    <rect x="130" y="52" width="52" height="4" rx="2" style={S.hi} />
    <rect x="58" y="72" width="44" height="44" rx="8" style={S.w} />
    <Icon name="code" x={70} y={84} size={20} />
    <rect x="244" y="30" width="38" height="38" rx="8" style={S.w} />
    <Icon name="target" x={253} y={39} size={20} />
    <rect x="255" y="80" width="30" height="30" rx="8" style={S.f} />
    <Icon name="ring" x={260} y={85} size={20} />
  </Frame>
);

export const WebApplicationDevelopmentIllustration = ({ className, title }: IllustrationProps) => (
  <Frame className={className} title={title}>
    <rect x="70" y="16" width="194" height="108" rx="6" style={S.w} />
    <circle cx="81" cy="26" r="2.5" style={S.l} />
    <circle cx="90" cy="26" r="2.5" style={S.l} />
    <circle cx="99" cy="26" r="2.5" style={S.l} />
    <rect x="112" y="22" width="68" height="8" rx="4" style={S.f} />
    <rect x="80" y="44" width="40" height="70" rx="6" style={S.f} />
    <rect x="87" y="54" width="26" height="4" rx="2" style={S.l} />
    <rect x="87" y="63" width="20" height="4" rx="2" style={S.l} />
    <rect x="87" y="72" width="22" height="4" rx="2" style={S.l} />
    <rect x="87" y="81" width="16" height="4" rx="2" style={S.l} />
    <rect x="130" y="44" width="124" height="40" rx="6" style={S.f} />
    <circle cx="152" cy="64" r="8" style={S.m} />
    <path d="M168 74l16-18 10 11 8-7 16 14z" style={S.m} />
    <rect x="130" y="92" width="58" height="22" rx="4" style={S.w} />
    <rect x="137" y="97" width="28" height="4" rx="2" style={S.l} />
    <rect x="137" y="106" width="20" height="4" rx="2" style={S.l} />
    <rect x="196" y="92" width="58" height="22" rx="4" style={S.w} />
    <rect x="203" y="97" width="34" height="4" rx="2" style={S.l} />
    <rect x="203" y="106" width="22" height="4" rx="2" style={S.l} />
    <rect x="242" y="76" width="44" height="44" rx="8" style={S.w} />
    <Icon name="code" x={254} y={88} size={20} />
  </Frame>
);

export const MobileAppDevelopmentIllustration = ({ className, title }: IllustrationProps) => (
  <Frame className={className} title={title}>
    <rect x="138" y="8" width="74" height="120" rx="12" style={S.o} />
    <rect x="150" y="22" width="26" height="4" rx="2" style={S.l} />
    <rect x="150" y="31" width="18" height="4" rx="2" style={S.l} />
    <rect x="148" y="48" width="54" height="30" rx="6" style={S.f} />
    <circle cx="161" cy="63" r="6" style={S.m} />
    <rect x="172" y="58" width="24" height="4" rx="2" style={S.l} />
    <rect x="172" y="67" width="18" height="4" rx="2" style={S.l} />
    <rect x="148" y="86" width="54" height="8" rx="3" style={S.f} />
    <rect x="148" y="98" width="54" height="8" rx="3" style={S.f} />
    <circle cx="157" cy="116" r="3" style={S.m} />
    <circle cx="170" cy="116" r="3" style={S.l} />
    <circle cx="183" cy="116" r="3" style={S.l} />
    <circle cx="196" cy="116" r="3" style={S.l} />
    <rect x="60" y="32" width="62" height="38" rx="6" style={S.w} />
    <rect x="75" y="52" width="5" height="10" rx="1" style={S.l} />
    <rect x="84" y="45" width="5" height="17" rx="1" style={S.m} />
    <rect x="93" y="40" width="5" height="22" rx="1" style={S.l} />
    <rect x="102" y="49" width="5" height="13" rx="1" style={S.m} />
    <rect x="224" y="26" width="38" height="34" rx="8" style={S.f} />
    <Icon name="plus" x={233} y={33} size={20} />
    <rect x="220" y="74" width="60" height="34" rx="6" style={S.w} />
    <Icon name="check" x={227} y={81} size={20} />
    <rect x="252" y="85" width="20" height="4" rx="2" style={S.l} />
    <rect x="252" y="94" width="14" height="4" rx="2" style={S.l} />
  </Frame>
);

export const SaasPlatformDevelopmentIllustration = ({ className, title }: IllustrationProps) => (
  <Frame className={className} title={title}>
    <path d="M75 70c0-64 190-64 190 0s-190 64-190 0M170 60v35" style={S.dash} />
    <path d="M148 58a18 18 0 01 2-36 22 22 0 01 41-1 19 19 0 01-3 37z" style={S.d} />
    <path d="M160 37l8 8 14-15" style={S.ws} />
    <rect x="62" y="62" width="54" height="28" rx="6" style={S.w} />
    <Icon name="user" x={68} y={66} size={20} />
    <rect x="92" y="71" width="16" height="4" rx="2" style={S.l} />
    <rect x="92" y="80" width="12" height="4" rx="2" style={S.l} />
    <rect x="228" y="62" width="54" height="28" rx="6" style={S.w} />
    <rect x="238" y="75" width="5" height="10" rx="1" style={S.l} />
    <rect x="247" y="68" width="5" height="17" rx="1" style={S.m} />
    <rect x="256" y="63" width="5" height="22" rx="1" style={S.l} />
    <rect x="265" y="72" width="5" height="13" rx="1" style={S.m} />
    <rect x="134" y="94" width="72" height="34" rx="6" style={S.w} />
    <rect x="143" y="103" width="30" height="4" rx="2" style={S.m} />
    <rect x="143" y="114" width="42" height="4" rx="2" style={S.m} />
    <Icon name="check" x={182} y={97} size={16} />
  </Frame>
);

export const ApiDevelopmentIllustration = ({ className, title }: IllustrationProps) => (
  <Frame className={className} title={title}>
    <path d="M112 40h116v78H112zM80 78h180" style={S.dash} />
    <rect x="140" y="62" width="60" height="32" rx="8" style={S.d} />
    <text x="170" y="83" textAnchor="middle" style={S.text}>API</text>
    <rect x="114" y="24" width="48" height="30" rx="8" style={S.w} />
    <Icon name="target" x={128} y={29} size={20} />
    <rect x="178" y="24" width="48" height="30" rx="8" style={S.f} />
    <Icon name="list" x={192} y={29} size={20} />
    <rect x="54" y="62" width="40" height="32" rx="8" style={S.w} />
    <Icon name="db" x={64} y={68} size={20} />
    <rect x="246" y="62" width="40" height="32" rx="8" style={S.w} />
    <Icon name="cloud" x={256} y={68} size={20} />
    <rect x="114" y="104" width="48" height="30" rx="8" style={S.f} />
    <Icon name="db" x={128} y={109} size={20} />
    <rect x="178" y="104" width="48" height="30" rx="8" style={S.w} />
    <Icon name="ring" x={192} y={109} size={20} />
  </Frame>
);

export const DashboardDevelopmentIllustration = ({ className, title }: IllustrationProps) => (
  <Frame className={className} title={title}>
    <rect x="70" y="22" width="200" height="108" rx="10" style={S.w} />
    <rect x="71" y="23" width="44" height="106" rx="9" style={S.f} />
    <rect x="80" y="38" width="24" height="4" rx="2" style={S.l} />
    <rect x="80" y="49" width="18" height="4" rx="2" style={S.l} />
    <rect x="80" y="60" width="22" height="4" rx="2" style={S.l} />
    <rect x="80" y="71" width="16" height="4" rx="2" style={S.l} />
    <rect x="126" y="36" width="42" height="5" rx="2" style={S.d} />
    <rect x="126" y="49" width="64" height="4" rx="2" style={S.l} />
    <rect x="126" y="62" width="30" height="18" rx="5" style={S.f} />
    <rect x="133" y="69" width="16" height="4" rx="2" style={S.m} />
    <rect x="162" y="62" width="30" height="18" rx="5" style={S.f} />
    <rect x="169" y="69" width="16" height="4" rx="2" style={S.l} />
    <circle cx="232" cy="59" r="17" style={S.ring} />
    <path d="M232 42a17 17 0 01 8 32" style={S.arc} />
    <rect x="124" y="90" width="136" height="32" rx="6" style={S.f} />
    <rect x="134" y="106" width="5" height="10" rx="1" style={S.l} />
    <rect x="143" y="99" width="5" height="17" rx="1" style={S.m} />
    <rect x="152" y="94" width="5" height="22" rx="1" style={S.l} />
    <rect x="161" y="103" width="5" height="13" rx="1" style={S.m} />
    <path d="M200 113l12-9 10 6 12-14 16 5" style={S.s} />
  </Frame>
);

export const IntegrationServicesIllustration = ({ className, title }: IllustrationProps) => (
  <Frame className={className} title={title}>
    <path d="M96 45h60M96 95h60M184 45h60M184 95h60" style={S.dash} />
    <circle cx="170" cy="70" r="30" style={S.f} />
    <circle cx="170" cy="70" r="21" style={S.w} />
    <Icon name="sync" x={158} y={58} size={24} />
    <rect x="56" y="28" width="46" height="38" rx="8" style={S.w} />
    <Icon name="card" x={69} y={37} size={20} />
    <rect x="56" y="78" width="46" height="38" rx="8" style={S.f} />
    <Icon name="check" x={69} y={87} size={20} />
    <rect x="238" y="28" width="46" height="38" rx="8" style={S.f} />
    <Icon name="bars" x={251} y={37} size={20} />
    <rect x="238" y="78" width="46" height="38" rx="8" style={S.w} />
    <Icon name="user" x={251} y={87} size={20} />
  </Frame>
);

