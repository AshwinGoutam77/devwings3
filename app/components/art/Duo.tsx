"use client";

import Link from "next/link";
import { useLayoutEffect, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import Drawing from "./Drawing";
import type { Art } from "./kit";

export interface DuoItem { id?: string; title: string; text?: ReactNode; href?: string; points?: string[] }

const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * A list beside one large drawing. The drawing changes with the chosen line.
 * With points, each line opens and closes. Without them, the words are always open and the pointer or keyboard picks the line.
 */
export default function Duo({ items, arts, flip = false }: { items: DuoItem[]; arts: Art[]; flip?: boolean }) {
  const [current, setCurrent] = useState(0);
  const view = useRef<HTMLDivElement>(null);
  const id = useId();
  const opens = items.some((i) => i.points);

  // The hidden drawings wait at their first frame, so each one plays when its line is chosen
  useBeforePaint(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    [...view.current!.children].forEach((el, i) => { if (i !== current) el.classList.add("wait"); });
  }, [current]);

  const picture = (
    <div ref={view} aria-hidden="true" className={`dw-view ${flip ? "lg:order-first" : ""}`}>
      {arts.map((a, i) => <Drawing key={i} art={a} className={i === current ? "is-on" : ""} />)}
    </div>
  );

  if (opens) {
    return (
      <div className="dw-duo">
        <ol className="dw-steps">
          {items.map((x, i) => (
            <li key={x.title} className={i === current ? "is-on" : ""}>
              <h3 className="card-title">
                <button type="button" aria-expanded={i === current} aria-controls={`${id}-${i}`} onClick={() => setCurrent(i)}>
                  <span className="dw-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{x.title}</span>
                  <ChevronDown size={20} strokeWidth={2} aria-hidden="true" className="dw-chev" />
                </button>
              </h3>
              <div className="dw-body" id={`${id}-${i}`}>
                <div>
                  <div className="dw-phone"><Drawing art={arts[i]} /></div>
                  <ul>{x.points?.map((p) => <li key={p}><Check size={18} strokeWidth={2.4} aria-hidden="true" /><span>{p}</span></li>)}</ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
        {picture}
      </div>
    );
  }

  return (
    <div className="dw-duo">
      <ul className="dw-sit">
        {items.map((x, i) => (
          <li key={x.title} id={x.id} className={`scroll-mt-28 ${i === current ? "is-on" : ""}`} onMouseEnter={() => setCurrent(i)} onFocus={() => setCurrent(i)}>
            <span className="dw-tl" aria-hidden="true" />
            <div className="dw-row">
              <div className="dw-ph"><Drawing art={arts[i]} /></div>
              <div className="min-w-0">
                <h3 className="card-title">{x.href ? <Link href={x.href}>{x.title}</Link> : x.title}</h3>
                {x.text && <p className="card-description">{x.text}</p>}
              </div>
              {x.href && <span className="dw-go" aria-hidden="true"><ArrowUpRight size={20} strokeWidth={2} /></span>}
            </div>
          </li>
        ))}
      </ul>
      {picture}
    </div>
  );
}
