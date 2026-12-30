import {
  BadgeCheck, Bot, ChartColumn, CreditCard, FileText, Globe, Heart, Link2, Mail, Palette, Send, ShieldCheck, Sparkles, Star, Target, TrendingUp, UserCheck,
} from "lucide-react";
import { Art, Bar, Chip, Done, FULL, LINE, MID, SOFT, Screen, Tile, type ScreenArtProps } from "./ScreenArt";

/* Pictures for the website, growth and AI service cards. Same parts and rules as ScreenArt. */

const PAGE = { x: 36, y: 14, w: 168, h: 140 };

/* ---------- Websites & Digital Experience ---------- */

export function WebsiteArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={38} w={20} h={6} c={FULL} />
      {[128, 148, 168].map((x) => <Bar key={x} x={x} y={39} w={14} h={4} c={MID} />)}
      <Bar x={48} y={56} w={62} h={8} c={FULL} />
      <Bar x={48} y={70} w={48} h={8} c={MID} />
      <Bar x={48} y={86} w={32} h={11} c={FULL} />
      <Bar x={122} y={53} w={70} h={48} r={7} c={MID} />
      <path d="M122 92l20-20 15 14 11-9 24 20v-3a7 7 0 0 1-7 7h-56a7 7 0 0 1-7-7Z" className={MID} />
      {[48, 98, 148].map((x) => <Bar key={x} x={x} y={111} w={44} h={40} r={6} />)}
      <Tile x={18} y={96} icon={Globe} />
    </Art>
  );
}

export function StoreArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={38} w={90} h={9} />
      <Bar x={176} y={38} w={16} h={9} c={FULL} />
      {[48, 98, 148].map((x, i) => (
        <g key={x}>
          <Bar x={x} y={56} w={44} h={46} r={6} c={i === 1 ? MID : SOFT} />
          <path d={`M${x + 15} 71h14l3 19h-20zM${x + 18} 72v-3a4 4 0 0 1 8 0v3`} className={i === 1 ? "fill-white stroke-primary" : "fill-white stroke-primary/45"} strokeWidth="1.5" strokeLinejoin="round" />
          <Bar x={x} y={109} w={32} c={MID} />
          <Bar x={x} y={120} w={18} c={FULL} />
        </g>
      ))}
      <Tile x={180} y={66} icon={CreditCard} />
    </Art>
  );
}

export function LandingPageArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={74} y={40} w={92} h={8} c={FULL} />
      <Bar x={88} y={54} w={64} h={6} c={MID} />
      <rect x="66" y="72" width="108" height="66" rx="8" className="fill-white stroke-primary/35" strokeWidth="1.5" />
      <Bar x={76} y={81} w={88} h={11} r={4} />
      <Bar x={76} y={97} w={88} h={11} r={4} />
      <Bar x={76} y={115} w={88} h={13} r={6.5} c={FULL} />
      <Bar x={104} y={119.5} w={32} h={4} c="fill-white" />
      <Tile x={154} y={56} icon={Target} />
    </Art>
  );
}

export function DesignArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={40} w={24} h={6} c={FULL} />
      {[54, 72, 90].map((y, i) => <circle key={y} cx="54" cy={y + 6} r="6" className={[FULL, "fill-lime-bg", MID][i]} />)}
      {[54, 72, 90].map((y) => <Bar key={y} x={65} y={y + 3.5} w={14} />)}
      <Bar x={98} y={42} w={84} h={92} r={6} />
      <Bar x={108} y={52} w={64} h={26} r={5} c={MID} />
      <Bar x={108} y={104} w={40} c={MID} />
      <Bar x={108} y={115} w={52} />
      <rect x="104" y="84" width="72" height="14" className="fill-white stroke-primary" strokeWidth="1.5" />
      <Bar x={110} y={88.5} w={44} c={FULL} />
      {[[104, 84], [176, 84], [104, 98], [176, 98]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 2.5} y={y - 2.5} width="5" height="5" className="fill-white stroke-primary" strokeWidth="1.5" />)}
      <Tile x={18} y={100} icon={Palette} />
    </Art>
  );
}

export function CmsArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      {[40, 60, 80].map((y, i) => (
        <g key={y}>
          <Bar x={46} y={y} w={46} h={15} r={5} c={i === 0 ? MID : SOFT} />
          <Bar x={52} y={y + 5} w={i === 1 ? 20 : 28} c={i === 0 ? FULL : MID} />
        </g>
      ))}
      <path d="M100 31v124" className="stroke-primary/20" strokeWidth="1.5" />
      <Bar x={110} y={40} w={84} h={13} r={5} />
      {[116, 128, 140].map((x, i) => <Bar key={x} x={x} y={44} w={7} c={i ? MID : FULL} />)}
      <Bar x={170} y={43} w={19} h={7} c={FULL} />
      <Bar x={110} y={62} w={58} h={7} c={FULL} />
      <Bar x={110} y={76} w={80} />
      <Bar x={110} y={87} w={70} />
      <Bar x={110} y={99} w={80} h={34} r={6} c={MID} />
      <Tile x={20} y={98} icon={FileText} />
    </Art>
  );
}

export function CareArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={40} w={52} h={7} c={FULL} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => <Bar key={i} x={48 + i * 10.5} y={55} w={6.5} h={15} r={2} c={i === 8 ? "fill-lime-bg" : MID} />)}
      {[82, 101, 120].map((y, i) => (
        <g key={y}>
          <Bar x={48} y={y - 1} w={144} h={14} r={5} />
          <Done x={58} y={y + 6} r={5} />
          <Bar x={70} y={y + 3.5} w={[54, 40, 62][i]} c={MID} />
        </g>
      ))}
      <Tile x={178} y={74} icon={ShieldCheck} />
    </Art>
  );
}

/* ---------- SEO & Performance Growth ---------- */

export function SearchResultArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <rect x="48" y="38" width="144" height="16" rx="8" className="fill-white stroke-primary/45" strokeWidth="1.5" />
      <circle cx="58" cy="45.5" r="3" className="stroke-primary" strokeWidth="1.5" />
      <path d="m60.5 48 2.5 2.5" className="stroke-primary" strokeWidth="1.5" strokeLinecap="round" />
      <Bar x={69} y={43.5} w={52} c={MID} />
      <Bar x={48} y={62} w={144} h={32} r={6} c={MID} />
      <Bar x={57} y={69} w={64} h={6} c={FULL} />
      <Bar x={57} y={81} w={92} c="fill-white" />
      <Bar x={57} y={103} w={48} c={MID} />
      <Bar x={57} y={113} w={84} />
      <Bar x={57} y={128} w={40} c={MID} />
      <Tile x={176} y={68} icon={TrendingUp} />
    </Art>
  );
}

export function ContentArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <path d="M62 48h30M62 108h30M148 48h30M148 108h30" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <Screen x={84} y={14} w={72} h={140} />
      <Bar x={94} y={40} w={36} h={7} c={FULL} />
      <Bar x={94} y={54} w={52} h={26} r={5} c={MID} />
      <Bar x={94} y={88} w={52} />
      <Bar x={94} y={98} w={44} />
      <Bar x={94} y={108} w={52} />
      <Bar x={94} y={118} w={30} c={FULL} />
      {[[24, 26], [24, 86], [172, 26]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <rect x={x} y={y} width="44" height="44" rx="8" className="fill-white stroke-primary/35" strokeWidth="1.5" />
          <Bar x={x + 8} y={y + 10} w={20} c={FULL} />
          <Bar x={x + 8} y={y + 20} w={28} />
          <Bar x={x + 8} y={y + 29} w={22} />
        </g>
      ))}
      <Tile x={174} y={88} size={42} icon={Link2} />
    </Art>
  );
}

export function AdsArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <rect x="48" y="40" width="62" height="92" rx="7" className="fill-white stroke-primary/35" strokeWidth="1.5" />
      <Bar x={55} y={47} w={48} h={34} r={5} c={MID} />
      <Bar x={55} y={88} w={36} h={6} c={FULL} />
      <Bar x={55} y={100} w={46} />
      <Bar x={55} y={114} w={48} h={11} c={FULL} />
      <Bar x={120} y={40} w={72} h={16} r={5} />
      <Bar x={127} y={45.5} w={30} c={FULL} />
      <Bar x={120} y={63} w={72} h={69} r={6} />
      {[18, 28, 24, 40, 50].map((h, i) => <Bar key={i} x={128 + i * 12} y={125 - h} w={8} h={h} r={2.5} c={i > 2 ? FULL : MID} />)}
      <Tile x={18} y={66} icon={Target} />
    </Art>
  );
}

export function SocialArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <rect x="80" y="14" width="80" height="150" rx="16" className="fill-primary/10" />
      <rect x="80" y="10" width="80" height="150" rx="16" className="fill-white stroke-primary" strokeWidth="2.5" />
      <Bar x={107} y={17} w={26} c={FULL} />
      <circle cx="97" cy="38" r="6" className={FULL} />
      <Bar x={108} y={33} w={26} c={MID} />
      <Bar x={108} y={41} w={18} h={3} />
      <Bar x={91} y={51} w={58} h={48} r={7} c={MID} />
      <path d="m115 66 14 9-14 9Z" className="fill-white" />
      <Bar x={91} y={107} w={46} />
      <Bar x={91} y={117} w={32} />
      <Bar x={91} y={130} w={58} h={30} r={7} />
      <rect x="24" y="78" width="46" height="30" rx="9" className="fill-white stroke-primary/35" strokeWidth="1.5" />
      <Bar x={33} y={87} w={28} c={MID} />
      <Bar x={33} y={96} w={18} />
      <rect x="170" y="84" width="46" height="30" rx="9" className="fill-white stroke-primary/35" strokeWidth="1.5" />
      <Bar x={179} y={93} w={20} c={FULL} />
      <Bar x={179} y={102} w={28} />
      <Tile x={146} y={34} icon={Heart} />
    </Art>
  );
}

export function ReputationArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      {[40, 74, 108].map((y, row) => (
        <g key={y}>
          <Bar x={48} y={y} w={144} h={28} r={6} />
          <circle cx="62" cy={y + 14} r="7.5" className={row === 0 ? FULL : MID} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} x={76 + i * 11} y={y + 5} width="9" height="9" strokeWidth={2} className={i < 5 - (row === 1 ? 1 : 0) ? "fill-primary text-primary" : "text-primary/45"} />
          ))}
          <Bar x={76} y={y + 18} w={[82, 60, 74][row]} h={4} c={MID} />
        </g>
      ))}
      <Tile x={180} y={54} icon={BadgeCheck} />
    </Art>
  );
}

export function FunnelArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <path d="M56 42h128l-16 24H72Z" className={SOFT} />
      <path d="M74 70h92l-14 22H88Z" className={MID} />
      <path d="M90 96h60l-11 22h-38Z" className="fill-primary/60" />
      <path d="M103 122h34v24h-34Z" className={FULL} />
      <Bar x={103} y={51.5} w={34} c={MID} />
      <Bar x={107} y={78.5} w={26} c="fill-white" />
      <Bar x={111} y={104.5} w={18} c="fill-white" />
      <Tile x={164} y={90} icon={ChartColumn} />
    </Art>
  );
}

/* ---------- AI & Workflow Automation ---------- */

/** A message comes in, the agent prepares the work and a person approves it. */
export function AgentWorkflowArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <path d="M76 82h88M176 96v26" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <Bar x={48} y={40} w={46} h={6} c={FULL} />
      <Bar x={100} y={40} w={26} h={6} />
      <Chip x={48} y={68} icon={Mail} />
      <Chip x={162} y={68} icon={UserCheck} />
      <Tile x={99} y={61} size={42} icon={Bot} />
      <Bar x={48} y={116} w={92} h={24} r={6} />
      <Done x={60} y={128} r={5.5} />
      <Bar x={72} y={125.5} w={54} c={MID} />
      <Chip x={162} y={114} icon={Send} />
    </Art>
  );
}

/** A question, and an answer that points to the company document it came from. */
export function KnowledgeAssistantArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={46} y={40} w={42} h={112} r={7} />
      {[48, 72, 96].map((y, i) => (
        <g key={y}>
          <rect x="53" y={y} width="28" height="18" rx="4" className={i === 1 ? "fill-white stroke-primary" : "fill-white stroke-primary/35"} strokeWidth="1.5" />
          <Bar x={58} y={y + 5} w={12} h={3} c={i === 1 ? FULL : MID} />
          <Bar x={58} y={y + 10.5} w={18} h={3} />
        </g>
      ))}
      <path d="M82 81h20" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <Bar x={128} y={40} w={64} h={20} r={8} c={FULL} />
      <Bar x={138} y={47.5} w={42} c="fill-white" />
      <Bar x={100} y={68} w={84} h={50} r={8} />
      <Bar x={110} y={78} w={62} c={MID} />
      <Bar x={110} y={89} w={50} c={MID} />
      <Bar x={110} y={101} w={28} h={8} c={FULL} />
      <rect x="100" y="126" width="92" height="16" rx="8" className="fill-white stroke-primary/45" strokeWidth="1.5" />
      <Tile x={180} y={88} icon={Sparkles} />
    </Art>
  );
}
