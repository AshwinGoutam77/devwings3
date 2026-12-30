import {
  Boxes, CircleUserRound, Clock, Compass, Database, Hourglass, Layers, Mail, Network, Puzzle, RefreshCw, Rocket, ShoppingCart, Smile, Target, TrendingUp, UserPlus, Users, Workflow, Wrench, Zap,
} from "lucide-react";
import { Art, Bar, Chip, Done, FULL, LINE, MID, SOFT, Screen, Tile, type ScreenArtProps } from "./ScreenArt";

/* Pictures for the solution pages. Same parts and rules as ScreenArt. */

const PAGE = { x: 36, y: 14, w: 168, h: 140 };
const DASH = "fill-white stroke-primary/60";

/* ---------- Startups & Founders ---------- */

/** A feature list: the first version takes the top three. */
export function RoadmapArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      {[40, 60, 80].map((y, i) => (
        <g key={y}>
          <Bar x={48} y={y} w={144} h={16} r={5} c={MID} />
          <Done x={59} y={y + 8} r={5} />
          <Bar x={71} y={y + 5.5} w={[62, 48, 70][i]} c={FULL} />
        </g>
      ))}
      <path d="M48 104h144" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <Bar x={48} y={112} w={144} h={16} r={5} />
      <Done x={59} y={120} r={5} open />
      <Bar x={71} y={117.5} w={40} />
      <Tile x={178} y={56} icon={Rocket} />
    </Art>
  );
}

export function DirectionArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <path d="M120 60v16M68 92V76h104v16M120 76v16" className={LINE} strokeWidth="2" />
      <Bar x={92} y={40} w={56} h={22} r={6} c={FULL} />
      <Bar x={104} y={48.5} w={32} c="fill-lime-bg" />
      {[48, 100, 152].map((x) => (
        <g key={x}>
          <Bar x={x} y={92} w={40} h={24} r={6} c={MID} />
          <Bar x={x + 9} y={101.5} w={22} c="fill-white" />
          <Bar x={x} y={122} w={40} h={12} r={4} />
        </g>
      ))}
      <Tile x={18} y={44} icon={Compass} />
    </Art>
  );
}

/** One block is replaced and the rest stays. */
export function RebuildArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      {[[48, 40], [98, 40], [48, 86], [98, 86], [148, 86]].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <Bar x={x} y={y} w={44} h={40} r={6} />
          <Bar x={x + 8} y={y + 10} w={22} c={MID} />
          <Bar x={x + 8} y={y + 21} w={28} h={4} />
        </g>
      ))}
      <rect x="148" y="40" width="44" height="40" rx="6" className={DASH} strokeWidth="1.5" strokeDasharray="4 4" />
      <Bar x={158} y={30} w={44} h={40} r={6} c={FULL} />
      <Bar x={166} y={41} w={22} c="fill-lime-bg" />
      <Bar x={166} y={52} w={28} h={4} c="fill-white/60" />
      <Tile x={18} y={64} icon={RefreshCw} />
    </Art>
  );
}

export function ScaleArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={40} w={40} h={7} c={FULL} />
      {[62, 84, 106, 128].map((y) => <path key={y} d={`M48 ${y}h144`} className="stroke-primary/12" strokeWidth="1.5" />)}
      <path d="M50 126c22 0 26-16 46-20s24 2 42-18 26-28 50-32v82H50Z" className={SOFT} />
      <path d="M50 126c22 0 26-16 46-20s24 2 42-18 26-28 50-32" className="stroke-primary" strokeWidth="3" strokeLinecap="round" />
      {[[96, 106], [138, 88], [188, 56]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" className="fill-white stroke-primary" strokeWidth="2.5" />)}
      <Tile x={20} y={58} icon={TrendingUp} />
    </Art>
  );
}

/* ---------- Businesses & Brands ---------- */

export function AudienceArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <path d="M50 44h26M50 82h26M50 120h26" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <Chip x={22} y={30} icon={CircleUserRound} />
      <Chip x={22} y={68} icon={CircleUserRound} />
      <Chip x={22} y={106} icon={CircleUserRound} />
      <Screen x={76} y={14} w={128} h={140} />
      <Bar x={90} y={42} w={64} h={8} c={FULL} />
      <Bar x={90} y={56} w={48} h={6} c={MID} />
      <Bar x={90} y={74} w={100} h={34} r={6} c={MID} />
      <Bar x={90} y={118} w={46} h={13} c={FULL} />
      <Bar x={99} y={122.5} w={28} h={4} c="fill-white" />
      <Tile x={164} y={90} icon={Target} />
    </Art>
  );
}

export function ExperienceArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen x={28} y={18} w={126} h={136} />
      <Bar x={40} y={44} w={52} h={7} c={FULL} />
      <Bar x={40} y={58} w={102} h={36} r={6} c={MID} />
      <Bar x={40} y={102} w={47} h={40} r={6} />
      <Bar x={95} y={102} w={47} h={40} r={6} />
      <rect x="144" y="42" width="58" height="114" rx="12" className="fill-white stroke-primary" strokeWidth="2.5" />
      <Bar x={163} y={48} w={20} h={4} c={FULL} />
      <Bar x={153} y={60} w={40} h={26} r={5} c={MID} />
      <Bar x={153} y={94} w={30} c={FULL} />
      <Bar x={153} y={105} w={40} />
      <Bar x={153} y={118} w={40} h={11} c={FULL} />
      <Tile x={124} y={24} icon={Smile} />
    </Art>
  );
}

export function EfficiencyArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <Bar x={48} y={40} w={48} h={7} c={FULL} />
      <Bar x={48} y={55} w={144} h={7} />
      <Bar x={48} y={55} w={108} h={7} c={FULL} />
      {[72, 91, 110].map((y, i) => (
        <g key={y}>
          <Bar x={48} y={y} w={144} h={15} r={5} c={i === 2 ? SOFT : MID} />
          <Done x={58} y={y + 7.5} r={5} open={i === 2} />
          <Bar x={70} y={y + 5} w={[58, 74, 46][i]} c={i === 2 ? MID : "fill-white"} />
        </g>
      ))}
      <Tile x={178} y={72} icon={Zap} />
    </Art>
  );
}

/** Screens stacked on one shared base. */
export function FoundationArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen x={72} y={12} w={96} h={56} bar={13} />
      <Bar x={82} y={34} w={36} h={6} c={FULL} />
      <Bar x={82} y={46} w={62} />
      {[[36, 78], [92, 78], [148, 78]].map(([x, y], i) => (
        <g key={x}>
          <rect x={x} y={y} width="56" height="24" rx="7" className="fill-white stroke-primary/35" strokeWidth="1.5" />
          <Bar x={x + 10} y={y + 9.5} w={[30, 24, 34][i]} c={MID} />
        </g>
      ))}
      <Bar x={28} y={110} w={184} h={24} r={7} c={FULL} />
      <Bar x={42} y={119.5} w={58} c="fill-lime-bg" />
      <Bar x={108} y={119.5} w={36} c="fill-white/60" />
      <Tile x={150} y={30} icon={Layers} />
    </Art>
  );
}

/* ---------- Scale-ups & Enterprise ---------- */

/** A task board where one column is full. */
export function QueueArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      {[48, 98, 148].map((x, i) => (
        <g key={x}>
          <Bar x={x} y={38} w={44} h={114} r={6} />
          <Bar x={x + 7} y={44} w={20} c={FULL} />
        </g>
      ))}
      <Bar x={54} y={56} w={32} h={14} r={4} c="fill-white" />
      {[56, 73, 90, 107, 124].map((y) => <Bar key={y} x={104} y={y} w={32} h={14} r={4} c={MID} />)}
      <Bar x={154} y={56} w={32} h={14} r={4} c="fill-white" />
      <Tile x={128} y={78} icon={Hourglass} />
    </Art>
  );
}

/** Every slot is taken and the new block has no place. */
export function NoFitArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen x={28} y={14} w={128} h={140} />
      {[[38, 40], [76, 40], [114, 40], [38, 76], [76, 76], [114, 76], [38, 112], [76, 112], [114, 112]].map(([x, y], i) => (
        <Bar key={`${x}-${y}`} x={x} y={y} w={33} h={31} r={5} c={i % 2 ? SOFT : MID} />
      ))}
      <path d="M160 100h10" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <rect x="168" y="78" width="46" height="44" rx="7" className={DASH} strokeWidth="1.5" strokeDasharray="4 4" />
      <Bar x={177} y={92} w={28} c={FULL} />
      <Bar x={177} y={103} w={20} c={MID} />
      <Tile x={138} y={38} icon={Boxes} />
    </Art>
  );
}

/** Too many direct links between the systems. */
export function TangleArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <path d="M64 54 120 84 176 54M64 122l56-38 56 38M64 54v68M176 54v68M64 54l112 68M176 54 64 122M64 54h112" className={LINE} strokeWidth="1.5" />
      <Chip x={50} y={40} icon={Users} />
      <Chip x={162} y={40} icon={ShoppingCart} />
      <Chip x={50} y={106} icon={Mail} />
      <Chip x={162} y={106} icon={Database} />
      <Tile x={99} y={63} size={42} icon={Network} />
    </Art>
  );
}

/** Code with patches over older patches. */
export function DebtArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      {[42, 56, 70, 84, 98, 112, 126].map((y, i) => <Bar key={y} x={50 + (i % 3) * 8} y={y} w={[96, 70, 84, 60, 92, 74, 88][i]} c={i % 3 ? SOFT : MID} />)}
      {[[92, 50, 72], [70, 78, 60], [112, 104, 64]].map(([x, y, w]) => (
        <g key={y}>
          <rect x={x} y={y} width={w} height="17" rx="5" className={DASH} strokeWidth="1.5" strokeDasharray="4 4" />
          <Bar x={x + 9} y={y + 6} w={w - 28} c={FULL} />
        </g>
      ))}
      <Tile x={20} y={76} icon={Wrench} />
    </Art>
  );
}

/* ---------- Agencies & Studios ---------- */

export function ComplexProjectArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <path d="M92 84h56" className={LINE} strokeWidth="2" strokeDasharray="4 4" />
      <Screen x={20} y={26} w={80} h={104} />
      <Bar x={30} y={52} w={18} c={FULL} />
      <Bar x={52} y={52} w={30} c={MID} />
      <Bar x={38} y={64} w={40} />
      <Bar x={38} y={76} w={20} c={FULL} />
      <Bar x={38} y={88} w={34} c={MID} />
      <Bar x={30} y={100} w={46} />
      <Screen x={140} y={14} w={80} h={104} />
      <Bar x={150} y={39} w={60} h={28} r={5} c={MID} />
      <Bar x={150} y={74} w={27} h={24} r={5} />
      <Bar x={183} y={74} w={27} h={24} r={5} />
      <Bar x={150} y={104} w={36} c={FULL} />
      <Tile x={99} y={62} size={42} icon={Workflow} />
    </Art>
  );
}

/** A calendar where the projects overlap. */
export function CalendarArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      {[60, 84, 108, 132, 156, 180].map((x) => <path key={x} d={`M${x} 31v124`} className="stroke-primary/12" strokeWidth="1.5" />)}
      {[[44, 40, 74, FULL], [68, 56, 96, MID], [92, 72, 68, FULL], [54, 88, 112, MID], [110, 104, 84, FULL], [66, 120, 80, MID]].map(([x, y, w, c]) => (
        <Bar key={y as number} x={x as number} y={y as number} w={w as number} h={11} c={c as string} />
      ))}
      <Tile x={176} y={60} icon={Clock} />
    </Art>
  );
}

/** A team with one open place. */
export function SkillGapArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      {[48, 98].map((x, i) => (
        <g key={x}>
          <Bar x={x} y={42} w={44} h={78} r={7} c={i ? SOFT : MID} />
          <circle cx={x + 22} cy="60" r="9" className={FULL} />
          <Bar x={x + 9} y={78} w={26} c={i ? MID : "fill-white"} />
          <Bar x={x + 13} y={89} w={18} h={4} c={i ? MID : "fill-white"} />
        </g>
      ))}
      <rect x="148" y="42" width="44" height="78" rx="7" className={DASH} strokeWidth="1.5" strokeDasharray="4 4" />
      <Bar x={157} y={99} w={26} />
      <Bar x={48} y={128} w={144} h={7} c={MID} />
      <Tile x={151} y={52} icon={Puzzle} />
    </Art>
  );
}

/** The fixed team, with extra people added when a project needs them. */
export function CapacityArt({ className }: ScreenArtProps) {
  return (
    <Art className={className}>
      <Screen {...PAGE} />
      <path d="M48 134h144" className="stroke-primary/30" strokeWidth="1.5" />
      {[50, 78, 106, 134, 162].map((x, i) => {
        const extra = [0, 18, 42, 30, 8][i];
        return (
          <g key={x}>
            <Bar x={x} y={96} w={20} h={38} r={4} c={FULL} />
            {extra > 0 && <rect x={x + 0.75} y={93 - extra} width="18.5" height={extra} rx="4" className={DASH} strokeWidth="1.5" strokeDasharray="4 3" />}
          </g>
        );
      })}
      <path d="M48 95h144" className="stroke-lime-bg" strokeWidth="2.5" />
      <Tile x={172} y={42} icon={UserPlus} />
    </Art>
  );
}
