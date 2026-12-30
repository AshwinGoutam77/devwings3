import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { ShieldCheck, Target, Users } from "lucide-react";
import type { DocSection, Trail } from "@/utils/doc";
import { Arts } from "../site/art";
import { Cards, Deal, Doors, Faq, Shell, type Props } from "../site/blocks";
import { closing as CLOSING } from "../site/drawings";
import { HeroFrame } from "../site/Hero";
import type { Look } from "../site/plan";
import Site from "../site/Site";
import { A, Art, Btn, Head, NEW_TAB, no, Raw, rich, Tick } from "../site/ui";

/* One layout for every case study. The words and pictures of each project are in app/work/<project>/page.tsx. */

interface Item { icon: LucideIcon; title: string; text: string }
interface RelatedItem { field: string; title: string; text: string; href?: string; external?: boolean; image?: string; name: string }

export interface CaseStudy {
  eyebrow: string;
  /** The words in the second part are marked */
  title: [string, string];
  intro: string;
  site: { url: string; label: string };
  /** Store links, when the project includes an app */
  stores?: { label: string; url: string }[];
  desktop: { src: string; alt: string };
  phone?: { src: string; alt: string };
  metrics: { value: string; title: string; note: string }[];
  overview: { title: string; text: string[]; objectives: string[]; snapshot: [string, string][] };
  opportunity: { title: string; text: string; items: Item[] };
  solution: { title: string; text: string; items: Item[]; thinking: { title: string; text: string; steps: string[] } };
  change: { text: string; before: string; after: string; items: { title: string; text: string }[]; image: { src: string; alt: string } };
  process: { text: string; steps: [string, string, string, string] };
  impact: { title: string; text: string; items: Item[]; closing: string };
  related: RelatedItem[];
  faqs: { question: string; answer: string }[];
  closing: { title: string; text: string };
  processIcons: [LucideIcon, LucideIcon, LucideIcon, LucideIcon];
}

const NAV = [["Overview", "overview"], ["The Opportunity", "opportunity"], ["The Solution", "solution"], ["The Impact", "impact"]];
const STEP_NAMES = ["Assessment", "Blueprint", "Build", "Optimise & Grow"];
const BADGES: [LucideIcon, string][] = [[Users, "Expert Guidance"], [ShieldCheck, "No Obligation"], [Target, "Business-First Approach"]];

/** Titles in the data still carry a tag for the older two-colour headings */
const plain = (t: string) => t.replace(/<[^>]+>/g, "");
const look = (l: Partial<Look>): Look => ({ form: "", ground: "white", over: true, under: true, flip: false, nth: 0, ...l });
const section = (eyebrow: string, title: string, text: string, items: { title: string; text: string }[]): DocSection & { eyebrow: string } =>
  ({ type: "cards", eyebrow, title: plain(title), intro: [text], items: items.map(({ title, text }) => ({ title, text })) });

/** The real website of the client, with the phone view in front of it */
const Screens = ({ c }: { c: CaseStudy }) => (
  <div className={`scn ${c.phone ? "two" : ""}`}>
    <Image src={c.desktop.src} alt={c.desktop.alt} width={1600} height={900} preload sizes="(min-width:1000px) 48vw, 100vw" />
    {c.phone && <Image src={c.phone.src} alt={c.phone.alt} width={390} height={800} sizes="180px" />}
  </div>
);

export default function CaseStudyPage({ c, path, name }: { c: CaseStudy; path: string; name: string }) {
  const arts = new Arts();
  const p = (s: DocSection, l: Partial<Look>, id = ""): Props => ({ s, look: look(l), arts, id });
  const trail: Trail = [["Home", "/"], ["Our Work", "/work"], [name, path]];
  const steps = arts.scenes(STEP_NAMES.map((title, i) => ({ title, text: c.process.steps[i] })));
  return (
    <Site>
      <main className="xm cst">
        <div className="opn">
          <HeroFrame markup trail={trail} label={c.eyebrow} title={<>{c.title[0]} <mark>{c.title[1]}</mark></>} text={c.intro} picture={<Screens c={c} />}>
            <div className="a"><Btn href={c.site.url}>View Live Website</Btn><Btn href="#overview" line>Explore the Transformation</Btn></div>
            {c.stores && <ul className="sto">{c.stores.map((s) => <li key={s.url}><a href={s.url} {...NEW_TAB} className="xt">{s.label}</a></li>)}</ul>}
          </HeroFrame>
          <div className="xov">
            <section className="pad g-white pdb" id="overview">
              <div className="w">
                <div role="navigation" aria-label="On this page" className="otp">
                  <span>On this page</span>
                  <ul>{NAV.map(([label, id]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
                  <A href="/contact" className="xt">Discuss your project</A>
                </div>
                <dl className="mtr" aria-label="Results">
                  {c.metrics.map((m) => <div key={m.title}><dt>{m.title}<span>{m.note}</span></dt><dd>{m.value}</dd></div>)}
                </dl>
                <div className="cov">
                  <div><p className="ey">Project overview</p><h2>{plain(c.overview.title)}</h2>{c.overview.text.map((t) => <p key={t} className="xpa">{t}</p>)}</div>
                  <div className="obj"><h3>Business Objectives</h3><ul>{c.overview.objectives.map((t) => <li key={t}><Tick /><span>{t}</span></li>)}</ul></div>
                  <div className="snp"><h3>Project Snapshot</h3>
                    <dl>
                      {c.overview.snapshot.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{rich(v)}</dd></div>)}
                      <div><dt>Website</dt><dd><a href={c.site.url} {...NEW_TAB} className="xt">{c.site.label}</a></dd></div>
                    </dl>
                  </div>
                </div>
              </div>
            </section>

            <Doors {...p(section("The opportunity", c.opportunity.title, c.opportunity.text, c.opportunity.items), { ground: "ink" }, "opportunity")} />
            <Cards {...p(section("The strategy & solution", c.solution.title, c.solution.text, c.solution.items), { form: "list", under: false }, "solution")} />

            <section className="pad g-white thk pdb"><div className="w"><div className="dk">
              <div><p className="ey">The Thinking Behind the Transformation</p><h3>{c.solution.thinking.title}</h3><p>{c.solution.thinking.text}</p></div>
              <ol>{c.solution.thinking.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div></div></section>

            <Shell look={look({ ground: "mist" })} name="chg">
              <Head eyebrow="The digital transformation" title="See What Changed." intro={[c.change.text]} />
              <div className="baf xr"><div><h3>Before</h3><p>{c.change.before}</p></div><div className="dk"><h3>After</h3><p>{c.change.after}</p></div></div>
              <div className="cgi">
                <Image src={c.change.image.src} alt={c.change.image.alt} width={1200} height={800} sizes="(min-width:1000px) 50vw, 100vw" />
                <div>
                  <ol>{c.change.items.map((i, k) => <li key={i.title}><span className="no" aria-hidden="true">{no(k)}</span><div><h3>{i.title}</h3><p>{i.text}</p></div></li>)}</ol>
                  <Btn href={c.site.url}>Explore the Live Website</Btn>
                </div>
              </div>
            </Shell>

            <Shell look={look({})} name="clm">
              <Head eyebrow="Delivery process" title="Understanding First. Building With Purpose." intro={[c.process.text]} />
              <ol className="climb">{STEP_NAMES.map((t, i) => <li key={t}><Art name={steps[i]} className="iso" /><h3><small>Step {i + 1}</small> {t}</h3><p>{c.process.steps[i]}</p></li>)}</ol>
              <div className="ctr"><Btn href="/process">Explore Our Delivery Process</Btn></div>
            </Shell>

            <Deal {...p(section("The impact", c.impact.title, c.impact.text, c.impact.items), { ground: "ink", form: "deal" }, "impact")} />

            <Shell look={look({})} name="rcs">
              <p className="imc">{c.impact.closing}</p>
              <Head eyebrow="Related case studies" title="Different Challenges. Meaningful Transformations." />
              <ul>
                {c.related.map((r) => (
                  <li key={r.name}>
                    {r.image ? <Image src={r.image} alt="" width={900} height={600} sizes="(min-width:1000px) 45vw, 100vw" /> : <Art name={arts.pair({ title: r.title, text: `${r.text} website` }, "b")} />}
                    <div><p className="ey">{r.field}</p><h3>{r.title}</h3><p>{r.text}</p>{r.href && <A href={r.href} className="xt">{r.external ? "Visit Live Website" : "Read Case Study"}<span className="bsr">: {r.name}</span></A>}</div>
                  </li>
                ))}
              </ul>
              <div className="ctr"><Btn href="/work">View All Case Studies</Btn></div>
            </Shell>

            <Faq s={{ type: "faq", title: "Questions About the Transformation", faqs: c.faqs }} look={look({ ground: "mist", under: false })} id="" aside={
              <div className="stq dk"><h3>Still have a question?</h3><p>Tell us what your business needs to achieve. We’ll help you identify the right next step.</p><Btn href="/contact">Talk to Our Team</Btn></div>
            } />

            <section className="xen pad g-mist"><div className="w"><div className="xec dk">
              <div>
                <p className="ey">Let’s build what comes next</p><h2>{plain(c.closing.title)}</h2><p>{c.closing.text}</p>
                <div className="a"><Btn href="/contact">Discuss Your Project</Btn><Btn href="/services" line>Explore Our Services</Btn></div>
                <ul className="bdg">{BADGES.map(([I, label]) => <li key={label}><I strokeWidth={1.8} aria-hidden="true" /> {label}</li>)}</ul>
              </div>
              <Raw html={CLOSING.groups} />
            </div></div></section>
          </div>
        </div>
      </main>
    </Site>
  );
}
