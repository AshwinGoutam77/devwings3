import {
  ChevronRight, ClipboardCheck, Clock, Eye, Flag, Hammer, Layers, LineChart, MessageCircle, Route, type LucideIcon,
} from "lucide-react";
import { CARD, CARD_HOVER, CheckList, IconBox, Section } from "./sections";

const STAGES: { icon: LucideIcon; title: string; time: string; text: string; receive: string[] }[] = [
  { icon: ClipboardCheck, title: "Assessment", time: "3–5 Business Days", text: "Understand the business, existing systems, constraints and goals before making major decisions.", receive: ["Business and technical assessment", "Identified risks and opportunities", "Recommended next steps"] },
  { icon: Layers, title: "Blueprint", time: "1–2 Weeks", text: "Translate business requirements and priorities into an actionable delivery plan.", receive: ["Architecture and solution direction", "Defined scope and priorities", "Delivery roadmap and estimates"] },
  { icon: Hammer, title: "Build", time: "Typically 6–20 Weeks", text: "Design, develop, test and prepare the solution for launch, with visibility throughout delivery.", receive: ["Working product increments", "Testing and validation", "Deployment and relevant documentation"] },
  { icon: LineChart, title: "Optimize & Grow", time: "Ongoing, as agreed", text: "Improve performance, functionality and the platform as business needs evolve.", receive: ["Performance improvements", "Maintenance and enhancements", "Future growth priorities"] },
];

const HABITS: [LucideIcon, string][] = [
  [MessageCircle, "Clear Communication"], [Eye, "Progress Reviews"], [Flag, "Milestone Approvals"], [Route, "Transparent Scope Changes"],
];

export default function ArchitectureDeliveryModel() {
  return (
    <Section
      id="delivery-model"
      title="The Architecture-First <span class='highlight'>Delivery Model.</span>"
      text="Four connected stages bring business goals, technical decisions and delivery priorities into alignment, from the first conversation to ongoing growth."
    >
      <ol className="grid gap-4 md:grid-cols-2 lg:gap-5 xl:grid-cols-4">
        {STAGES.map((s, i) => (
          <li key={s.title} className={`relative flex flex-col p-6 ${CARD} ${CARD_HOVER}`}>
            {i < 3 && (
              <span aria-hidden="true" className="absolute -right-[26px] top-9 z-10 hidden h-8 w-8 items-center justify-center rounded-lg bg-white text-primary shadow-[0_0_0_1px_#e2e8df] xl:flex">
                <ChevronRight className="h-4 w-4" />
              </span>
            )}
            <div className="flex items-center gap-4">
              <IconBox icon={s.icon} />
              <div>
                <p className="text-sm font-semibold text-primary">Stage {i + 1}</p>
                <h3 className="card-title mb-0!">{s.title}</h3>
              </div>
            </div>
            <p className="mt-5 flex items-center gap-2 rounded-lg bg-primary/[0.08] px-3 py-2 text-sm font-semibold text-ink">
              <Clock className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.8} aria-hidden="true" />
              {s.time}
            </p>
            <p className="card-description mt-4! mb-5">{s.text}</p>
            <div className="mt-auto border-t border-gray-200 pt-5 xl:min-h-[190px]">
              <h4 className="mb-3 text-[15px]! font-bold text-ink">What You Receive</h4>
              <CheckList items={s.receive} />
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-center text-[15px] text-body">
        <strong className="text-ink">Indicative timelines:</strong> the duration and depth of each stage adapt to project scope, complexity and feedback cycles.
      </p>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-3 rounded-2xl bg-surface px-6 py-4">
        {HABITS.map(([Icon, t]) => (
          <li key={t} className="flex items-center gap-2.5 text-[15px] font-semibold text-ink">
            <Icon className="h-[18px] w-[18px] text-primary" strokeWidth={1.8} aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
    </Section>
  );
}
