import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plus } from "lucide-react";
import Container from "../components/Container";
import { ActionButton } from "../components/ui/Button";
import { Reel, Words } from "./Motion";
import { AUDIENCES, FAQS, PRICE_FACTORS, WAYS } from "./content";
import s from "./home8.module.css";

const NUMBERS = [["200", "Digital Solutions Delivered"], ["80", "Client Partnerships"], ["18", "Years of Engineering Experience"], ["10", "Countries Served"]];
const CLIENTS = [["wcg", "World Caregivers"], ["tefron", "Tefron"], ["vetradent", "Vetradent"], ["kpi", "KPI Mining Solutions"], ["big-bang", "Big Bang"], ["promotex", "Promotex"], ["watec", "Watec"]];

export function Numbers() {
  return (
    <section className={s.numbers}>
      <Container>
        <h2><Words>Trusted across industries.</Words></h2>
        <ul className={s.towers}>
          {NUMBERS.map(([value, label]) => (
            <li key={label}><strong><Reel value={`${value}+`} /></strong><span>{label}</span></li>
          ))}
        </ul>
        <ul className={s.clients} aria-label="Selected clients">
          {CLIENTS.map(([file, name]) => (
            <li key={file}><Image src={`/logos/${file}.webp`} alt={name} fill sizes="150px" /></li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

const PHOTOS = ["startups-founders-approch", "businesses-brands-approach", "scale-ups-enterprise-approch", "agencies-studios-hero-image"];

export function Audience() {
  return (
    <section className={s.who} id="who">
      <Container>
        <div className={s.title}>
          <h2><Words>Built for Every Stage of Growth.</Words></h2>
          <p className={s.sub}>Different goals. Different challenges. The same engineering mindset.</p>
        </div>
        <ul className={s.people}>
          {AUDIENCES.map((a, i) => (
            <li key={a.title}>
              <div className={s.photo}>
                <Image src={`/images/${PHOTOS[i]}.webp`} alt="" fill sizes="(max-width: 699px) 92vw, (max-width: 1023px) 46vw, 640px" />
              </div>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <Link className={s.link} href={a.href}>
                {a.link}<span className="sr-only"> for {a.title}</span>
                <ArrowRight aria-hidden="true" strokeWidth={2} />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

const POINTS = [
  ["Senior Engineers Stay Involved", "The senior engineer who scopes your project stays with it through technical planning."],
  ["Business First, Technology Second", "Technology choices based on your goals, existing systems and where you're heading next."],
  ["Talk to the People Who Build", "Clear, direct communication with the engineers responsible for your product."],
];

export function Founder() {
  return (
    <section className={s.founder}>
      <Container>
        <h2 className={s.promise}><Words look="ink">We Ask Before We Build. We Stay After We Deliver.</Words></h2>
        <div className={s.founderGrid}>
          <figure>
            <div className={s.photo}>
              <Image src="/images/prafull-linkedin.jpeg" alt="Prafull Gupta, Founder of Devwings" fill sizes="(max-width: 1023px) 92vw, 560px" />
            </div>
            <figcaption>
              <div>
                <b>Prafull Gupta</b>
                <span>Founder, Devwings</span>
                <span>18+ years in software development.</span>
              </div>
              <a href="https://www.linkedin.com/in/prafullgupta-devwings/" target="_blank" rel="noopener noreferrer" aria-label="Connect with Prafull Gupta on LinkedIn">
                <svg viewBox="0 0 24 24" width="20" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3 0-3-1.85-3s-2.13 1.45-2.13 2.9V21H10V9Z" />
                </svg>
              </a>
            </figcaption>
          </figure>
          <div>
            <p className={s.sub}>We understand your goals, users and current systems before we recommend anything. After launch, we keep supporting and improving what we built.</p>
            <ul className={s.points}>
              {POINTS.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
            </ul>
            <ActionButton slug="/about">More About Devwings</ActionButton>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Ways() {
  const { featured, others } = WAYS;
  return (
    <section className={s.ways} id="price">
      <Container>
        <div className={s.title}>
          <p className="eyebrow">Ways to Work Together</p>
          <h2><Words>Choose the Setup That Fits Your Team.</Words></h2>
        </div>
        <div className={s.setups}>
          <article>
            <div className={s.photo}><Image src={featured.image} alt="" fill sizes="(max-width: 1023px) 92vw, 640px" /></div>
            <div>
              <p className={s.for}>{featured.label}</p>
              <h3>{featured.title}</h3>
              <p>{featured.text}</p>
              <ActionButton slug={featured.href} className="max-sm:gap-2! max-sm:pl-5! max-[380px]:text-[13px]!">{featured.link}</ActionButton>
            </div>
          </article>
          {others.map((way) => (
            <article key={way.title}>
              <h3>{way.title}</h3>
              <p>{way.text}</p>
              <Link className={s.link} href={way.href}>{way.link}<ArrowRight aria-hidden="true" strokeWidth={2} /></Link>
            </article>
          ))}
        </div>
        <div className={s.price}>
          <div>
            <h3>From $60 an Hour</h3>
            <p>You get a clear estimate before the build begins.</p>
          </div>
          <div>
            <p><b>What changes the total price</b></p>
            <ul>{PRICE_FACTORS.map((factor) => <li key={factor}><Check aria-hidden="true" />{factor}</li>)}</ul>
          </div>
          <ActionButton slug="/estimate">Get Your Estimate</ActionButton>
        </div>
      </Container>
    </section>
  );
}

export function Questions() {
  return (
    <section className={s.questions} id="questions">
      <Container>
        <div className={s.askGrid}>
          <div className={s.ask}>
            <h2><Words>Questions Before Getting Started</Words></h2>
            <p className={s.sub}>Clear answers about cost, time, ownership and support.</p>
            <div>
              <b>Still have a question?</b>
              <span>We reply within 24 hours</span>
              <ActionButton slug="/contact">Ask Your Question</ActionButton>
            </div>
          </div>
          <div>
            {FAQS.map((faq, i) => (
              <details key={faq.question} name="home8-questions" open={i === 0}>
                <summary>{faq.question}<Plus aria-hidden="true" strokeWidth={2} /></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
