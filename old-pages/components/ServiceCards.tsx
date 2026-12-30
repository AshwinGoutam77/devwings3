import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import Container from "./Container";
import Heading from "./Heading";
import { ArtPanel, type ScreenArtProps } from "./ScreenArt";
import { CARD, CARD_HOVER, CheckList, IconBox } from "./sections";

export interface ServiceCard {
  icon: LucideIcon;
  title: string;
  text: string;
  points?: string[];
  href?: string;
  cta?: string;
  /** Picture from ScreenArt or ServiceArt */
  art?: ComponentType<ScreenArtProps>;
}

const COLS = { 2: "md:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" };

/** Card list with the icon beside the title, used by service and solution pages. */
export function ServiceCardList({ items, cols = 3 }: { items: ServiceCard[]; cols?: 2 | 3 | 4 }) {
  return (
    <ul className={`grid gap-5 ${COLS[cols]}`}>
      {items.map((s) => (
        <li key={s.title} className={`group relative flex flex-col p-6 ${CARD} ${CARD_HOVER}`}>
          <div className="mb-4 flex min-h-12 items-center gap-4">
            <IconBox icon={s.icon} />
            <h3 className="card-title mb-0!">{s.title}</h3>
          </div>
          <p className="card-description">{s.text}</p>
          {s.points && <CheckList items={s.points} className="mt-4" />}
          <div className="mt-auto">
            {s.art && <ArtPanel art={s.art} className="mt-5" />}
            <Link href={s.href ?? "/contact"} aria-label={s.cta ? undefined : `Discuss service: ${s.title}`} className="mt-5 inline-flex items-center gap-2 font-bold text-primary after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary">
              {s.cta ?? "Discuss Service"}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ServiceCards({ id, eyebrow = "Our Services", title, text, items, cols, soft = false, split = true, children }: {
  id?: string; eyebrow?: string; title: string; text: string; items: ServiceCard[]; cols?: 2 | 3 | 4; soft?: boolean; split?: boolean; children?: ReactNode;
}) {
  return (
    <section id={id} className={`section-gap scroll-mt-20 ${soft ? "bg-surface" : "bg-white"}`}>
      <Container>
        <Heading upText={eyebrow} heading={title} subheading={text} centerHeading={!split} split={split} />
        <ServiceCardList items={items} cols={cols} />
        {children}
      </Container>
    </section>
  );
}
