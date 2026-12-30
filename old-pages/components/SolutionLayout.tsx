import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import Container from "./Container";
import Heading from "./Heading";
import { ArtPanel, type ScreenArtProps } from "./ScreenArt";
import { CARD, CARD_HOVER, IconBox } from "./sections";

interface SolutionCard { icon: LucideIcon; title: string; text: string; href: string; cta: string; art: ComponentType<ScreenArtProps> }

/** Four cards in one row: picture, title, text and a link. */
export default function SolutionLayout({ title, subtitle, cards }: { title: string; subtitle: string; cards: SolutionCard[] }) {
  return (
    <section className="section-gap bg-surface">
      <Container>
        <Heading split heading={title} subheading={subtitle} centerHeading={false} />
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((c) => (
            <li key={c.title}>
              <Link href={c.href} className={`group flex h-full flex-col p-5 ${CARD} ${CARD_HOVER}`}>
                <ArtPanel art={c.art} />
                <span className="mt-5 flex min-h-12 items-center gap-3">
                  <IconBox icon={c.icon} />
                  <h3 className="card-title mb-0!">{c.title}</h3>
                </span>
                <p className="card-description mt-3!">{c.text}</p>
                <span className="mt-auto flex items-center justify-between gap-3 pt-5 font-bold leading-snug text-primary">
                  {c.cta}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 transition-colors duration-200 group-hover:bg-deep group-hover:text-white"><ArrowRight size={17} aria-hidden="true" /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
