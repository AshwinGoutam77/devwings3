import Image from "next/image";
import Container from "./Container";
import Heading from "./Heading";
import { CARD, CheckList, TextLink } from "./sections";

export interface OpenListItem { title: string; points?: string[]; href?: string; cta?: string }

/** Heading beside a photo, then numbered cards with every point open. */
export default function ApproachTimelineSection({ title, text, photo, items, bg = "bg-surface" }: { title: string; text?: string; photo: string; items: OpenListItem[]; bg?: string }) {
  return (
    <section className={`section-gap ${bg}`}>
      <Container>
        <div className="mb-8 grid items-center gap-8 lg:mb-10 lg:grid-cols-2 lg:gap-16">
          <Heading
            heading={title}
            subheading={text}
            centerHeading={false}
            preventGap
          />
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-card-light lg:aspect-[2/1]">
            <Image src={photo} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover object-[50%_35%]" />
          </div>
        </div>
        <ol className="grid gap-5 md:grid-cols-2">
          {items.map((s, i) => (
            <li key={s.title} className={`flex flex-col p-6 sm:p-7 ${CARD}`}>
              <div className="mb-5 flex min-h-12 items-center gap-4">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-display text-lg font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="card-title mb-0!">{s.title}</h3>
              </div>
              {s.points && <CheckList items={s.points} />}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
