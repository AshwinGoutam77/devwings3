import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, X, type LucideIcon } from "lucide-react";
import Container from "../Container";
import Heading from "../Heading";
import { StepDiamond, StepSquare } from "../StepNode";
import { ActionButton } from "../ui/Button";
import { rich } from "@/utils/rich";

/* Shared building blocks for page sections. One icon box, one card, one spacing, everywhere. */

type Tone = "white" | "soft" | "dark";

interface SectionProps {
  id?: string;
  tone?: Tone;
  eyebrow?: string;
  /** Wrap the green words in <span class='highlight'> */
  title?: string;
  text?: string;
  align?: "center" | "left";
  children?: ReactNode;
}

export function Section({ id, tone = "white", eyebrow, title, text, align = "center", children }: SectionProps) {
  const bg = { white: "bg-white", soft: "bg-surface", dark: "bg-deep" }[tone];
  return (
    <section id={id} className={`section-gap scroll-mt-20 ${bg}`}>
      <Container>
        {title && (
          <div className={align === "center" ? "mx-auto max-w-4xl" : "max-w-3xl"}>
            <Heading upText={eyebrow} heading={title} subheading={text} centerHeading={align === "center"} isDarkSection={tone === "dark"} />
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

/** 48×48 rounded square with a 22px line icon. */
export function IconBox({ icon: Icon, dark = false, className = "" }: { icon: LucideIcon; dark?: boolean; className?: string }) {
  return (
    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${dark ? "bg-white/10 text-lime-bg" : "bg-primary/10 text-primary"} ${className}`}>
      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group/link inline-flex w-fit items-center gap-2 font-bold text-primary ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export const Tags = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((t) => (
      <li key={t} className="rounded-lg bg-primary/[0.08] px-2.5 py-1 text-[13px] font-medium text-ink">{t}</li>
    ))}
  </ul>
);

export const CARD = "rounded-2xl bg-white shadow-[0_0_0_1px_#e2e8df]";
export const CARD_HOVER = "transition-shadow duration-300 hover:shadow-[0_0_0_1px_#e2e8df,0_24px_46px_-26px_rgba(16,36,26,0.5)]";

export interface CardItem {
  icon: LucideIcon;
  title: string;
  text: string;
  tags?: string[];
  points?: string[];
  href?: string;
  cta?: string;
}

const COLS = {
  2: "md:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/** Cards with an icon, title and text. `row` puts the icon beside the text. */
export function CardGrid({ items, cols = 3, row = false, headingLevel: H = "h3" }: { items: CardItem[]; cols?: 2 | 3 | 4; row?: boolean; headingLevel?: "h3" | "h4" }) {
  // Five or eight cards in three columns: the last two share the row, so no gap is left
  const pair = cols === 3 && items.length % 3 === 2;
  return (
    <ul className={`grid gap-4 lg:gap-5 ${pair ? "sm:grid-cols-2 lg:grid-cols-6" : COLS[cols]}`}>
      {items.map((c, i) => (
        <li key={c.title} className={`flex h-full ${pair ? (i >= items.length - 2 ? "lg:col-span-3" : "lg:col-span-2") : ""} ${row ? "gap-4 p-5 sm:p-6" : "flex-col p-6 lg:p-7"} ${CARD} ${CARD_HOVER}`}>
          <IconBox icon={c.icon} className={row ? "" : "mb-5"} />
          <div className="flex min-w-0 flex-1 flex-col">
            <H className="card-title">{c.title}</H>
            <p className="card-description">{rich(c.text)}</p>
            {c.points && <CheckList items={c.points} className="mt-4" />}
            {c.tags && <div className="mt-4"><Tags items={c.tags} /></div>}
            {c.href && <div className="mt-auto pt-5"><TextLink href={c.href}>{c.cta ?? "Learn More"}</TextLink></div>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items, className = "", dark = false, cols = 1, negative = false }: { items: string[]; className?: string; dark?: boolean; cols?: 1 | 2; /** Cross instead of tick, for lists of things to avoid */ negative?: boolean }) {
  const Mark = negative ? X : Check;
  return (
    <ul className={`grid gap-x-6 gap-y-2.5 ${cols === 2 ? "sm:grid-cols-2" : ""} ${className}`}>
      {items.map((t) => (
        <li key={t} className={`flex items-start gap-3 text-[15px] leading-6 ${dark ? "text-white" : "text-ink"}`}>
          <Mark className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-lime-bg" : negative ? "text-muted" : "text-primary"}`} strokeWidth={2.2} aria-hidden="true" />
          <span className="min-w-0">{rich(t, dark)}</span>
        </li>
      ))}
    </ul>
  );
}

const STEP_WIDTH: Record<number, string> = { 2: "lg:max-w-3xl", 3: "lg:max-w-5xl" };

/** Steps in the site's one step design: green diamonds in a row on desktop, a vertical list on phones. */
export function Timeline({ items }: { items: { icon: LucideIcon; label?: string; title: string; text?: string }[] }) {
  const edge = `${50 / items.length}%`;
  return (
    <ol className={`relative mx-auto grid lg:grid-flow-col lg:auto-cols-fr lg:gap-5 lg:pt-4 ${STEP_WIDTH[items.length] ?? ""}`}>
      <li aria-hidden="true" role="presentation" className="absolute top-[52px] hidden border-t-[3px] border-primary lg:block" style={{ left: edge, right: edge }} />
      {items.map((s, i) => (
        <li key={s.title} className="group relative flex items-start gap-4 sm:gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
          <div className="hidden lg:mb-10 lg:block"><StepDiamond><s.icon size={30} strokeWidth={1.6} /></StepDiamond></div>
          <div className="contents lg:hidden"><StepSquare last={i === items.length - 1}><s.icon size={30} strokeWidth={1.6} /></StepSquare></div>
          <div className={`pt-1 lg:pb-0 lg:pt-0 ${i < items.length - 1 ? "pb-4" : ""}`}>
            {s.label && <p className="mb-1 text-sm font-bold text-primary">{s.label}</p>}
            <h3 className="card-title">{s.title}</h3>
            {s.text && <p className="card-description lg:mx-auto lg:max-w-[300px]">{rich(s.text)}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

export interface WorkItem { image: string; alt: string; label: string; title: string; text?: string; tags?: string[]; href?: string; cta?: string }

/** Client project cards. */
export function WorkCards({ items }: { items: WorkItem[] }) {
  const one = items.length === 1; // a single project becomes one wide card
  return (
    <ul className={`grid gap-5 ${one ? "mx-auto max-w-5xl" : items.length % 2 === 0 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"}`}>
      {items.map((w) => (
        <li key={w.title} className={`group relative flex flex-col overflow-hidden ${one ? "md:grid md:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]" : `${CARD} ${CARD_HOVER}`}`}>
          <div className={`relative aspect-[16/10] overflow-hidden bg-[#e9efe6] ${one ? "rounded-[28px] md:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]" : ""}`}>
            {w.image
              ? <Image src={w.image} alt={w.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
              // No approved picture yet: the client's name on a plain panel
              : <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center bg-deep font-display text-4xl font-bold text-lime-bg">{w.title}</span>}
          </div>
          <div className={`flex flex-1 flex-col ${one ? "pt-6 md:justify-center md:pl-9 md:pt-0" : "p-6"}`}>
            <p className="mb-2 text-sm font-semibold text-primary">{w.label}</p>
            <h3 className="card-title">{w.title}</h3>
            {w.text && <p className="card-description">{w.text}</p>}
            {w.tags && <div className="mt-4"><Tags items={w.tags} /></div>}
            {w.href && <div className="mt-auto pt-5">
              <Link href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-2 font-bold text-primary after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary">
                {w.cta}
                <span className="sr-only">: {w.title}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>}
          </div>
        </li>
      ))}
    </ul>
  );
}

const LOGOS = [
  ["kpi", "KPI Mining Solutions"], ["big-bang", "Big Bang"], ["promotex", "Promotex"], ["watec", "Watec"],
  ["wcg", "World Caregivers"], ["tefron", "Tefron"], ["vetradent", "Vetradent"],
];

export function LogoStrip({ title = "Trusted by Ambitious Teams." }: { title?: string }) {
  return (
    <div>
      {title && <p className="mb-5 text-center font-display text-xl font-bold text-ink">{title}</p>}
      <ul className="flex flex-wrap justify-center gap-3">
        {LOGOS.map(([file, name]) => (
          <li key={file} className={`flex h-[76px] w-[calc(50%-6px)] items-center justify-center px-5 sm:w-[168px] ${CARD}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/logos/${file}.webp`} alt={name} loading="lazy" className="max-h-9 max-w-full object-contain" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Comparison table. Each row becomes a small stack on phones, so nothing is hidden. */
export function CompareTable({ head, rows, caption }: { head: string[]; rows: string[][]; caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table role="table" className="w-full border-collapse text-left text-[15px] max-sm:block max-sm:border-t-[3px] max-sm:border-primary">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row" className="border-b-[3px] border-primary">
            {head.map((h) => <th key={h} role="columnheader" scope="col" className="px-5 py-3.5 font-display font-bold text-ink">{h || <span className="sr-only">Compare</span>}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {rows.map((r) => (
            <tr key={r[0]} role="row" className="border-b border-[#d5dfd0] max-sm:block max-sm:py-5">
              {r.map((c, i) => i === 0
                ? <th key={i} role="rowheader" scope="row" className={`px-5 py-3 font-semibold text-ink max-sm:block max-sm:p-0 max-sm:font-display max-sm:text-lg max-sm:font-bold`}>{rich(c)}</th>
                : (
                  <td key={i} role="cell" className={`px-5 py-3 text-body max-sm:block max-sm:px-0 max-sm:pb-0 max-sm:pt-3`}>
                    <span aria-hidden="true" className="mb-0.5 block text-sm font-semibold text-primary sm:hidden">{head[i]}</span>
                    {rich(c)}
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Wide strip that links to a related page. */
export function BridgeBanner({ title, text, href, cta }: { title: string; text: string; href: string; cta: string }) {
  return (
    <div className="flex flex-col gap-6 rounded-2xl bg-hero p-7 sm:p-9 md:flex-row md:items-center md:justify-between">
      <div className="max-w-2xl">
        <Heading heading={title} subheading={text} centerHeading={false} preventGap />
      </div>
      <ActionButton slug={href} className="w-fit shrink-0">{cta}</ActionButton>
    </div>
  );
}
