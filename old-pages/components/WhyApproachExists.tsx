import { CalendarCheck2, Route, Target } from "lucide-react";
import Container from "./Container";
import Heading from "./Heading";
import { CardGrid } from "./sections";
import { ActionButton } from "./ui/Button";

const REASONS = [
  { icon: Target, title: "Clarity Before Commitment", text: "Understand what needs to be built, why it matters and which priorities come first." },
  { icon: Route, title: "Shared Direction & Ownership", text: "Keep business stakeholders, design teams and engineers aligned throughout delivery." },
  { icon: CalendarCheck2, title: "More Predictable Delivery", text: "Identify risks early and establish realistic milestones, expectations and next steps." },
];

export default function WhyApproachExists() {
  return (
    <section className="section-gap bg-surface">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Heading
              centerHeading={false}
              preventGap
              heading="Why This Approach <span class='highlight'>Exists.</span>"
              subheading="The most expensive mistakes often happen before development begins."
            />
            <p className="mt-4 text-body">
              Our approach brings business priorities, technical requirements and delivery expectations together early, helping teams make informed decisions and reduce avoidable rework.
            </p>
            <ActionButton slug="/contact" className="mt-7">Start With an Assessment</ActionButton>
          </div>
          <div className="lg:col-span-7 [&>ul]:grid-cols-1!">
            <CardGrid items={REASONS} row cols={2} />
          </div>
        </div>
      </Container>
    </section>
  );
}
