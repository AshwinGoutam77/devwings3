"use client";

import { useRef } from "react";
import { ActionButton } from "../components/ui/Button";
import { LOGOS, POINTS, PROCESS, PROJECTS, STATS } from "./content";
import { MOVES, ScrollTrigger, SWING, Title, gsap, useGSAP } from "./motion";
import s from "./home9.module.css";

export function Numbers() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOVES, () => {
        const digits = gsap.utils.toArray<HTMLElement>("[data-wide]", ref.current);
        gsap.fromTo(digits, { "--w": 62 }, { "--w": (i: number) => STATS[i].wide, duration: 1.2, ease: SWING, stagger: 0.1, scrollTrigger: { trigger: digits[0], start: "top 84%", once: true } });
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className={s.section}>
      <div className={s.wrap}>
        <div className={s.intro}>
          <Title>Trusted by Ambitious Teams.</Title>
          <p className={s.lead}>From startups and founders to established businesses, we partner with teams that expect more from technology.</p>
        </div>
        <dl className={s.numbers}>
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd data-wide="" style={{ "--w": stat.wide } as React.CSSProperties}>{stat.value}+</dd>
            </div>
          ))}
        </dl>
        <div className={s.clients}>
          <p>
            <strong>Trusted across industries</strong> A few teams we&apos;ve built with
          </p>
          <ul>
            {LOGOS.map((logo) => (
              <li key={logo.src}>
                <img src={logo.src} alt={logo.alt} width={logo.width} height={40} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Founder() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOVES, () => {
        gsap.fromTo("[data-photo]", { clipPath: "inset(0% 0% 0% 72%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: SWING, scrollTrigger: { trigger: "[data-photo]", start: "top 78%", once: true } });
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className={s.section}>
      <div className={`${s.wrap} ${s.founder}`}>
        <div>
          <Title>An Engineering Partner Who Thinks Beyond Code.</Title>
          <p className={s.lead}>
            Poor architecture and early shortcuts get expensive as a business grows. We look beyond immediate requirements to get the technical direction right from day one.
          </p>
          <ol className={s.points}>
            {POINTS.map((point, i) => (
              <li key={point.title}>
                <span aria-hidden="true">{`0${i + 1}`}</span>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ol>
          <ActionButton slug="/contact" className="w-fit">Book a Strategy Call</ActionButton>
        </div>
        <figure>
          <div data-photo="">
            <img src="/images/prafull-linkedin.jpeg" alt="Prafull Gupta, Founder and CTO of Devwings" width={690} height={618} loading="lazy" />
          </div>
          <figcaption>
            <div>
              <h3>Prafull Gupta</h3>
              <p>Co-founder &amp; CTO, Devwings</p>
            </div>
            <p>
              18+ years in software development.
              <br />
              Led 100+ digital platforms.
            </p>
            <a href="https://www.linkedin.com/in/prafullgupta-devwings/" target="_blank" rel="noopener noreferrer" aria-label="Connect with Prafull Gupta on LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3 0-3-1.85-3s-2.13 1.45-2.13 2.9V21H10V9Z" />
              </svg>
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* The one orange moment: the picture opens and pushes the page wide as you scroll. */
export function Decision() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOVES, () => {
        gsap.fromTo("[data-photo]", { clipPath: "inset(0% 0% 0% 78%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top 70%", end: "center center", scrub: 0.5 } });
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className={`${s.section} ${s.orange}`}>
      <div className={s.wrap}>
        <p className={s.note}>Building Something That Matters?</p>
        <Title className={s.big}>The Right Technology Decisions Make the Difference.</Title>
        <div className={s.decision}>
          <div>
            <p className={s.lead}>Whether you&apos;re starting a product, improving an existing platform or exploring AI, let&apos;s work through the right approach.</p>
            <ActionButton variant="secondary" slug="/contact" className="w-fit">Start a Project</ActionButton>
          </div>
          <div data-photo="">
            <img src="/images/home-mid-cta.webp" alt="" width={2613} height={724} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* The only section that holds the screen. On touch screens, small windows and with reduced motion it is a normal sideways list. */
export function Projects() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      gsap.matchMedia().add(`${MOVES} and (min-width: 1024px) and (min-height: 620px) and (hover: hover) and (pointer: fine)`, () => {
        const list = root.querySelector<HTMLElement>("[data-list]"), title = root.querySelector<HTMLElement>("[data-stretch]");
        if (!list || !title) return;
        const travel = () => Math.max(0, list.scrollWidth - list.clientWidth);
        const size = () => root.style.setProperty("--travel", `${Math.round(travel() * 0.72)}px`);
        root.dataset.held = "";
        list.scrollLeft = 0;
        size();
        ScrollTrigger.addEventListener("refreshInit", size);
        const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true } });
        tl.to(list, { x: () => -travel(), ease: "none", duration: 1 }, 0);
        tl.fromTo(title, { "--w": 62 }, { "--w": 116, ease: "none", duration: 1 }, 0);
        ScrollTrigger.refresh();
        return () => {
          ScrollTrigger.removeEventListener("refreshInit", size);
          delete root.dataset.held;
          root.style.removeProperty("--travel");
        };
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className={`${s.projects} ${s.ink}`}>
      <div className={s.hold}>
        <div className={`${s.wrap} ${s.intro}`}>
          <h2 className={s.title} data-stretch="">Built to Solve Real Business Challenges.</h2>
          <p className={s.lead}>Digital products, business platforms and connected experiences designed around real requirements.</p>
        </div>
        <ul className={s.list} data-list="" data-lenis-prevent-touch="" tabIndex={0} aria-label="Projects">
          {PROJECTS.map((project) => (
            <li key={project.image} data-phone={project.phone || undefined}>
              <figure>
                <div>
                  <img src={project.image} alt={project.title ? `${project.title}, ${project.category}` : ""} width={project.phone ? 300 : 620} height={400} loading="lazy" />
                </div>
                {project.title && (
                  <figcaption>
                    <strong>{project.title}</strong> {project.category}
                  </figcaption>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* One line grows through the four steps; each name widens when the line reaches it. */
export function Process() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOVES, () => {
        const steps = gsap.utils.toArray<HTMLElement>("li", ref.current);
        const tl = gsap.timeline({ scrollTrigger: { trigger: "ol", start: "top 82%", end: "top 32%", scrub: 0.5 } });
        tl.fromTo("ol", { "--line": 0 }, { "--line": 1, ease: "none", duration: steps.length }, 0);
        steps.forEach((step, i) => tl.fromTo(step, { "--w": 62 }, { "--w": 104, ease: "power2.out", duration: 0.9 }, i));
      });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} className={s.section}>
      <div className={s.wrap}>
        <div className={s.intro}>
          <Title>A Practical Approach to Getting the Work Right.</Title>
          <p className={s.lead}>
            Every engagement starts with understanding your business and defining what needs to change. From there, we establish the right direction and move into execution.
          </p>
        </div>
        <ol className={s.steps}>
          {PROCESS.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true">{`0${i + 1}`}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

