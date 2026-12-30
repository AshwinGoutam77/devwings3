"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUDIENCES, SERVICES } from "./content";
import { Title } from "./motion";
import s from "./home9.module.css";

/** Opens the item under the mouse, but only when the mouse itself moved (not when the page moved under it). */
function useMouseChoice() {
  const [open, setOpen] = useState(0);
  const timer = useRef(0);
  const last = useRef({ x: 0, y: 0 });
  const over = (i: number) => (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const moved = Math.abs(event.clientX - last.current.x) + Math.abs(event.clientY - last.current.y) > 2;
    last.current = { x: event.clientX, y: event.clientY };
    if (!moved || i === open) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(i), 110);
  };
  const leave = () => window.clearTimeout(timer.current);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return { open, setOpen, over, leave };
}

/* The chosen service gets wide letters and room; the others step aside. Opens on click: opening on hover would move the rows under the mouse. */
export function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section className={`${s.section} ${s.stone}`}>
      <div className={s.wrap}>
        <div className={s.intro}>
          <div>
            <p className={s.note}>What We Do</p>
            <Title>Built Around the Problems Platforms Actually Face.</Title>
          </div>
          <p className={s.lead}>Technology should solve the problem, not become another one.</p>
        </div>
        <div className={s.services}>
          {SERVICES.map((service, i) => (
            <div key={service.title} className={s.service} data-open={open === i || undefined}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`service-${i}`} onClick={() => setOpen(i)}>
                  <span>{service.title}</span>
                  <i aria-hidden="true" />
                </button>
              </h3>
              <div id={`service-${i}`} className={s.panel} inert={open !== i}>
                <div>
                  <div className={s.panelIn}>
                    <div>
                      <p>{service.info}</p>
                      <Link className={s.link} href={service.href}>
                        Explore {service.title}
                        <ArrowRight aria-hidden="true" strokeWidth={2} />
                      </Link>
                    </div>
                    <figure data-cutout={service.cutout || undefined}>
                      <img src={service.img} alt="" width={service.width} height={service.height} loading="lazy" />
                    </figure>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Four photos share one row; the chosen one gets more of it. */
export function Audience() {
  const { open, setOpen, over, leave } = useMouseChoice();
  return (
    <section className={`${s.section} ${s.stone}`}>
      <div className={s.wrap}>
        <div className={s.intro}>
          <Title>Built for Every Stage of Growth.</Title>
          <p className={s.lead}>Different goals. Different challenges. The same engineering mindset.</p>
        </div>
        <div className={s.people} onPointerLeave={leave}>
          {AUDIENCES.map((card, i) => (
            <article key={card.title} data-open={open === i || undefined} onPointerMove={over(i)} onFocus={() => setOpen(i)}>
              <div className={s.photo}>
                <img src={card.img} alt="" width={400} height={400} loading="lazy" />
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <Link className={s.link} href={card.href}>
                Explore Solution<span className="sr-only">: {card.title}</span>
                <ArrowRight aria-hidden="true" strokeWidth={2} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
