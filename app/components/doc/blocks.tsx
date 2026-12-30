import { INDUSTRY_ART } from "../IndustryArt";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Plus } from "lucide-react";
import Container from "../Container";
import Heading from "../Heading";
import Drawing from "../art/Drawing";
import Duo from "../art/Duo";
import type { Art } from "../art/kit";
import QuestionList from "../art/Questions";
import { OpenGrid, Paper, Signature, StepPath, TickLines } from "../art/parts";
import { brief } from "../art/scenes";
import { miniArt, pickArt, TOPICS } from "../art/topics";
import { CARD, WorkCards } from "../sections";
import { rich } from "@/utils/rich";
import type { DocSection } from "@/utils/doc";
import { iconName, pickIcons } from "./icons";
import { work } from "./works";

export type Tone = "white" | "soft";
export const BG = { white: "bg-white", soft: "bg-surface" };

export interface BlockProps {
  s: DocSection;
  tone: Tone;
  /** How many blocks of this type came before it on the page, so repeated types can change shape */
  nth: number;
  /** The large drawing of the section, chosen by the page so none repeats */
  art?: Art;
}

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Shell({ tone, id, children }: { tone: Tone; id?: string; children: ReactNode }) {
  return <section id={id} className={`section-gap scroll-mt-20 ${BG[tone]}`}><Container>{children}</Container></section>;
}

export function Head({ s, align = "center", dark = false, gap = true }: { s: Pick<DocSection, "title" | "intro">; align?: "center" | "left"; dark?: boolean; gap?: boolean }) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto max-w-4xl text-center" : "max-w-3xl"} ${gap ? "mb-9 lg:mb-12" : ""}`}>
      <Heading heading={s.title} centerHeading={center} isDarkSection={dark} preventGap />
      {s.intro?.map((t) => <p key={t} className={`subheading mt-4 ${dark ? "text-white/90!" : ""}`}>{rich(t, dark)}</p>)}
    </div>
  );
}

/** Second-layer content: one line that opens with a tap. The closed text stays in the page, so search engines can read it. */
function Tap({ s, tone, dark = false, children }: { s: DocSection; tone: Tone; dark?: boolean; children: ReactNode }) {
  return (
    <section id={slugify(s.title)} className={`scroll-mt-20 py-6 lg:py-8 ${BG[tone]}`}>
      <Container>
        <details className={`group/tap overflow-hidden ${dark ? "rounded-2xl bg-deep" : CARD}`}>
          <summary className={`flex cursor-pointer list-none items-center justify-between gap-5 rounded-2xl p-5 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-primary sm:px-8 sm:py-7 [&::-webkit-details-marker]:hidden ${dark ? "hover:bg-white/5" : "hover:bg-hero"}`}>
            <span className="flex min-w-0 items-center gap-6">
              <span className="hidden sm:block"><Drawing art={miniArt(iconName(pickIcons([s])[0]), s.title.length)} /></span>
              <Heading heading={s.title} centerHeading={false} isDarkSection={dark} isAnimate={false} preventGap />
            </span>
            <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-[transform,background-color] duration-300 group-open/tap:rotate-45 ${dark ? "bg-lime-bg text-ink" : "bg-primary/10 text-primary group-open/tap:bg-lime-bg group-open/tap:text-ink"}`}>
              <Plus size={22} strokeWidth={2} />
            </span>
          </summary>
          <div className={`border-t px-5 pb-7 pt-6 sm:px-8 sm:pb-9 sm:pt-7 ${dark ? "border-white/15" : "border-gray-200"}`}>
            {s.type !== "text" && s.intro?.map((t) => <p key={t} className={`mb-6 max-w-[72ch] ${dark ? "text-white/90" : "text-body"}`}>{rich(t, dark)}</p>)}
            {children}
          </div>
        </details>
      </Container>
    </section>
  );
}

/* ---------- Points with drawings ---------- */

export function Cards({ s, tone, nth }: BlockProps) {
  const items = s.items!;
  // The second group on a page is a list beside one large drawing, so the two groups never look the same
  const list = nth % 2 === 1 && items.length > 2;
  return (
    <Shell tone={tone}>
      <Head s={s} />
      {list
        ? <Duo arts={pickArt(items)} items={items.map((i) => ({ id: i.id, title: i.title, text: i.text && rich(i.text), href: i.href }))} />
        : <OpenGrid items={items} />}
    </Shell>
  );
}

/** Compact links to the pages a visitor may want next. */
export function Related({ s, tone }: BlockProps) {
  const icons = pickIcons(s.items!);
  return (
    <Shell tone={tone}>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
        <Head s={s} align="left" gap={false} />
        <ul className="grid gap-x-10 border-t border-gray-200 sm:grid-cols-2">
          {s.items!.map((i, k) => {
            return (
              <li key={i.title} className="border-b border-gray-200">
                <Link href={i.href!} className="group flex h-full items-center gap-4 py-5 outline-none focus-visible:rounded-xl focus-visible:ring-3 focus-visible:ring-primary/40">
                  <Drawing art={miniArt(iconName(icons[k]), k)} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold leading-snug text-ink transition-colors group-hover:text-primary">{i.title}</span>
                    {i.text && <span className="mt-1 block text-[15px] leading-6 text-body">{i.text}</span>}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </Shell>
  );
}

/* ---------- Lists and text ---------- */

/** Boxes the visitor can tick. Nothing is saved or sent. */
function TickList({ items, cols = 1 }: { items: string[]; cols?: 1 | 2 }) {
  return (
    <ul className={`grid gap-x-8 gap-y-1 ${cols === 2 ? "sm:grid-cols-2" : ""}`}>
      {items.map((t) => (
        <li key={t}>
          <label className="group flex min-h-11 cursor-pointer items-start gap-3 rounded-lg px-2 py-2.5 text-[15px] leading-6 text-ink transition-colors hover:bg-hero has-focus-visible:ring-3 has-focus-visible:ring-primary/50">
            <input type="checkbox" autoComplete="off" className="peer sr-only" />
            <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-primary bg-white text-transparent transition-colors group-has-checked:bg-primary group-has-checked:text-white">
              <Check size={16} strokeWidth={3} />
            </span>
            <span className="min-w-0 transition-colors group-has-checked:text-muted group-has-checked:line-through">{t}</span>
          </label>
        </li>
      ))}
    </ul>
  );
}

export function Checklist({ s, tone, nth, art }: BlockProps) {
  const { negative } = s;
  const lines = (two: boolean) => (s.tick ? <TickList items={s.list!} cols={two ? 2 : 1} /> : <TickLines items={s.list!} two={two} negative={negative} />);
  if (s.tap) return <Tap s={s} tone={tone}>{lines(true)}</Tap>;
  if (nth % 2 === 1) {
    return (
      <Shell tone={tone} id={slugify(s.title)}>
        <Head s={s} />
        <div className="mx-auto max-w-6xl">{lines(true)}</div>
      </Shell>
    );
  }
  return (
    <Shell tone={tone} id={slugify(s.title)}>
      <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <div>
          <Head s={s} align="left" gap={false} />
          <Drawing art={art!} className="mt-9 hidden max-w-[300px] lg:block" />
        </div>
        <Paper foot={/writing|agree|\bown\b|ownership/i.test(s.title) && <Signature />}>{lines(false)}</Paper>
      </div>
    </Shell>
  );
}

export function Text({ s, tone, nth, art }: BlockProps) {
  if (s.tap) return <Tap s={s} tone={tone}><div className="grid gap-4">{s.intro?.map((t) => <p key={t} className="intro mt-0!">{rich(t)}</p>)}</div></Tap>;
  return (
    <Shell tone={tone}>
      <div className="dw-knowg">
        <div>
          <Heading heading={s.title} centerHeading={false} preventGap />
          <div className="mt-5 grid gap-4">{s.intro?.map((t) => <p key={t} className="intro mt-0!">{rich(t)}</p>)}</div>
        </div>
        <Drawing art={art!} className={`mx-auto max-w-[440px] max-lg:max-w-[300px] ${nth % 2 ? "lg:order-first" : ""}`} />
      </div>
    </Shell>
  );
}

export function Band({ s, tone, drawing, art }: BlockProps & { drawing?: ReactNode }) {
  return (
    <Shell tone={tone}>
      <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-[#0f2a17] via-[#14381d] to-[#1d5a1f] p-7 sm:p-10 lg:min-h-[208px] lg:content-center">
        <div className="max-w-4xl lg:pr-[33%] xl:pr-[30%]"><Head s={s} align="left" dark gap={false} /></div>
        {drawing ?? <div className="dw-bandart"><Drawing art={art!} /></div>}
      </div>
    </Shell>
  );
}

export function Questions({ s, tone }: BlockProps) {
  if (s.tap) {
    return (
      <Tap s={s} tone={tone} dark>
        <ol className="grid gap-x-12 sm:grid-cols-2">
          {s.list!.map((q, i) => (
            <li key={q} className="flex items-start gap-5 py-3 text-white">
              <span aria-hidden="true" className="w-9 shrink-0 font-display text-3xl font-bold leading-none text-lime-bg">{i + 1}</span>
              <span className="font-display text-lg font-semibold leading-snug sm:text-xl">{rich(q, true)}</span>
            </li>
          ))}
        </ol>
      </Tap>
    );
  }
  return (
    <section className="section-gap bg-deep">
      <Container>
        <QuestionList head={<Head s={s} align="left" dark gap={false} />} drawing={<Drawing art={brief(s.list!.length)} />} items={s.list!.map((q) => rich(q, true))} />
      </Container>
    </section>
  );
}

/* ---------- Tables, steps, photos ---------- */

/** Each row becomes a small stack on phones, so nothing is hidden. */
export function Table({ s, tone }: BlockProps) {
  const head = s.head!, rows = s.rows!;
  const icons = pickIcons(rows.map(([title]) => ({ title })));
  const wide = head.length > 4; // no room for drawings beside five or more columns
  return (
    <Shell tone={tone}>
      <Head s={s} />
      <div className={`mx-auto overflow-x-auto ${head.length > 3 ? "" : "max-w-6xl"}`}>
        <table role="table" className="dw-table">
          <caption className="sr-only">{s.title}</caption>
          <thead role="rowgroup">
            <tr role="row">{head.map((h) => <th key={h} role="columnheader" scope="col">{h || <span className="sr-only">Compare</span>}</th>)}</tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map((r, k) => (
              <tr key={r[0]} role="row">
                {r.map((c, i) => i === 0
                  ? <th key={i} role="rowheader" scope="row"><div>{!wide && <Drawing art={miniArt(iconName(icons[k]), k)} />}<span>{rich(c)}</span></div></th>
                  : <td key={i} role="cell"><span aria-hidden="true" className="dw-lab">{head[i]}</span>{rich(c)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Shell>
  );
}

export function Overview({ s, tone, nth, art, flip = false }: BlockProps & { flip?: boolean }) {
  const right = (nth % 2 === 1) !== flip;
  return (
    <Shell tone={tone}>
      <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
        <div className={`dw-photo ${right ? "dw-right lg:order-2" : ""}`}>
          <div className="dw-cut"><Image src={s.photo!} alt="" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover object-[50%_30%]" /></div>
          <div className="dw-float"><Drawing art={art!} /></div>
        </div>
        <div>
          <Head s={s} align="left" gap={false} />
          <div className="mt-6 border-t border-[#dbe5d6]"><TickLines items={s.list!} /></div>
        </div>
      </div>
    </Shell>
  );
}

export function Steps({ s, tone }: BlockProps) {
  return <Shell tone={tone}><Head s={s} /><StepPath items={s.items!} /></Shell>;
}

export function Fit({ s, tone }: BlockProps) {
  return (
    <Shell tone={tone}>
      <Head s={s} />
      <div className="dw-fit">
        <div><Drawing art={TOPICS.check()} /><h3 className="card-title">{s.labels![0]}</h3><TickLines items={s.good!} /></div>
        <div><Drawing art={TOPICS.steer()} /><h3 className="card-title text-white!">{s.labels![1]}</h3><TickLines items={s.other!} dark negative /></div>
      </div>
    </Shell>
  );
}

/* ---------- Work ---------- */

export const Work = ({ s, tone }: BlockProps) => (
  <Shell tone={tone} id={slugify(s.title)}><Head s={s} /><WorkCards items={s.items!.map((i) => work(i.title, i.label, i.text))} /></Shell>
);

export function Figures({ s, tone }: BlockProps) {
  const arts = pickArt(s.items!.map((i) => ({ title: i.text! })));
  return (
    <Shell tone={tone} id="results">
      <Head s={s} />
      <dl className="dw-figs">
        {s.items!.map((i, k) => (
          <div key={i.title}>
            <dt className="mt-2 text-[17px] text-body">{i.text}</dt>
            <dd className="font-display text-5xl font-bold tracking-tight text-ink lg:text-6xl">{i.title}</dd>
            <Drawing art={arts[k]} />
          </div>
        ))}
      </dl>
    </Shell>
  );
}

/** Process page: what happens in a stage, what the client holds after it and what we need. */
export function Stages({ s, tone }: BlockProps) {
  const arts = pickArt(s.items!.map((i) => ({ title: i.title, text: i.text })));
  return (
    <Shell tone={tone}>
      <Head s={s} />
      <ol className="dw-stages">
        {s.items!.map((i, k) => {
          const [text, hold, need] = i.text!.split(/\s*(?:You hold|We need):\s*/);
          return (
            <li key={i.title}>
              <Drawing art={arts[k]} />
              <div>
                <h3 className="card-title"><span className="text-primary">{k + 1}.</span> {i.title}</h3>
                <p className="card-description">{text}</p>
              </div>
              {[["You hold", hold], ["We need", need]].map(([label, t]) => (
                <div key={label} className="border-l-[3px] border-[#c9e2b9] pl-5 lg:pl-6">
                  <p className="mb-1.5 text-sm font-bold text-primary">{label}</p>
                  <p className="card-description">{t.charAt(0).toUpperCase() + t.slice(1)}</p>
                </div>
              ))}
            </li>
          );
        })}
      </ol>
    </Shell>
  );
}

export function Industries({ s, tone }: BlockProps) {
  return (
    <Shell tone={tone}>
      <Head s={s} />
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
        {s.items!.map((i) => {
          const Picture = INDUSTRY_ART[i.title];
          return (
            <li key={i.title} className="group relative">
              <div className="overflow-hidden rounded-[26px] bg-gradient-to-br from-[#dcecd4] to-[#f3f8f0] pt-6 [clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]">
                <Picture className="h-44 w-full transition-transform duration-300 group-hover:scale-105" />
              </div>
              <h3 className="card-title mt-5 flex items-start justify-between gap-3">
                <Link href={i.href!} className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-primary">{i.title}</Link>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </h3>
              <p className="card-description">{i.text}</p>
            </li>
          );
        })}
      </ul>
    </Shell>
  );
}
