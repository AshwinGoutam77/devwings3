import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, Plus } from "lucide-react";
import Container from "../components/Container";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { ActionButton } from "../components/ui/Button";
import ProjectForm from "./ProjectForm";
import Ribbon from "./Ribbon";
import { AUDIENCES, FAQS, LOGOS, NUMBERS, OFFERS, PROJECTS, PROMISES, STAGES } from "./content";
import s from "./home2.module.css";

/* Draft of the new homepage. Hidden from search engines until it replaces "/".
   `data-way` marks the places the ribbon runs through (see routes.ts). */
export const metadata: Metadata = {
  title: "New Homepage Draft | Devwings",
  description: "Custom software, websites, SEO and AI, built by one team.",
  metadataBase: new URL("https://devwings.com"),
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

const nth = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Home2Page() {
  return (
    <div className={s.page}>
      <main>
        <Ribbon />

        <section className={s.hero}>
          <Header whiteBgHeader />
          <Container classes={s.heroGrid}>
            <div>
              <h1>Custom Software, Websites, SEO &amp; AI, Built by One Team.</h1>
              <p className="intro">
                Four services that work as one, so your product, website and growth move in the same direction.
              </p>
              <div className={s.actions}>
                <ActionButton slug="#contact">Start a Project</ActionButton>
                <ActionButton slug="#work" variant="secondary">See Our Work</ActionButton>
              </div>
            </div>
            <div className={s.art} data-way="art" aria-hidden="true" />
          </Container>
        </section>

        <section>
          <Container>
            <div className={s.proof}>
              <h2>Trusted With Real Products, in Real Markets</h2>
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
            </div>
          </Container>
        </section>

        <section className={s.services} id="services">
          <Container>
            <h2>Four Services, One Connected Team</h2>
            <div className={s.split} data-way="split" aria-hidden="true" />
            <ul className={s.offers}>
              {OFFERS.map((o) => (
                <li key={o.name}>
                  <div className={s.icon} data-way="icon" aria-hidden="true" />
                  <h3>{o.name}</h3>
                  <p>{o.text}</p>
                  <p className={s.tools}>{o.tools.join(", ")}</p>
                  <Link className={s.link} href={o.href} aria-label={`Learn more about ${o.name}`}>
                    Learn more <ArrowRight aria-hidden="true" strokeWidth={1.75} />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className={s.work} id="work">
          <Container>
            <h2>Built to Solve Real Business Challenges</h2>
            <ul className={s.stack}>
              {PROJECTS.map((p, i) => (
                <li key={p.name} style={nth(i)}>
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.text}</p>
                    <small>{p.kind}</small>
                    <Link className={s.link} href={p.href}>
                      {p.link} <ArrowRight aria-hidden="true" strokeWidth={1.75} />
                    </Link>
                  </div>
                  <Image src={p.image} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 1023px) 90vw, 640px" />
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className={s.process} id="process">
          <Container>
            <div className={s.processHead}>
              <h2>From First Call to Launch in About 8 to 23 Weeks</h2>
              <p className="intro">Four stops. You know what happens at each one, and how long it takes.</p>
            </div>
            <ol className={s.stops} data-way="end">
              {STAGES.map((t, i) => (
                <li key={t.name} style={nth(i)}>
                  <span className={s.stop} data-way="stop" aria-hidden="true" />
                  <div>
                    <h3>{t.name}</h3>
                    <b>{t.time}</b>
                    <p>{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section id="who">
          <Container classes={s.whoHead}>
            <h2>Which One Sounds Like You?</h2>
            <p className="intro">Pick the sentence closest to your situation. We will show you how we help.</p>
          </Container>
          <ul className={s.stripes}>
            {AUDIENCES.map((a) => (
              <li key={a.href}>
                <Link href={a.href}>
                  <Container classes={s.stripe}>
                    <q>{a.quote}</q>
                    <span>{a.name} <ArrowRight aria-hidden="true" strokeWidth={1.75} /></span>
                  </Container>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.founderBand} id="why">
          <Container classes={s.founder}>
            <figure>
              <Image
                src="/images/prafull-linkedin.jpeg"
                alt="Prafull Gupta, Founder of Devwings, at his desk"
                width={690}
                height={618}
                sizes="(max-width: 1023px) 90vw, 600px"
                data-way="photo"
              />
              <figcaption><b>Prafull Gupta</b>, Founder</figcaption>
            </figure>
            <div>
              <h2>We Ask Before We Build. We Stay After We Deliver.</h2>
              <dl className={s.promises}>
                {PROMISES.map((p) => (
                  <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>
                ))}
              </dl>
              <ActionButton slug="#contact">Book a Strategy Call</ActionButton>
            </div>
          </Container>
        </section>

        <section className={s.priceBand} id="price">
          <Container classes={s.price}>
            <div>
              <h2>Clear Price, Clear Answers</h2>
              <p className={s.amount}>From <b>$60</b> per hour</p>
              <p className="intro">
                The total depends on size, integrations and how much already exists. You get an estimate before any
                build work begins.
              </p>
              <ActionButton slug="/estimate">Get an Estimate</ActionButton>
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
              <h2>Have a Challenge Worth Solving?</h2>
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
            <div data-way="form"><ProjectForm /></div>
          </Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}
