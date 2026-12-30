"use client";

import { useState } from "react";
import Container from "./Container";
import Heading from "./Heading";
import Drawing from "./art/Drawing";
import type { Art } from "./art/kit";

interface Props { heading: string; subHeading: string; points: { title: string; text?: string }[]; /** One small drawing for each point */ arts: Art[]; bg?: string }

/** The founder's photo with one small card for each point. Pointing at a card marks its point, and the other way round. */
export default function Founder({ heading, subHeading, points, arts, bg = "bg-white" }: Props) {
  const [picked, setPicked] = useState(-1);
  const pick = (i: number) => ({ onMouseEnter: () => setPicked(i), onMouseLeave: () => setPicked(-1) });
  return (
    <section className={`section-gap overflow-hidden ${bg}`}>
      <Container>
        <div className={`dw-fg ${picked < 0 ? "" : "is-pick"}`}>
          <div className="dw-fp">
            <div className="dw-fph dw-rise">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/prafull-linkedin.jpeg" alt="Prafull Gupta, Founder of Devwings" title="Prafull Gupta, Founder of Devwings" loading="lazy" />
              <div className="dw-fn">
                <div className="flex items-center gap-3">
                  <h3 className="font-display">Prafull Gupta</h3>
                  <a
                    href="https://www.linkedin.com/in/prafullgupta-devwings/" target="_blank" rel="noopener noreferrer" aria-label="Connect with Prafull Gupta on LinkedIn"
                    className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0A63BC] text-white transition-colors hover:bg-white hover:text-[#0A63BC]"
                  >
                    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
                      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3 0-3-1.85-3s-2.13 1.45-2.13 2.9V21H10V9Z" />
                    </svg>
                  </a>
                </div>
                <p>Founder, Devwings</p>
                <span className="dw-ln" aria-hidden="true" />
                <p>18+ years in software development.<br />Led 100+ digital platforms.</p>
              </div>
            </div>
            {arts.map((art, i) => <div key={i} {...pick(i)} className={`dw-fcw dw-c${i + 1} ${picked === i ? "is-on" : ""}`}><Drawing art={art} /></div>)}
          </div>
          <div className="dw-ft">
            <Heading heading={heading} subheading={subHeading} centerHeading={false} preventGap />
            <ol>
              {points.map((p, i) => (
                <li key={p.title} {...pick(i)} className={picked === i ? "is-on" : ""}>
                  <span className="dw-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div><h3 className="card-title">{p.title}</h3><p className="card-description">{p.text}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
