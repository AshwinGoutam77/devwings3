import type { ComponentType, ReactNode } from "react";
import { ArrowLeftRight, Bell, Blocks, Database, Mail, MousePointer2, RefreshCw, Rocket, ShoppingCart, TrendingUp, TriangleAlert, Users, type LucideIcon } from "lucide-react";

/*
 * One picture style for service cards: a white app screen, soft green details
 * and a single dark tile with a lime icon. Every drawing uses the parts below,
 * so size, line weight and colour stay the same.
 */

export type ScreenArtProps = { className?: string };

export const LINE = "fill-none stroke-primary/45";
export const SOFT = "fill-primary/12";
export const MID = "fill-primary/30";
export const FULL = "fill-primary";

export function Art({ children, className = "", box = "0 0 240 144" }: { children: ReactNode; className?: string; box?: string }) {
  return (
    <svg viewBox={box} className={className} fill="none" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** Soft panel that holds a picture inside a card. */
export function ArtPanel({ art: Picture, className = "" }: { art: ComponentType<ScreenArtProps>; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-linear-to-t from-primary/[0.08] via-primary/[0.03] to-transparent pt-3 ${className}`}>
      <Picture className="h-32 w-full transition-transform duration-300 group-hover:scale-105 sm:h-36" />
    </div>
  );
}

/** Rounded bar: text lines, buttons and blocks. */
export function Bar({ x, y, w, h = 5, r = h / 2, c = SOFT }: { x: number; y: number; w: number; h?: number; r?: number; c?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} className={c} />;
}

/** White app screen with a title bar. */
export function Screen({ x, y, w, h, bar = 16 }: { x: number; y: number; w: number; h: number; bar?: number }) {
  return (
    <>
      <rect x={x} y={y + 4} width={w} height={h} rx="10" className="fill-primary/10" />
      <rect x={x} y={y} width={w} height={h} rx="10" className="fill-white stroke-primary/35" strokeWidth="1.5" />
      <path d={`M${x} ${y + bar}h${w}`} className="stroke-primary/20" strokeWidth="1.5" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={x + 11 + i * 8} cy={y + bar / 2} r="2.2" className={i === 0 ? FULL : MID} />
      ))}
    </>
  );
}

/** The one dark tile in each picture. */
export function Tile({ x, y, icon: Icon, size = 38 }: { x: number; y: number; icon: LucideIcon; size?: number }) {
  const i = size * 0.5;
  return (
    <>
      <rect x={x} y={y} width={size} height={size} rx={size * 0.27} className="fill-ink stroke-white" strokeWidth="3" />
      <Icon x={x + (size - i) / 2} y={y + (size - i) / 2} width={i} height={i} strokeWidth={1.8} className="text-lime-bg" />
    </>
  );
}

/** Small white tile with a green icon. */
export function Chip({ x, y, icon: Icon }: { x: number; y: number; icon: LucideIcon }) {
  return (
    <>
      <rect x={x} y={y} width="28" height="28" rx="8" className="fill-white stroke-primary/35" strokeWidth="1.5" />
      <Icon x={x + 7} y={y + 7} width="14" height="14" strokeWidth={1.8} className="text-primary" />
    </>
  );
}

/** Round mark: a finished item, or an open one. */
export function Done({ x, y, r = 6, open = false }: { x: number; y: number; r?: number; open?: boolean }) {
  if (open) return <circle cx={x} cy={y} r={r - 0.75} className="fill-white stroke-primary/45" strokeWidth="1.5" />;
  return (
    <>
      <circle cx={x} cy={y} r={r} className={FULL} />
      <path d={`m${x - r * 0.42} ${y}l${r * 0.32} ${r * 0.32} ${r * 0.55} ${-r * 0.6}`} className="stroke-white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

export function CustomSoftwareArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen x={44} y={14} w={152} h={140} />
      <Bar x={58} y={42} w={26} c={FULL} />
      <Bar x={90} y={42} w={50} c={MID} />
      <Bar x={70} y={56} w={42} c={MID} />
      <Bar x={118} y={56} w={24} c={FULL} />
      <Bar x={82} y={70} w={66} />
      <Bar x={82} y={84} w={30} c={FULL} />
      <Bar x={118} y={84} w={44} c={MID} />
      <Bar x={82} y={98} w={52} />
      <Bar x={70} y={112} w={36} c={MID} />
      <Bar x={70} y={126} w={58} />
      <Tile x={26} y={88} icon={Blocks} />
    </Art>
  );
}

export function WebApplicationArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen x={36} y={14} w={168} h={140} />
      <Bar x={74} y={18.5} w={92} h={7} />
      <Bar x={36.8} y={30.8} w={38} h={120} r={0} />
      <Bar x={45} y={42} w={22} h={6} c={FULL} />
      <Bar x={45} y={56} w={18} c={MID} />
      <Bar x={45} y={69} w={22} c={MID} />
      <Bar x={45} y={82} w={16} c={MID} />
      <Bar x={86} y={41} w={106} h={36} r={6} c={MID} />
      <Bar x={95} y={50} w={44} h={6} c={FULL} />
      <Bar x={95} y={62} w={30} c="fill-white" />
      <Bar x={86} y={85} w={49} h={40} r={6} />
      <Bar x={143} y={85} w={49} h={40} r={6} />
      <Bar x={94} y={95} w={26} c={FULL} />
      <Bar x={94} y={107} w={32} c={MID} />
      <Bar x={151} y={95} w={22} c={FULL} />
      <Tile x={182} y={50} icon={MousePointer2} />
    </Art>
  );
}

export function MobileAppArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <rect x="80" y="14" width="80" height="150" rx="16" className="fill-primary/10" />
      <rect x="80" y="10" width="80" height="150" rx="16" className="fill-white stroke-primary" strokeWidth="2.5" />
      <Bar x={107} y={17} w={26} h={5} c={FULL} />
      <Bar x={91} y={33} w={30} h={6} c={FULL} />
      <Bar x={91} y={46} w={58} h={34} r={7} c={MID} />
      <Bar x={98} y={64} w={28} c="fill-white" />
      {[88, 108, 128].map((y) => (
        <g key={y}>
          <Bar x={91} y={y} w={14} h={14} r={4} c={MID} />
          <Bar x={111} y={y + 1} w={34} />
          <Bar x={111} y={y + 9} w={22} h={4} />
        </g>
      ))}
      <rect x="24" y="36" width="44" height="40" rx="9" className="fill-white stroke-primary/35" strokeWidth="1.5" />
      <Bar x={33} y={58} w={6} h={10} r={2} c={MID} />
      <Bar x={43} y={50} w={6} h={18} r={2} c={MID} />
      <Bar x={53} y={44} w={6} h={24} r={2} c={FULL} />
      <Tile x={146} y={42} icon={Bell} />
    </Art>
  );
}

export function SaasPlatformArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen x={36} y={14} w={168} h={140} />
      <Bar x={94} y={39} w={52} h={6} c={FULL} />
      {[48, 156].map((x) => (
        <g key={x}>
          <rect x={x} y="60" width="36" height="96" rx="7" className="fill-white stroke-primary/35" strokeWidth="1.5" />
          <Bar x={x + 7} y={70} w={16} c={MID} />
          <Bar x={x + 7} y={86} w={22} h={4} />
          <Bar x={x + 7} y={96} w={18} h={4} />
          <Bar x={x + 7} y={112} w={22} h={9} c={MID} />
        </g>
      ))}
      <rect x="93" y="54" width="54" height="102" rx="8" className={FULL} />
      <Bar x={102} y={65} w={24} h={6} c="fill-lime-bg" />
      <Bar x={102} y={81} w={36} c="fill-white/60" />
      <Bar x={102} y={92} w={28} c="fill-white/60" />
      <Bar x={102} y={103} w={32} c="fill-white/60" />
      <Bar x={102} y={118} w={36} h={11} c="fill-white" />
      <Tile x={22} y={32} icon={Users} />
    </Art>
  );
}

export function ApiArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <path d="M88 82h64" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <Screen x={16} y={28} w={76} h={104} />
      <Bar x={26} y={54} w={24} h={11} c={FULL} />
      <Bar x={26} y={74} w={46} />
      <Bar x={26} y={86} w={34} c={MID} />
      <Bar x={26} y={98} w={42} />
      <Bar x={26} y={110} w={26} c={MID} />
      <Screen x={148} y={14} w={76} h={90} />
      <Bar x={158} y={40} w={30} h={11} c={FULL} />
      <Bar x={158} y={60} w={52} c={MID} />
      <Bar x={158} y={72} w={38} />
      <Bar x={158} y={84} w={46} />
      <Tile x={99} y={61} size={42} icon={ArrowLeftRight} />
    </Art>
  );
}

export function DashboardArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen x={36} y={14} w={168} h={140} />
      {[48, 99, 150].map((x, i) => (
        <g key={x}>
          <Bar x={x} y={39} w={42} h={24} r={6} />
          <Bar x={x + 7} y={45} w={i === 1 ? 22 : 16} c={FULL} />
          <Bar x={x + 7} y={54} w={26} h={4} c={MID} />
        </g>
      ))}
      <Bar x={48} y={71} w={88} h={64} r={6} />
      {[16, 26, 21, 36, 30, 46].map((h, i) => (
        <Bar key={i} x={57 + i * 12.5} y={128 - h} w={8} h={h} r={2.5} c={i === 5 || i === 3 ? FULL : MID} />
      ))}
      <circle cx="171" cy="96" r="17" className="stroke-primary/20" strokeWidth="8" />
      <circle cx="171" cy="96" r="17" pathLength="100" strokeDasharray="64 100" transform="rotate(-90 171 96)" className="stroke-primary" strokeWidth="8" />
      <Tile x={20} y={80} icon={TrendingUp} />
    </Art>
  );
}

export function IntegrationArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen x={36} y={14} w={168} h={140} />
      <path d="M76 56h22q8 0 8 8v24M164 56h-22q-8 0-8 8v24M76 114h22q8 0 8-8V88M164 114h-22q-8 0-8-8V88" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <Chip x={50} y={42} icon={Users} />
      <Chip x={162} y={42} icon={ShoppingCart} />
      <Chip x={50} y={100} icon={Mail} />
      <Chip x={162} y={100} icon={Database} />
      <Tile x={99} y={64} size={42} icon={RefreshCw} />
    </Art>
  );
}

/* Three stages of one product: a small screen, then more parts, then too many. */

const STAGE = "0 0 200 124";

export function EarlyProductArt({ className }: ScreenArtProps) {
  return (
    <Art className={className} box={STAGE}>
      <Screen x={52} y={20} w={96} h={84} />
      <Bar x={64} y={48} w={34} h={6} c={FULL} />
      <Bar x={64} y={62} w={62} />
      <Bar x={64} y={74} w={48} />
      <Bar x={64} y={86} w={28} h={9} c={MID} />
      <Tile x={126} y={66} icon={Rocket} />
    </Art>
  );
}

export function GrowingProductArt({ className }: ScreenArtProps) {
  return (
    <Art className={className} box={STAGE}>
      <path d="M46 36h20M46 88h20M154 36h-20M154 88h-20" className={LINE} strokeWidth="2" />
      <Screen x={60} y={16} w={80} h={92} />
      <Bar x={70} y={42} w={28} h={22} r={5} c={MID} />
      <Bar x={102} y={42} w={28} h={22} r={5} />
      <Bar x={70} y={69} w={28} h={22} r={5} />
      <Bar x={102} y={69} w={28} h={22} r={5} c={MID} />
      <Chip x={20} y={22} icon={Users} />
      <Chip x={20} y={74} icon={Mail} />
      <Chip x={152} y={22} icon={ShoppingCart} />
      <Tile x={142} y={68} icon={Blocks} />
    </Art>
  );
}

export function UnderPressureArt({ className }: ScreenArtProps) {
  return (
    <Art className={className} box={STAGE}>
      <Screen x={14} y={10} w={82} h={62} bar={14} />
      <Bar x={24} y={33} w={40} />
      <Bar x={24} y={44} w={28} c={MID} />
      <Screen x={104} y={8} w={82} h={62} bar={14} />
      <Bar x={132} y={31} w={42} c={MID} />
      <Bar x={146} y={42} w={28} />
      <Screen x={22} y={54} w={82} h={60} bar={14} />
      <Bar x={32} y={78} w={26} c={MID} />
      <Bar x={32} y={90} w={18} />
      <Screen x={62} y={36} w={86} h={72} bar={14} />
      <Bar x={73} y={60} w={64} h={6} />
      <Bar x={73} y={60} w={20} h={6} c={FULL} />
      <Bar x={73} y={74} w={64} h={6} />
      <Bar x={73} y={74} w={12} h={6} c={FULL} />
      <Bar x={73} y={88} w={64} h={6} />
      <Bar x={73} y={88} w={28} h={6} c={FULL} />
      <Tile x={136} y={70} icon={TriangleAlert} />
    </Art>
  );
}
