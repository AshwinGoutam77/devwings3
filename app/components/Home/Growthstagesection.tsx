import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "../Container";
import Heading from "../Heading";
import Drawing from "../art/Drawing";
import { st1, st2, st3, st4 } from "../art/scenes";

const MARKS = [st1, st2, st3, st4];

interface Props { heading: string; subheading: string; cards: { title: string; desc: string; href: string; img: string; link: string }[]; bg?: string }

/** Four kinds of client, each with a photo cut on a slant and a small sign of its stage. */
export default function GrowthStageSection({ heading, subheading, cards, bg = "bg-white" }: Props) {
  return (
    <section className={`section-gap ${bg}`}>
      <Container>
        <div className="mx-auto mb-10 max-w-[700px] lg:mb-12"><Heading heading={heading} subheading={subheading} preventGap /></div>
        <div className="dw-stg">
          {cards.map((c, i) => (
            <article key={c.title} className="group dw-rise" style={{ "--i": i % 2 } as React.CSSProperties}>
              <Link href={c.href}>
                <div className="dw-im relative"><Image src={c.img} alt={c.title} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 44vw, 100vw" /></div>
                <div>
                  <Drawing art={MARKS[i]()} />
                  <h3 className="card-title">{c.title}</h3>
                  <p className="card-description">{c.desc}</p>
                  <span className="mt-3 inline-flex w-fit items-center gap-2 font-display font-bold text-primary">
                    {c.link}<ArrowRight size={18} strokeWidth={2} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
