import type { ReactNode } from "react";
import pages from "@/content/pages.json";
import type { Doc } from "@/utils/doc";
import JsonLd from "../JsonLd";
import { Arts } from "./art";
import Assessment from "./Assessment";
import * as B from "./blocks";
import { closing as CLOSING, OWN } from "./drawings";
import Hero, { JUMP } from "./Hero";
import { plan } from "./plan";
import Site from "./Site";
import * as S from "./special";
import { Btn, Raw, rich, slugify } from "./ui";

export type Slots = Record<string, (props: B.Props) => ReactNode>;

/** Photos of the four audience pages */
const PHOTOS: Record<string, string> = {
  "/startups-founders": "/images/startups-founders-core-capabilities-challenge-light.webp",
  "/businesses-brands": "/images/core-capabilities-challenge-light.webp",
  "/scale-ups-enterprise": "/images/scale-ups-enterprise-core-capabilities-challenge-light.webp",
  "/agencies-studios": "/images/agencies-studios-core-capabilities-challenge-light.webp",
};

const NAMES = Object.fromEntries(pages.map((p) => [p.path, p.name]));

function Block({ page, ...p }: B.Props & { page: Doc }) {
  const { s } = p;
  switch (s.type) {
    case "overview": return <B.Overview {...p} />;
    case "cards": return <B.Cards {...p} />;
    case "challenge": return <B.Challenge {...p} />;
    case "approach": return p.look.form === "deal" ? <B.Deal {...p} /> : <B.Panels {...p} />;
    case "openList": return <B.Doors {...p} />;
    case "iconList": return <B.PhotoList {...p} />;
    case "photoCards": return <B.PhotoCards {...p} photo={PHOTOS[page.path]} />;
    case "related": return <B.Related {...p} />;
    case "table": return <B.Table {...p} />;
    case "steps": case "process": return <B.Steps {...p} />;
    case "checklist": return <B.Checklist {...p} />;
    case "text": return <B.Text {...p} />;
    case "fit": return <B.Fit {...p} />;
    case "band": return <B.Band {...p} />;
    case "questions": return <B.Questions {...p} />;
    case "sample": return <B.Sample {...p} />;
    case "work": return <B.Work {...p} />;
    case "carousel": return <B.Gallery {...p} />;
    case "figures": return <B.Figures {...p} />;
    case "stages": return <B.Stages {...p} />;
    case "industries": return <B.Industries {...p} />;
    case "faq": return <B.Faq {...p} />;
    case "showcase": return <S.Showcase {...p} />;
    case "founder portrait, points and figures": return <S.FounderIntro {...p} />;
    case "founder": return <S.FounderStory {...p} />;
    case "photo and values": return <B.PhotoList {...p} photo="/images/about-building-products.webp" />;
    case "quote area": return <S.QuoteArea {...p} />;
    case "article list": return <S.Articles {...p} />;
    case "assessment":
      return (
        <B.Shell look={p.look} name="asm" id="assessment">
          <div><h2>{s.title}</h2><p className="xpa">Answer each question with Yes, Partly or No. Our advice appears when the answer is Partly or No.</p></div>
          <Assessment id={slugify(s.title)} questions={s.items!.map((i) => ({ ...i, label: i.href && NAMES[i.href] }))} />
        </B.Shell>
      );
    default: throw new Error(`No design for "${s.type}" on ${page.path}`);
  }
}

/** The short answer directly under the first screen. Its words light up while the visitor scrolls. */
const Answer = ({ q, a, under }: { q: string; a: string; under: boolean }) => (
  <section className={`pad ${under ? "pdb" : ""}`}><div className="w xwh"><h2>{q}</h2><p>{rich(a)}</p></div></section>
);

export function Closing({ title, text, children, drawing = "plan" }: { title: string; text?: string; children: ReactNode; drawing?: keyof typeof CLOSING }) {
  return (
    <section className="xen crv pad"><div className="w"><div className="xec dk">
      <div><h2>{title}</h2>{text && <p>{text}</p>}<div className="a">{children}</div></div>
      <Raw html={CLOSING[drawing]} />
    </div></div></section>
  );
}

const DRAWINGS = Object.keys(CLOSING) as (keyof typeof CLOSING)[];

/** Any page of the website, drawn from its content file. */
export default function Page({ page, slots = {}, hero, closing = true }: { page: Doc; slots?: Slots; hero?: ReactNode; closing?: boolean }) {
  const looks = plan(page), arts = new Arts(), own = OWN[page.path] ?? {};
  const end = closing && page.closing;
  if (looks.length) looks[looks.length - 1].under = true;
  const drawing = page.path === "/product-engineering" ? "plan" : page.path === "/solutions/business-portals" ? "portal" : DRAWINGS[page.path.length % DRAWINGS.length];
  return (
    <Site>
      <main className="xm">
        <JsonLd data={{ "@context": "https://schema.org", "@graph": page.schema }} />
        <div className="opn">
          {hero ?? <Hero page={page} />}
          <div className="xov">
            {page.answer && <Answer {...page.answer} under={looks[0]?.over ?? true} />}
            {page.sections.map((s, i) => {
              const p: B.Props = { s, look: looks[i], arts, id: "", own: own[i] };
              const slot = slots[s.type];
              return slot ? <div key={i} className="slt">{slot(p)}</div> : <Block key={i} page={page} {...p} />;
            })}
            {end && <Closing title={end.title} text={end.text} drawing={drawing}><Btn href={JUMP[page.path] ?? "/contact"}>{end.button}</Btn></Closing>}
          </div>
        </div>
      </main>
    </Site>
  );
}
