import { Compass, Eye, Handshake, Layers, type LucideIcon } from "lucide-react";
import { CARD, CARD_HOVER, IconBox, Section } from "./sections";

const PRINCIPLES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Compass, title: "Alignment Before Execution", text: "Agree on business objectives, constraints and priorities before building." },
  { icon: Layers, title: "Architecture Before Technology", text: "Choose technology around the right system foundations and future needs." },
  { icon: Eye, title: "Visibility Throughout Delivery", text: "Make progress, decisions and feedback transparent." },
  { icon: Handshake, title: "Partnership Beyond Delivery", text: "Support continued improvement as the business evolves." },
];

/* Four stacked plates, top to bottom: one for each principle */
const PLATES = [
  { top: "var(--color-primary)", side: "#245a17" },
  { top: "#8fbf7f", side: "#6fa35e" },
  { top: "#bcdcb0", side: "#9cc48e" },
  { top: "#dcecd5", side: "#c0d9b6" },
];

function Stack() {
  return (
    <svg viewBox="0 0 420 330" className="h-auto w-full" fill="none" aria-hidden="true">
      <g stroke="var(--color-primary)" strokeOpacity=".45" strokeWidth="1.5">
        <path d="M0 74h42c30 0 22 34 52 34h34M0 256h42c30 0 22-34 52-34h34" />
        <path d="M420 74h-42c-30 0-22 34-52 34h-34M420 256h-42c-30 0-22-34-52-34h-34" />
      </g>
      {[...PLATES].reverse().map((p, i) => (
        <g key={p.top} transform={`translate(0 ${(3 - i) * 44})`}>
          <path d="M110 78v14l100 58 100-58V78l-100 58Z" fill={p.side} />
          <path d="M210 20 310 78 210 136 110 78Z" fill={p.top} stroke="#fff" strokeOpacity=".5" />
        </g>
      ))}
      <g stroke="#fff" strokeWidth="2.5" strokeLinejoin="round">
        <path d="m210 54 36 18-36 18-36-18Z" />
        <path d="m174 82 36 18 36-18" />
      </g>
      {[[0, 74], [0, 256], [420, 74], [420, 256]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x ? 414 : 6} cy={y} r="5" fill="var(--color-lime-bg)" stroke="var(--color-primary)" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

const Column = ({ items }: { items: typeof PRINCIPLES }) => (
  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
    {items.map((p) => (
      <li key={p.title} className={`flex gap-4 p-6 lg:min-h-[150px] ${CARD} ${CARD_HOVER}`}>
        <IconBox icon={p.icon} />
        <div>
          <h3 className="card-title">{p.title}</h3>
          <p className="card-description">{p.text}</p>
        </div>
      </li>
    ))}
  </ul>
);

export default function ProcessCards() {
  return (
    <Section
      title="The Principles Behind <span class='highlight'>Every Engagement.</span>"
      text="Four principles guide how we make decisions, deliver technology and work alongside your team."
    >
      <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)_minmax(0,1fr)] lg:gap-0">
        <Column items={PRINCIPLES.slice(0, 2)} />
        <div className="hidden lg:block"><Stack /></div>
        <Column items={PRINCIPLES.slice(2)} />
      </div>
    </Section>
  );
}
