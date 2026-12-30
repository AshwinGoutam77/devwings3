import Link from "next/link";
import { AppWindow, ArrowRight, BarChart3, Layers, Sparkles } from "lucide-react";
import Container from "../components/Container";
import { PROCESS, SERVICES } from "./content";
import s from "./home7.module.css";

/* The two parts of the page where the 3D scene shows through. Every `data-shot` is one stop of its camera,
   in the same order as SHOTS in scene.ts. */
const ICONS = [Layers, AppWindow, BarChart3, Sparkles];

export function Services() {
  return (
    <section className={s.stage} data-world id="services">
      <Container classes={s.lead}>
        <div>
          <p className="eyebrow">What We Do</p>
          <h2>Four Ways We Help Your Business <span className="highlight">Move Forward.</span></h2>
          <p className={s.sub}>From a new product to better search visibility, we connect technology with real business goals.</p>
        </div>
      </Container>
      {SERVICES.map((service, i) => {
        const Icon = ICONS[i];
        return (
          <Container key={service.title} classes={s.stop}>
            <article className={s.card} data-shot>
              <Icon className={s.icon} strokeWidth={1.6} aria-hidden="true" />
              <h3>{service.title}</h3>
              <p>{service.info}</p>
              <Link className={s.link} href={service.href}>
                Explore<span className="sr-only"> {service.title}</span>
                <ArrowRight aria-hidden="true" strokeWidth={2} />
              </Link>
            </article>
          </Container>
        );
      })}
    </section>
  );
}

export function Process() {
  return (
    <section className={`${s.stage} ${s.night}`} data-world id="process">
      <Container classes={s.lead}>
        <div>
          <h2>A Practical Approach to Getting the <span className={s.lit}>Work Right.</span></h2>
          <p className={s.sub}>We agree on the goals, the plan and the cost before development begins. That means fewer surprises and less rework.</p>
        </div>
      </Container>
      <ol>
        {PROCESS.map((step, i) => {
          // the first sentence is the time, for example "3–5 business days."
          const cut = step.description.indexOf(". ") + 1;
          return (
            <li key={step.title}>
              <Container classes={s.stop}>
                <div className={s.card} data-shot>
                  <div className={s.steps} aria-hidden="true">
                    {PROCESS.map((p, n) => <i key={p.title} data-on={n <= i || undefined} />)}
                  </div>
                  <h3>{step.title}</h3>
                  <p><b>{step.description.slice(0, cut)}</b>{step.description.slice(cut)}</p>
                </div>
              </Container>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
