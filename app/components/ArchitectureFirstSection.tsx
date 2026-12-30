import type { LucideIcon } from "lucide-react";
import Container from "./Container";
import Heading from "./Heading";
import { CARD, CARD_HOVER, IconBox, TextLink } from "./sections";

export interface ApproachStep { icon: LucideIcon; title: string; description: string }

/** Heading and links on the left, four open cards on the right. */
export default function ArchitectureFirstSection({ badge, bg = "bg-white", title, subtitle, steps, links = true }: { badge?: string; bg?: string; title: string; subtitle?: string; steps: ApproachStep[]; links?: boolean }) {
  return (
    <section className={`section-gap ${bg}`}>
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div>
            <Heading upText={badge} heading={title} subheading={subtitle} centerHeading={false} preventGap />
            {links && (
              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
                <TextLink href="/process">Explore Our Process</TextLink>
                <TextLink href="/technology">Explore Technology</TextLink>
              </div>
            )}
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {steps.map((s) => (
              <li key={s.title} className={`p-6 ${steps.length % 2 ? "sm:last:col-span-2" : ""} ${CARD} ${CARD_HOVER}`}>
                <IconBox icon={s.icon} className="mb-5" />
                <h3 className="card-title">{s.title}</h3>
                <p className="card-description">{s.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
