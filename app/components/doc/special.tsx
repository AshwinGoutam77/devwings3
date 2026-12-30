import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "../Container";
import Heading from "../Heading";
import { IconBox } from "../sections";
import { ActionButton } from "../ui/Button";
import { rich } from "@/utils/rich";
import { Head, Shell, type BlockProps } from "./blocks";
import Drawing from "../art/Drawing";
import { TOPICS } from "../art/topics";
import { pickIcons } from "./icons";

/* Sections that only one page uses. */

const SOCIALS = [
  { label: "Prafull Gupta on LinkedIn", href: "https://www.linkedin.com/in/prafullgupta-devwings/", path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3 0-3-1.85-3s-2.13 1.45-2.13 2.9V21H10V9Z" },
];

/** Numbers on a light strip, used on About and Careers. */
export function FigureStrip({ items }: { items: { title: string; text?: string }[] }) {
  return (
    <dl className={`mt-12 grid gap-y-8 border-y border-[#d5dfd0] py-8 ${items.length === 4 ? "grid-cols-2 md:grid-cols-4 md:divide-x md:divide-primary/15" : "sm:grid-cols-3 sm:divide-x sm:divide-primary/15"}`}>
      {items.map((i) => (
        <div key={i.text} className="flex flex-col-reverse justify-end px-3 text-center">
          <dt className="mt-2 text-[15px] leading-snug text-body">{i.text}</dt>
          <dd className="font-display text-4xl font-bold tracking-tight text-ink sm:text-[44px]">{i.title}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FounderIntro({ s, tone }: BlockProps) {
  const figures = s.items!.filter((i) => /^\d/.test(i.title));
  const points = s.items!.filter((i) => !/^\d/.test(i.title));
  const icons = pickIcons(points);
  return (
    <Shell tone={tone}>
      <div className="grid items-center gap-10 lg:grid-cols-12 xl:gap-14">
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <div aria-hidden="true" className="absolute inset-y-6 -left-6 right-10 -skew-x-[14deg] rounded-[40px] bg-gradient-to-b from-primary/10 to-primary/[0.03]" />
          <Image src="/images/clarity-who-we-are.webp" alt="Prafull Gupta, founder of Devwings" width={620} height={700} sizes="(min-width:1024px) 40vw, 90vw" className="relative h-auto w-full rounded-2xl mix-blend-darken" />
          <div className="absolute bottom-6 right-0 rounded-xl border-l-4 border-lime-bg bg-ink px-4 py-3 text-white shadow-xl sm:-right-4">
            <p className="font-display font-bold leading-tight">Prafull Gupta</p>
            <p className="mt-0.5 text-sm">Founder, Devwings</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Head s={s} align="left" gap={false} />
          <ul className="mt-6">
            {points.map((p, i) => (
              <li key={p.title} className="flex items-start gap-4 border-b border-gray-200 py-5 last:border-0 last:pb-0">
                <IconBox icon={icons[i]} />
                <div>
                  <h3 className="card-title">{p.title}</h3>
                  <p className="card-description">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FigureStrip items={figures} />
    </Shell>
  );
}

export function FounderStory({ s, tone }: BlockProps) {
  return (
    <Shell tone={tone} id="prafull">
      <div className="grid items-center gap-7 rounded-3xl bg-deep p-6 text-white sm:grid-cols-[180px_1fr] sm:gap-10 sm:p-9 lg:grid-cols-[230px_1fr] lg:p-11">
        <div className="relative aspect-square w-full max-w-[230px] overflow-hidden rounded-3xl sm:[clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]">
          <Image src="/images/prafull-linkedin.jpeg" alt="Prafull Gupta" fill sizes="230px" className="object-cover object-[center_20%]" />
        </div>
        <div>
          <div className="flex items-center gap-4">
            <h2 className="text-[clamp(1.7rem,2.6vw,2.4rem)]! text-white!">{s.title}</h2>
            {SOCIALS.map((x) => (
              <a key={x.href} href={x.href} target="_blank" rel="noopener noreferrer" aria-label={x.label} className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/12 transition-colors hover:bg-lime-bg hover:text-ink">
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true"><path d={x.path} /></svg>
              </a>
            ))}
          </div>
          <p className="mt-1 font-semibold text-lime-bg">Founder, Devwings</p>
          {s.intro?.map((t) => <p key={t} className="mt-4 text-[17px] leading-relaxed text-white/90">{rich(t, true)}</p>)}
        </div>
      </div>
    </Shell>
  );
}

export function OwnProducts({ s, tone }: BlockProps) {
  const icons = pickIcons(s.items!);
  return (
    <Shell tone={tone}>
      <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-3">
        <div className="relative mx-auto w-full max-w-[420px] px-4 py-6">
          <div aria-hidden="true" className="absolute right-0 top-0 h-28 w-48 -skew-x-[18deg] rounded-[28px] bg-lime-bg" />
          <div aria-hidden="true" className="absolute bottom-0 left-10 h-20 w-40 -skew-x-[18deg] rounded-[24px] bg-lime-bg" />
          <Image src="/images/about-building-products.webp" alt="" width={700} height={725} sizes="(min-width:1024px) 30vw, 90vw" className="relative aspect-[29/30] w-full rounded-[32px] object-cover" />
        </div>
        <div className="lg:col-span-2">
          <Head s={s} align="left" gap={false} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-primary/15">
            {s.items!.map((i, k) => (
              <li key={i.title} className="flex items-start gap-3 sm:flex-col sm:px-5 sm:first:pl-0 sm:last:pr-0">
                <IconBox icon={icons[k]} />
                <div>
                  <h3 className="card-title">{i.title}</h3>
                  <p className="card-description">{i.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

/** Stays empty until a client approves a quote. Do not add invented reviews. */
export function QuoteArea({ s, tone }: BlockProps) {
  return (
    <Shell tone={tone}>
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-3xl border-2 border-dashed border-primary/25 px-6 py-12 text-center sm:py-16">
        <Drawing art={TOPICS.chat()} className="max-w-[230px]" />
        <Heading heading={s.title} preventGap />
        {s.intro?.map((t) => <p key={t} className="intro mt-0!">{t}</p>)}
      </div>
    </Shell>
  );
}

/** Article written before this website version, still online at its new address. */
const EARLIER = {
  title: "Why your company needs a digital marketing firm",
  href: "/insights/why-your-company-requirements-a-digital-marketing-firm",
  text: "How strategic expertise, coordinated marketing channels, analytics and ongoing optimisation support sustainable business growth.",
};
const COVERS = ["/images/expolore-articles.webp", "/images/growth-and-marketing-teams.webp"];

export function Articles({ s, tone }: BlockProps) {
  return (
    <Shell tone={tone} id="latest">
      <Head s={s} />
      <ul className="grid gap-x-12 gap-y-11 md:grid-cols-2">
        {[...s.items!, EARLIER].map((a, i) => (
          <li key={a.title} className="group relative flex flex-col">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[28px] bg-hero [clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]">
              <Image src={COVERS[i % COVERS.length]} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
            </div>
            <div className="pt-5">
              <h3 className="card-title flex items-start justify-between gap-3 text-xl!">
                <Link href={a.href!} className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-primary">{a.title}</Link>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              </h3>
              <p className="card-description">{a.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/** Dark photo band in the middle of the homepage. */
export function PhotoBanner({ s }: BlockProps) {
  return (
    <section className="section-gap relative isolate flex items-center overflow-hidden bg-deep lg:min-h-[480px]">
      <Image src="/images/home-mid-cta.webp" alt="" fill sizes="100vw" className="-z-20 hidden object-cover object-[77%_50%] lg:block xl:object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-deep from-35% via-deep/70 to-deep/10 lg:block" />
      <Container>
        <div className="max-w-2xl max-lg:mx-auto max-lg:text-center">
          <p className="eyebrow is-dark">Building something that matters?</p>
          <Heading heading={s.title} centerHeading={false} isDarkSection preventGap />
          <p className="subheading mt-4 text-white/90!">{s.intro![0]}</p>
          <ActionButton slug="/contact" className="mt-7 w-fit max-lg:mx-auto">Discuss a Project</ActionButton>
        </div>
      </Container>
    </section>
  );
}
