import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { work } from "../components/doc/works";
import { menus } from "../components/menu";
import type { Doc } from "@/utils/doc";
import { rich } from "@/utils/rich";
import steps from "@/content/pages/process.json";
import tech from "@/content/pages/technology.json";
import { Architecture, Automation, Screens, SearchEntry, TOOLS } from "./diagrams";
import Enquiry from "./Enquiry";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import { Button, Seen } from "./kit";
import { to } from "./links";
import Questions from "./Questions";
import Strip from "./Strip";
import bigbang from "./work/bigbang.webp";
import kpi from "./work/kpi.webp";
import pippip from "./work/pippip.webp";
import wcg from "./work/wcg.webp";
import d from "./draft.module.css";
import s from "./home.module.css";

/* Homepage draft: photographs of the work, exact diagrams, real client websites. Words come from content/pages/home.json. */

const HERO = [
  { image: "/images/scale-ups-enterprise-hero-image.webp", alt: "Two colleagues beside a software architecture plan on a large screen", focus: "46% 50%" },
  { image: "/images/digital-experience-hero-image.webp", alt: "Two colleagues checking a website on a wide monitor, a laptop and a tablet", focus: "62% 50%" },
  { image: "/images/businesses-brands-hero-image.webp", alt: "Two colleagues discussing a business website on a laptop", focus: "50% 50%" },
  { image: "/images/expolore-process.webp", alt: "A desk with a project plan on a laptop and a workflow drawn in a notebook", focus: "40% 60%" },
];
const LOGOS = [["kpi", "KPI Mining Solutions"], ["big-bang", "Big Bang"], ["promotex", "Promotex"], ["watec", "Watec"], ["wcg", "World Caregivers"], ["tefron", "Tefron"], ["vetradent", "Vetradent"], ["pip-pip-yalah", "Pip Pip Yalah"], ["metro-test", "Metrotest"]];
const CONCEPTS = ["desktop-1", "mobile-2", "desktop-2", "mobile-1", "desktop-4", "desktop-5", "mobile-5", "desktop-3", "mobile-3", "mobile-4"];
/* Screens captured from the live client websites. */
const SCREENS: Record<string, StaticImageData> = { "Pip Pip Yalah": pippip, "KPI Digital": kpi, "World Caregivers": wcg, "Big Bang": bigbang };
const ORDER = ["KPI Digital", "Metrotest", "Pip Pip Yalah", "World Caregivers", "Big Bang"];
const INDUSTRIES = [["Healthcare", "/industries/healthcare"], ["Education", "/industries/education"], ["Travel and transport", "/industries/travel-transport"], ["Industrial and manufacturing", "/industries/industrial"]];
const GROUPS = menus.find((m) => m.key === "services")!.groups;
/* Where each stage starts and how far it runs on the plan, in percent. The build bar shows the longer end of the range. */
const BARS = [[0, 5], [5, 10], [15, 62], [77, 23]];

const Arrow = () => <svg className={s.arrow} width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 10h14M11 4l6 6-6 6" /></svg>;

export default function HomeDraft({ page }: { page: Doc }) {
  const [figures, services, situations, founder, audience, decision, concepts, clients, process, questions, straight, learn, faq, contact] = page.sections;
  const projects = ORDER.map((n) => clients.items!.find((i) => i.title === n)!).map((i) => work(i.title, i.label, i.text));
  const stack = tech.sections.find((x) => x.type === "table")!;
  const times = steps.sections.find((x) => x.type === "process")!;
  const visuals = [<Architecture key="0" />, <Screens key="1" />, <SearchEntry key="2" title={page.seo.title} text={page.seo.description} />, <Automation key="3" />];

  return (
    <div className={`${d.page} ${s.home}`}>
      <Header />
      <main id="main">
        <Hero slides={services.items!.map((i, k) => ({ title: i.title, href: i.href!, text: i.text!, ...HERO[k] }))}>
          <h1>{page.h1}</h1>
          <p>{page.intro}</p>
          <div className={d.actions}><Button href="/contact">{page.cta}</Button><Button href="/work" kind="line">Explore Our Work</Button></div>
        </Hero>

        {/* Trust */}
        <section className={d.sec}>
          <div className={d.wrap}>
            <div className={s.trust}>
              <div className={`${s.trustPhoto} ${s.drift}`}><Image src="/images/team-fixed-early.webp" alt="Three colleagues working through a problem at one laptop" fill sizes="(min-width:1024px) 58vw, 100vw" /></div>
              <div className={s.trustBox}>
                <h2>{figures.title}</h2>
                <p>{figures.intro![0]}</p>
                <dl>{figures.items!.map((i) => <div key={i.title + i.text}><dt>{i.text}</dt><dd>{i.title}</dd></div>)}</dl>
              </div>
            </div>
            <ul className={s.logos} aria-label="Clients">{LOGOS.map(([f, n]) => <li key={f}><img src={`/logos/${f}.webp`} alt={n} loading="lazy" /></li>)}</ul>
          </div>
        </section>

        {/* Services */}
        <section className={`${d.sec} ${s.grey}`}>
          <div className={d.wrap}>
            <Seen className={`${s.top} ${d.up}`}><h2>{services.title}</h2><p className={d.lead}>{services.intro![0]}</p></Seen>
            <ul className={s.services}>
              {services.items!.map((i, k) => (
                <li key={i.title} data-dark={k === 0 || k === 3 || undefined}>
                  <Seen className={s.visual} at={0.3}>{visuals[k]}</Seen>
                  <div className={s.serviceText}>
                    <h3><Link href={i.href!}>{i.title}<Arrow /></Link></h3>
                    <p>{i.text}</p>
                    <ul>{GROUPS.find((g) => g.href === i.href)?.links.slice(0, 6).map((l) => <li key={l.href}><Link href={to(l.href)}>{l.title}</Link></li>)}</ul>
                    {k === 3 && <ul className={s.tools} aria-label="AI tools we work with">{TOOLS.map(([f, n]) => <li key={f}><img src={`/logos/tech/${f}.svg`} alt={n} title={n} loading="lazy" /></li>)}</ul>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Client work */}
        <section className={d.sec}>
          <div className={d.wrap}>
            <Seen className={`${s.top} ${d.up}`}><h2>{clients.title}</h2><p className={d.lead}>{rich(clients.intro![0])}</p></Seen>
            <ul className={s.work}>
              {projects.map((p) => (
                <li key={p.title}>
                  <div className={s.shot}><Image src={SCREENS[p.title] ?? p.image} alt={SCREENS[p.title] ? `Homepage of ${p.title}` : p.alt} fill sizes="(min-width:1024px) 900px, 100vw" /></div>
                  <p className={s.kind}>{p.label}</p>
                  <h3><Link href={p.href!} {...(p.href!.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{p.title}<Arrow /></Link></h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Situations */}
        <section className={s.situations}>
          <div className={`${s.band} ${s.drift}`}><Image src="/images/agencies-studios-hero-image.webp" alt="Two colleagues reviewing a design on a tablet in a bright studio" fill sizes="100vw" /></div>
          <div className={d.wrap}>
            <div className={s.plate}>
              <Seen className={`${s.top} ${d.up}`}><h2>{situations.title}</h2><p className={d.lead}>{situations.intro![0]}</p></Seen>
              <ul>{situations.items!.map((i) => <li key={i.title}><h3><Link href={to(i.href!)}>{i.title}<Arrow /></Link></h3><p>{i.text}</p></li>)}</ul>
            </div>
          </div>
        </section>

        {/* Founder */}
        <section className={s.founder}>
          <div className={s.founderPhoto}><Image src="/images/home-mid-cta.webp" alt="Prafull Gupta, Founder of Devwings, at a desk with a laptop" fill sizes="(min-width:900px) 100vw, 230vw" /></div>
          <div className={d.wrap}>
            <div className={s.founderText}>
              <h2>{founder.title}</h2>
              <p>{founder.intro![0]}</p>
              <p className={s.byline}><b>Prafull Gupta</b>, Founder, Devwings<br />18+ years in software development. Led 100+ digital platforms. <Link href="https://www.linkedin.com/in/prafullgupta-devwings/" target="_blank" rel="noopener noreferrer" aria-label="Prafull Gupta on LinkedIn">LinkedIn</Link></p>
            </div>
            <ul>{founder.items!.map((i) => <li key={i.title}><h3>{i.title}</h3><p>{i.text}</p></li>)}</ul>
          </div>
        </section>

        {/* Process: a delivery plan with the usual durations */}
        <section className={d.sec}>
          <div className={d.wrap}>
            <Seen className={`${s.top} ${d.up}`}><h2>{process.title}</h2><p className={d.lead}>{rich(process.intro![0])}</p></Seen>
            <Seen as="ol" className={s.plan} at={0.3}>
              {process.items!.map((i, k) => {
                const [time, ...result] = times.items![k].text!.split(". ");
                return (
                  <li key={i.title} style={{ "--from": `${BARS[k][0]}%`, "--size": `${BARS[k][1]}%`, "--k": k } as React.CSSProperties}>
                    <div><h3>{i.title}</h3><p>{i.text}</p></div>
                    <div className={s.track}><i aria-hidden="true" /><p data-in={k > 1 || undefined}><b>{time}</b><span>{result.join(". ")}</span></p></div>
                  </li>
                );
              })}
            </Seen>
            <p className={s.fine}>These are typical durations, and yours depends on scope and complexity.</p>
          </div>
        </section>

        {/* Questions and straight answers */}
        <section className={s.ask}>
          <div className={`${s.askPhoto} ${s.drift}`}><Image src="/images/scale-ups-enterprise-approch.webp" alt="Three colleagues discussing a decision over a laptop" fill sizes="(min-width:1024px) 45vw, 100vw" /></div>
          <div className={s.askText}>
            <h2>{questions.title}</h2>
            <p>{questions.intro![0]}</p>
            <ol>{questions.list!.map((q) => <li key={q}>{q}</li>)}</ol>
            <div className={s.straight}><h3>{straight.title}</h3><p>{rich(straight.intro![0])}</p></div>
          </div>
        </section>

        {/* Who we help */}
        <section className={d.sec}>
          <div className={d.wrap}>
            <Seen className={`${s.top} ${d.up}`}><h2>{audience.title}</h2><p className={d.lead}>{audience.intro![0]}</p></Seen>
            <div className={s.who}>
              <div className={`${s.whoPhoto} ${s.drift}`}><Image src="/images/startups-founders-approch.webp" alt="A project team in a planning meeting" fill sizes="(min-width:1024px) 50vw, 100vw" /></div>
              <ul>{audience.items!.map((i) => <li key={i.title}><h3><Link href={i.href!}>{i.title}<Arrow /></Link></h3><p>{i.text}</p></li>)}</ul>
            </div>
            <p className={s.sectors}><b>Industries</b>{INDUSTRIES.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</p>
          </div>
        </section>

        {/* Technology */}
        <section className={`${d.sec} ${s.grey}`}>
          <div className={`${d.wrap} ${s.tech}`}>
            <div>
              <h2>{decision.title}</h2>
              <p className={d.lead}>{decision.intro![0]}</p>
              <div className={d.actions}><Button href="/contact">Discuss a Project</Button></div>
            </div>
            <table>
              <caption>{stack.title}</caption>
              <thead><tr>{stack.head!.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{stack.rows!.map(([n, yes, no]) => <tr key={n}><th scope="row">{rich(n)}</th><td>{yes}</td><td data-label={stack.head![2]}>{no}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        {/* Concept designs */}
        <section className={`${d.dark} ${s.concepts}`}>
          <div className={d.wrap}><Seen className={`${s.top} ${d.up}`}><h2>{concepts.title}</h2><p className={d.lead}>{concepts.intro![0]} These are concept designs, not client projects.</p></Seen></div>
          <Strip label="Concept designs">
            {concepts.items!.map((c, i) => <li key={c.title} data-tall={CONCEPTS[i].startsWith("m") || undefined}><div><Image src={`/images/${CONCEPTS[i]}.webp`} alt="" fill sizes="460px" /></div><b>{c.title}</b><span>{c.text}</span></li>)}
          </Strip>
        </section>

        <Questions faq={faq} next={learn}>
          <p className={d.copy} style={{ marginTop: 24 }}>Still have a question? Our team replies within 24 hours. <Link href="/faq" className={d.link}>Explore Our FAQs</Link></p>
        </Questions>

        <Enquiry title={contact.title} intro={contact.intro![0]} promises={contact.items!.map((i) => i.title)} page="home">
          <p>Prefer email? <Link href="mailto:info@devwings.com" className={d.link}>info@devwings.com</Link></p>
        </Enquiry>
      </main>
      <Footer />
    </div>
  );
}
