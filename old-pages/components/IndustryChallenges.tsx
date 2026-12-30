import { Gauge, ShieldCheck, TrendingUp, Unplug, UserCheck, Workflow } from "lucide-react";
import Container from "./Container";
import Heading from "./Heading";
import { CARD, CARD_HOVER, IconBox } from "./sections";

const CHALLENGES = [
  { icon: Workflow, title: "Complex Workflows", text: "Simplify fragmented processes and connect teams." },
  { icon: ShieldCheck, title: "Security & Compliance", text: "Design around relevant data protection and industry requirements." },
  { icon: UserCheck, title: "User Experience", text: "Create intuitive experiences for different user groups." },
  { icon: Unplug, title: "Legacy Modernisation", text: "Connect, improve or replace outdated systems." },
  { icon: Gauge, title: "Scale & Performance", text: "Build platforms that adapt to growing demand." },
  { icon: TrendingUp, title: "Business Outcomes", text: "Align engineering decisions with measurable business objectives." },
];

export default function IndustryChallenges() {
  return (
    <section className="section-gap bg-surface">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Heading
              centerHeading={false}
              preventGap
              heading="Common Industry Challenges. <span class='highlight'>Engineered Solutions.</span>"
              subheading="Every industry has its own complexities. We design technology around the systems, people and business requirements that matter most."
            />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {CHALLENGES.map((c) => (
              <li key={c.title} className={`p-6 ${CARD} ${CARD_HOVER}`}>
                <IconBox icon={c.icon} className="mb-5" />
                <h3 className="card-title">{c.title}</h3>
                <p className="card-description">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
