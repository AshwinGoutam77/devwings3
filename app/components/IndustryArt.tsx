import type { ComponentType } from "react";
import { CreditCard, GraduationCap, HeartPulse, House, Lock, MapPin, Network, Package, Play, Repeat, ShieldCheck, ShoppingCart, Truck, Users } from "lucide-react";
import { Art, Bar, Chip, Done, FULL, LINE, MID, SOFT, Screen, Tile, type ScreenArtProps } from "./ScreenArt";

/* Pictures for the industry cards. Same parts and rules as ScreenArt. */

const PAGE = { x: 36, y: 14, w: 168, h: 140 };
const PAPER = "fill-white stroke-primary/35";

/** Patient record with a heartbeat line. */
function HealthcareArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <circle cx="62" cy="52" r="12" className={MID} />
      <path d="M62 46v12M56 52h12" className="stroke-white" strokeWidth="3" strokeLinecap="round" />
      <Bar x={82} y={44} w={52} h={6} c={FULL} />
      <Bar x={82} y={56} w={36} />
      <Bar x={48} y={74} w={144} h={36} r={6} />
      <path d="M56 93h32l6-10 9 20 8-14 5 4h68" className="stroke-primary" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <Bar x={48} y={118} w={68} h={24} r={6} c={MID} />
      <Bar x={124} y={118} w={68} h={24} r={6} />
      <Tile x={178} y={38} icon={HeartPulse} />
    </Art>
  );
}

/** Course page with lessons and progress. */
function EducationArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={40} w={66} h={48} r={6} c={MID} />
      <path d="m76 55 14 9-14 9Z" className="fill-white" />
      <Bar x={124} y={42} w={50} h={6} c={FULL} />
      <Bar x={124} y={55} w={66} />
      <Bar x={124} y={66} w={44} />
      <Bar x={124} y={80} w={68} h={6} />
      <Bar x={124} y={80} w={42} h={6} c={FULL} />
      {[98, 118].map((y, i) => (
        <g key={y}>
          <Bar x={48} y={y} w={144} h={15} r={5} />
          <Done x={58} y={y + 7.5} r={5} open={i === 1} />
          <Bar x={70} y={y + 5} w={[72, 54][i]} c={MID} />
        </g>
      ))}
      <Tile x={18} y={46} icon={GraduationCap} />
    </Art>
  );
}

/** A route on a map with its stops. */
function LogisticsArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <path d="M36.8 66h166.4M36.8 108h166.4M84 31v113M150 31v113" className="stroke-primary/12" strokeWidth="7" />
      <path d="M62 122V92q0-8 8-8h72q8 0 8-8V64" className="stroke-primary" strokeWidth="3" strokeDasharray="6 5" strokeLinecap="round" />
      <circle cx="62" cy="122" r="6" className="fill-white stroke-primary" strokeWidth="3" />
      <circle cx="106" cy="84" r="5" className="fill-white stroke-primary" strokeWidth="2.5" />
      <Chip x={136} y={36} icon={MapPin} />
      <rect x="126" y="100" width="66" height="34" rx="7" className={PAPER} strokeWidth="1.5" />
      <Bar x={135} y={109} w={28} c={FULL} />
      <Bar x={135} y={120} w={44} c={MID} />
      <Tile x={18} y={48} icon={Truck} />
    </Art>
  );
}

/** Property listings. */
function RealEstateArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={38} w={100} h={12} r={6} />
      <Bar x={56} y={42} w={34} h={4} c={MID} />
      <Bar x={156} y={38} w={36} h={12} r={6} c={FULL} />
      {[48, 124].map((x, i) => (
        <g key={x}>
          <rect x={x} y="59" width="68" height="100" rx="7" className={PAPER} strokeWidth="1.5" />
          <Bar x={x + 5} y={64} w={58} h={42} r={5} c={i ? SOFT : MID} />
          <path d={`M${x + 20} 106V87l14-11 14 11v19Z`} className={i ? MID : "fill-white"} />
          <Bar x={x + 30} y={95} w={8} h={11} r={1.5} c={FULL} />
          <Bar x={x + 7} y={114} w={34} c={FULL} />
          <Bar x={x + 7} y={125} w={48} />
        </g>
      ))}
      <Tile x={18} y={74} icon={House} />
    </Art>
  );
}

/** Player with a row of titles under it. */
function MediaArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={38} w={144} h={64} r={7} c={MID} />
      <path d="M48 95V84l26-20 22 17 18-12 34 26v7H55q-7 0-7-7Z" className="fill-white/60" />
      <Bar x={58} y={92} w={124} h={4} c="fill-white" />
      <Bar x={58} y={92} w={52} h={4} c={FULL} />
      {[48, 86, 124, 162].map((x, i) => <Bar key={x} x={x} y={110} w={30} h={24} r={5} c={i ? SOFT : FULL} />)}
      <Tile x={101} y={48} icon={Play} />
    </Art>
  );
}

/** Shop page with products and a basket. */
function EcommerceArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={39} w={46} h={6} c={FULL} />
      <Bar x={48} y={50} w={68} />
      {[48, 98, 148].map((x, i) => (
        <g key={x}>
          <Bar x={x} y={64} w={44} h={42} r={6} c={i === 1 ? MID : SOFT} />
          <path d={`M${x + 13} 80h18l2 18H${x + 11}ZM${x + 17} 80v-3a5 5 0 0 1 10 0v3`} className={i === 1 ? "fill-white stroke-white" : "fill-primary/30 stroke-primary/45"} strokeWidth="1.8" />
          <Bar x={x} y={113} w={30} c={MID} />
          <Bar x={x} y={124} w={44} h={11} c={i === 1 ? FULL : SOFT} />
        </g>
      ))}
      <Tile x={180} y={34} icon={ShoppingCart} />
    </Art>
  );
}

/** Subscription page: plans, renewals and members. */
function SaasArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={36.8} y={30.8} w={32} h={120} r={0} />
      <Bar x={44} y={42} w={17} h={6} c={FULL} />
      {[56, 68, 80].map((y) => <Bar key={y} x={44} y={y} w={17} c={MID} />)}
      <Bar x={80} y={41} w={42} h={6} c={FULL} />
      <Bar x={160} y={39} w={32} h={11} c={FULL} />
      {[58, 82, 106, 130].map((y, i) => (
        <g key={y}>
          <Bar x={80} y={y} w={112} h={18} r={5} c={i === 0 ? MID : SOFT} />
          <circle cx="91" cy={y + 9} r="5" className={i === 0 ? "fill-white" : MID} />
          <Bar x={101} y={y + 6.5} w={[38, 30, 42, 34][i]} c={i === 0 ? "fill-white" : MID} />
          <Bar x={166} y={y + 5} w={18} h={8} c={i === 2 ? MID : FULL} />
        </g>
      ))}
      <Tile x={16} y={92} icon={Repeat} />
    </Art>
  );
}

/** Payment card in front of a list of transfers. */
function FintechArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen x={84} y={14} w={128} h={140} />
      <Bar x={98} y={40} w={34} h={6} c={FULL} />
      <Bar x={98} y={51} w={56} />
      {[98, 118].map((y) => (
        <g key={y}>
          <circle cx="166" cy={y + 5} r="5" className={MID} />
          <Bar x={176} y={y + 2.5} w={26} />
        </g>
      ))}
      <rect x="28" y="68" width="116" height="66" rx="10" className={FULL} />
      <Bar x={40} y={81} w={18} h={13} r={3} c="fill-lime-bg" />
      <Bar x={40} y={106} w={62} c="fill-white/60" />
      <Bar x={40} y={118} w={34} h={4} c="fill-white/60" />
      <circle cx="118" cy="118" r="8" className="fill-white/60" />
      <circle cx="128" cy="118" r="8" className="fill-lime-bg/70" />
      <Tile x={140} y={50} icon={ShieldCheck} />
    </Art>
  );
}

/** Departments connected to one system. */
function EnterpriseArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <path d="M48 50h24M48 106h24M192 50h-24M192 106h-24" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <Screen x={70} y={14} w={100} h={140} />
      <Bar x={82} y={40} w={34} h={6} c={FULL} />
      <Bar x={82} y={52} w={76} h={30} r={6} />
      {[10, 16, 13, 22].map((h, i) => <Bar key={i} x={92 + i * 15} y={78 - h} w={9} h={h} r={2.5} c={i === 3 ? FULL : MID} />)}
      <Bar x={82} y={122} w={34} h={14} r={5} c={MID} />
      <Bar x={124} y={122} w={34} h={14} r={5} />
      <Chip x={20} y={36} icon={Users} />
      <Chip x={20} y={92} icon={Package} />
      <Chip x={192} y={36} icon={CreditCard} />
      <Chip x={192} y={92} icon={Lock} />
      <Tile x={101} y={80} icon={Network} />
    </Art>
  );
}

export const INDUSTRY_ART: Record<string, ComponentType<ScreenArtProps>> = {
  Healthcare: HealthcareArt, Education: EducationArt, "Logistics & Supply Chain": LogisticsArt, "Real Estate": RealEstateArt, "Media & Entertainment": MediaArt,
  "Ecommerce & D2C": EcommerceArt, "SaaS Platforms": SaasArt, Fintech: FintechArt, "Enterprise Software": EnterpriseArt,
};
