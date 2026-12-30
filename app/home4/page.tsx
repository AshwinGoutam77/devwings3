import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, Plus } from "lucide-react";
import Container from "../components/Container";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { ActionButton } from "../components/ui/Button";
import Blocks from "./Blocks";
import CostSlider from "./CostSlider";
import ProjectForm from "./ProjectForm";
import World from "./World";
import { AUDIENCES, FAQS, INDUSTRIES, LOGOS, NUMBERS, OFFERS, PROJECTS, PROMISES, STAGES, WAYS } from "./content";
import s from "./home4.module.css";

/* Draft homepage, hidden from search engines. `data-world` marks the sections where the 3D world is visible,
   and every `data-shot` is one stop of its camera (see world.ts). */
export const metadata: Metadata = {
  title: "Homepage Draft 4 | Devwings",
  description: "Software, websites, SEO and AI, planned first and then built block by block.",
  metadataBase: new URL("https://devwings.com"),
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const more = <ArrowRight aria-hidden="true" strokeWidth={1.75} />;

export default function Home4Page() {
  return (
    <div className={s.page}>
      <main>
        <World />

        <section className={s.hero} data-world>
          <Header whiteBgHeader />
          <Container classes={s.heroText}>
            <div data-shot>
              <h1>Watch Your Next Product Get Built.</h1>
              <p className="intro">
                Software, websites, SEO and AI from one team. We plan the ground first, then build it block by block.
              </p>
              <div className={s.actions}>
                <ActionButton slug="#contact">Start a Project</ActionButton>
                <ActionButton slug="#work" variant="secondary">See Our Work</ActionButton>
              </div>
            </div>
          </Container>
        </section>

        <section className={s.stage} id="services" data-world aria-labelledby="services-title">
          <h2 id="services-title" className="sr-only">What We Build</h2>
          {OFFERS.map((o) => (
            <Container key={o.name} classes={s.stop}>
              <article className={s.card} data-shot>
                <h3>{o.name}</h3>
                <p>{o.text}</p>
                <ul>{o.tools.map((t) => <li key={t}>{t}</li>)}</ul>
                <Link className={s.link} href={o.href} aria-label={`Learn more about ${o.name}`}>Learn more {more}</Link>
              </article>
            </Container>
          ))}
        </section>

        <section className={`${s.solid} ${s.proof}`}>
          <Container>
            <h2>200+ Solutions Built, for Teams in 10+ Countries</h2>
            <dl className={s.numbers}>
              {NUMBERS.map((n) => (
                <div key={n.value}><dt>{n.label}</dt><dd>{n.value}</dd></div>
              ))}
            </dl>
            <ul className={s.logos} aria-label="Teams we have built with">
              {LOGOS.map((l) => (
                <li key={l.alt}><Image src={l.src} alt={l.alt} width={l.w} height={l.h} /></li>
              ))}
            </ul>
          </Container>
        </section>

        <section className={`${s.solid} ${s.work}`} id="work">
          <Container>
            <h2>From Flat Plan to Standing Product</h2>
            <ul className={s.projects}>
              {PROJECTS.map((p) => (
                <li key={p.name}>
                  <div className={s.screen}>
                    <Image src={p.image} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 1023px) 90vw, 700px" />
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

        <section className={`${s.solid} ${s.own}`} id="popipro">
          <Container classes={s.ownGrid}>
            <div>
              <h2>We Build Our Own Products Too</h2>
              <p className="intro">
                Popipro is ours: smart NFC and digital business cards. Building for ourselves teaches us what matters
                after launch day.
              </p>
              <a className={s.link} href="https://popipro.com" target="_blank" rel="noopener noreferrer">Visit Popipro {more}</a>
            </div>
            <div className={s.tilted}>
              <Image src="/home4/popipro.webp" alt="Popipro website, showing a smart NFC business card on a phone" width={1800} height={1440} sizes="(max-width: 1023px) 90vw, 640px" />
            </div>
          </Container>
        </section>

        <section className={s.stage} id="process" data-world aria-labelledby="process-title">
          {STAGES.map((t, i) => (
            <Container key={t.name} classes={`${s.stop} ${s.right}`}>
              <div data-shot>
                {i === 0 && <h2 id="process-title">From Empty Plot to Launch in About 8 to 23 Weeks</h2>}
                <article className={s.card}>
                  <b>{t.time}</b>
                  <h3>{t.name}</h3>
                  <p>{t.text}</p>
                  <div className={s.steps} role="img" aria-label={`Step ${i + 1} of 4`}>
                    {STAGES.map((x, n) => <i key={x.name} data-on={n <= i || undefined} />)}
                  </div>
                </article>
              </div>
            </Container>
          ))}
        </section>

        <section className={`${s.solid} ${s.waysBand}`} id="ways">
          <Container>
            <h2>Three Ways to Work With Us</h2>
            <ul className={s.ways}>
              {WAYS.map((w, i) => (
                <li key={w.name}>
                  <Blocks
                    className={s.cubes}
                    cubes={[
                      [[0, 0, 0, "forest"], [1, 0, 0, "green"], [0, 0, 1, "green"], [1, 0, 1, "forest"], [0, 1, 0, "lime"], [1, 1, 0, "green"], [0, 1, 1, "forest"], [1, 1, 1, "lime"]] as const,
                      [[0, 0, 0, "white"], [1, 0, 0, "white"], [0, 0, 1, "white"], [1, 0, 1, "lime"], [0, 1, 0, "white"], [1, 1, 0, "green"]] as const,
                      [[0, 0, 0, "white"], [1, 0, 0, "white"], [0, 0, 1, "white"], [1, 0, 1, "white"], [0, 1, 0, "lime"], [1, 1, 0, "white"], [0, 1, 1, "white"]] as const,
                    ][i].map(([x, y, z, c]) => [x, y, z, c])}
                  />
                  <h3>{w.name}</h3>
                  <p>{w.text}</p>
                  <p className={s.fit}>{w.fit}</p>
                  <Link className={s.link} href={w.href}>{w.link} {more}</Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className={`${s.solid} ${s.who}`} id="who">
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

        <section className={`${s.solid} ${s.founderBand}`} id="why">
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

        <section className={`${s.solid} ${s.priceBand}`} id="price">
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

        <section className={`${s.solid} ${s.last}`} id="contact">
          <Container classes={s.contact}>
            <div>
              <h2>Let&apos;s Lay the First Block.</h2>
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
