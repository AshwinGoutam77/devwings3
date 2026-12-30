import { CalendarDays, FileCheck, FileSearch, Laptop, MessageCircleMore, Users } from "lucide-react";
import { Section, Timeline } from "./sections";

const STEPS = [
  { icon: FileSearch, label: "Day 1–3", title: "Profile Review", text: "We review your experience, skills and relevant work." },
  { icon: MessageCircleMore, label: "Day 3–5", title: "Initial Discussion", text: "A conversation about your background, goals and approach." },
  { icon: Laptop, label: "Day 5–8", title: "Practical Assessment", text: "A role-specific discussion or exercise focused on practical challenges." },
  { icon: Users, label: "Day 8–10", title: "Team & Working Style", text: "We discuss collaboration, responsibilities and mutual expectations." },
  { icon: FileCheck, label: "Day 10–14", title: "Final Decision & Offer", text: "We communicate the outcome and discuss next steps." },
];

/** Hiring steps on the careers page. */
export default function WhatToExpectSection() {
  return (
    <Section
      tone="soft"
      title="What to <span class='highlight'>Expect</span>"
      text="A transparent hiring process designed to understand your experience and how we could grow together."
    >
      <p className="mx-auto mb-10 flex w-fit items-center gap-3 rounded-xl bg-primary/[0.08] px-5 py-3 text-ink">
        <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" className="text-primary" />
        <span>Typical Timeline: <strong className="text-primary">10–14 Days</strong></span>
      </p>
      <Timeline items={STEPS} />
    </Section>
  );
}
