import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, Plus } from "lucide-react";
import Container from "../components/Container";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { ActionButton } from "../components/ui/Button";
import CostSlider from "./CostSlider";
import Lens from "./Lens";
import ProjectForm from "./ProjectForm";
import Split from "./Split";
import { AUDIENCES, BOTH_SIDES, FAQS, INDUSTRIES, LOGOS, NUMBERS, OFFERS, PROJECTS, PROMISES, STAGES, WAYS } from "./content";
import { Assistant, Booking, Dashboard, Quarter, Search, Shop } from "./scenes";
import s from "./home5.module.css";

/* Draft homepage, hidden from search engines. One idea: every product has an outside and an inside,
   and the page lets visitors look at both (Lens.tsx, Split.tsx, scenes.tsx). */
export const metadata: Metadata = {
  title: "Homepage Draft 5 | Devwings",
  description: "Software, websites, SEO and AI that look good outside and are built properly inside.",
  metadataBase: new URL("https://devwings.com"),
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const more = <ArrowRight aria-hidden="true" strokeWidth={1.75} />;
const DRAWINGS = [Booking, Shop, Search, Assistant];

/** The opening, drawn once as visitors see it and once as engineers see it. */
function Opening({ inside = false }: { inside?: boolean }) {
  const Title = inside ? "div" : "h1";
  return (
    <div className={s.face}>
      <Container classes={s.open}>
        <Title className={s.title}>Beautiful Outside. <br />Solid Inside.</Title>
        <div className={s.lead}>
          <p className="intro">
            We design and build software, websites, SEO and AI. People enjoy the outside. Your business can rely on
            the inside.
          </p>
          <div className={s.actions}>
            <ActionButton slug="#contact">Start a Project</ActionButton>
            <ActionButton slug="#work" variant="secondary">See Our Work</ActionButton>
          </div>
        </div>
        <div className={s.picture} data-picture={inside ? undefined : ""}><Dashboard inside={inside} /></div>
      </Container>
    </div>
  );
}

/** Two circles: you and Devwings, and how they fit together. */
function Fit({ kind }: { kind: number }) {
  const you = { stroke: "#0f3a22", strokeWidth: 2.5, fill: "#fff" };
  const word = (x: number, y: number, t: string, c: string) => <text x={x} y={y} fontSize="16" fontWeight="600" textAnchor="middle" fill={c}>{t}</text>;
  return (
    <svg className={s.fitting} viewBox="0 0 260 170" aria-hidden="true">
      {kind === 0 && <><circle cx="85" cy="85" r="82" fill="#C2F440" /><circle cx="85" cy="112" r="38" {...you} />{word(85, 52, "Devwings", "#10241a")}{word(85, 118, "You", "#10241a")}</>}
      {kind === 1 && <><circle cx="85" cy="85" r="82" {...you} /><circle cx="186" cy="85" r="66" fill="#8be800" fillOpacity=".8" />{word(62, 90, "Your team", "#10241a")}{word(200, 90, "Devwings", "#10241a")}</>}
      {kind === 2 && <><circle cx="178" cy="85" r="82" fill="#0f3a22" /><circle cx="85" cy="85" r="82" {...you} />{word(80, 90, "Your agency", "#10241a")}{word(213, 90, "Devwings", "#fff")}</>}
    </svg>
  );
}

export default function Home5Page() {
  return (
    <div className={s.page}>
      <main>
        <section className={s.hero}>
          <Header whiteBgHeader />
          <Lens outside={<Opening />} inside={<Opening inside />} />
        </section>

        <section className={s.services} id="services">
          <Container><h2>Four Services, Seen From Both Sides</h2></Container>
          <div className={s.panes}>
            {OFFERS.map((o, i) => {
              const Drawing = DRAWINGS[i];
              return (
                <article key={o.name}>
                  <Split name={o.name} flip={i === 1 || i === 2} outside={<Drawing />} inside={<Drawing inside />} />
                  <div className={s.paneText}>
                    <h3>{o.name}</h3>
                    <p>{o.text}</p>
                    <p className={s.tools}>{o.tools.join(", ")}</p>
                    <Link className={s.link} href={o.href} aria-label={`Learn more about ${o.name}`}>Learn more {more}</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className={s.proof}>
          <Container>
            <h2>200+ Solutions Built, for Teams in 10+ Countries</h2>
            <dl className={s.numbers}>
              {NUMBERS.map((n) => (
                <div key={n.value}><dt>{n.label}</dt><dd>{n.value}<i aria-hidden="true">{n.value}</i></dd></div>
              ))}
            </dl>
            <ul className={s.logos} aria-label="Teams we have built with">
              {LOGOS.map((l) => (
                <li key={l.alt}><Image src={l.src} alt={l.alt} width={l.w} height={l.h} /></li>
              ))}
            </ul>
          </Container>
        </section>

        <section className={s.work} id="work">
          <Container>
            <h2>Take a Closer Look at Our Work</h2>
            <ul className={s.projects}>
              {PROJECTS.map((p) => (
                <li key={p.name}>
                  <div className={s.screen}>
                    <Image src={p.image} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 1023px) 90vw, 760px" />
                  </div>
                  <div className={s.about}>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    <Link className={s.link} href={p.href} aria-label={`${p.name}: ${p.link}`}>{p.link} {more}</Link>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className={s.quality} id="quality" aria-labelledby="quality-title">
          <Container>
            <h2 id="quality-title" className={s.both}><span>Six Things People Feel</span> <span>And the Work Behind Them</span></h2>
            <table className={s.sides} aria-labelledby="quality-title">
              <thead className="sr-only"><tr><th scope="col">What people feel</th><th scope="col">What we build in</th></tr></thead>
              <tbody>
                {BOTH_SIDES.map((b) => <tr key={b.feel}><th scope="row">{b.feel}</th><td>{b.inside}</td></tr>)}
              </tbody>
            </table>
          </Container>
        </section>

        <section className={s.process} id="process">
          <Container><h2>One Page, Four Stages, About 8 to 23 Weeks</h2></Container>
          <ol className={s.stages}>
            {STAGES.map((t, i) => (
              <li key={t.name}>
                <div className={s.quarter}>
                  <Quarter stage={i} sketch />
                  <div><Quarter stage={i} /></div>
                </div>
                <div className={s.stageText}>
                  <h3>{t.name}</h3>
                  <b>{t.time}</b>
                  <p>{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={s.own} id="popipro">
          <Container classes={s.ownGrid}>
            <div className={s.porthole}>
              <Image src="/home5/popipro.webp" alt="Popipro website, showing a smart NFC business card on a phone" width={1800} height={1440} sizes="(max-width: 1023px) 90vw, 720px" />
            </div>
            <div>
              <h2>We Build Our Own Products Too</h2>
              <p className="intro">
                Popipro is ours: smart NFC and digital business cards. Building for ourselves teaches us what matters
                after launch day.
              </p>
              <a className={s.link} href="https://popipro.com" target="_blank" rel="noopener noreferrer">Visit Popipro {more}</a>
            </div>
          </Container>
        </section>

        <section className={s.waysBand} id="ways">
          <Container>
            <h2>Three Ways to Work With Us</h2>
            <ul className={s.ways}>
              {WAYS.map((w, i) => (
                <li key={w.name}>
                  <Fit kind={i} />
                  <h3>{w.name}</h3>
                  <p>{w.text}</p>
                  <p className={s.best}>{w.fit}</p>
                  <Link className={s.link} href={w.href}>{w.link} {more}</Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className={s.who} id="who">
          <Container>
            <h2>Which One Sounds Like You?</h2>
            <ul className={s.voices}>
              {AUDIENCES.map((a) => (
                <li key={a.href}>
                  <Link href={a.href}><q>{a.quote}</q><span>{a.name} {more}</span></Link>
                </li>
              ))}
            </ul>
            <div className={s.industries}>
              <h3>Industries We Serve</h3>
              <ul>{INDUSTRIES.map((n) => <li key={n}>{n}</li>)}</ul>
              <Link className={s.link} href="/industries">See all industries {more}</Link>
            </div>
          </Container>
        </section>

        <section className={s.founderBand} id="why">
          <Container classes={s.founder}>
            <div>
              <h2>We Ask Before We Build. We Stay After We Deliver.</h2>
              <dl className={s.promises}>
                {PROMISES.map((p) => (
                  <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>
                ))}
              </dl>
              <ActionButton slug="#contact">Book a Strategy Call</ActionButton>
            </div>
            <figure>
              <Image src="/images/prafull-linkedin.jpeg" alt="Prafull Gupta, Founder of Devwings, at his desk" width={690} height={618} sizes="(max-width: 1023px) 90vw, 600px" />
              <figcaption><b>Prafull Gupta</b>, Founder</figcaption>
            </figure>
          </Container>
        </section>

        <section className={s.priceBand} id="price">
          <Container classes={s.price}>
            <div>
              <h2>See What Your Budget Builds</h2>
              <CostSlider />
              <ActionButton slug="/estimate">Get a Real Estimate</ActionButton>
            </div>
            <div className={s.faq}>
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}<Plus aria-hidden="true" strokeWidth={1.75} /></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </section>

        <section className={s.last} id="contact">
          <Container classes={s.contact}>
            <div>
              <h2>You Bring the Idea. We Build Both Sides.</h2>
              <p className="intro">
                Tell us what you want to achieve. A short message is enough. We reply within 24 hours, and the first
                30-minute assessment is free.
              </p>
              <ul className={s.reach}>
                <li><Mail aria-hidden="true" strokeWidth={1.75} /><a href="mailto:info@devwings.com">info@devwings.com</a></li>
                <li><Phone aria-hidden="true" strokeWidth={1.75} /><a href="tel:+918619410788">+91 86194 10788</a></li>
                <li>
                  <MessageCircle aria-hidden="true" strokeWidth={1.75} />
                  <a href="https://wa.me/918619410788" target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
                </li>
                <li>
                  <MapPin aria-hidden="true" strokeWidth={1.75} />
                  <span>366 Nemi Nagar, 200 Feet Bypass Road, Jaipur, Rajasthan 302021, India</span>
                </li>
              </ul>
            </div>
            <ProjectForm />
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
