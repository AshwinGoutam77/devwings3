import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, PenLine } from "lucide-react";
import { rich } from "@/utils/rich";
import Drawing from "./Drawing";
import type { Art } from "./kit";
import { sign } from "./scenes";
import { pickArt } from "./topics";

/* Open section layouts: drawings and thin lines in place of rows of boxes. */

export interface Point { id?: string; title: string; text?: string; href?: string; /** Extra lines under the text */ more?: ReactNode }
type Level = "h3" | "h4";

const Words = ({ item, level: H = "h3" }: { item: Point; level?: Level }) => (
  <div className="min-w-0">
    <H className="card-title">
      {item.href ? <Link href={item.href} className="dw-link">{item.title}<ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" className="ml-1.5 inline-block align-[-3px] text-primary" /></Link> : item.title}
    </H>
    {item.text && <p className="card-description">{rich(item.text)}</p>}
    {item.more}
  </div>
);

/** Two to six points, each with its own drawing. */
export function OpenGrid({ items, arts = pickArt(items), level }: { items: Point[]; arts?: Art[]; level?: Level }) {
  const n = items.length;
  if (n === 2 || n === 4) {
    return (
      <ul className={`dw-open ${n === 2 ? "dw-pair" : ""}`}>
        {items.map((x, i) => <li key={x.title} id={x.id} className="relative scroll-mt-28"><Drawing art={arts[i]} /><Words item={x} level={level} /></li>)}
      </ul>
    );
  }
  return (
    <ul className={`dw-cols ${n === 3 ? "dw-one" : ""}`}>
      {items.map((x, i) => {
        // Five or eight points: the last two share a row, so no place stays empty
        const half = n % 3 === 2 && i >= n - 2;
        const first = half ? i === n - 2 : i % 3 === 0;
        const end = half ? i === n - 1 : i % 3 === 2;
        return (
          <li key={x.title} id={x.id} className={`scroll-mt-28 ${half ? "dw-half" : ""} ${first ? "dw-first" : ""} ${end ? "dw-end" : ""} ${i > 2 ? "dw-low" : ""}`}>
            <Drawing art={arts[i]} /><Words item={x} level={level} />
          </li>
        );
      })}
    </ul>
  );
}

/** Steps in order: up to five climb a staircase, more follow one line. */
export function StepPath({ items, arts = pickArt(items) }: { items: (Point & { label?: string })[]; arts?: Art[] }) {
  const n = items.length;
  const words = (x: (typeof items)[number]) => (
    <div className="dw-say">
      {x.label && <p className="mb-1 text-sm font-bold text-primary">{x.label}</p>}
      <h3 className="card-title">{x.title}</h3>
      {x.text && <p className="card-description">{rich(x.text)}</p>}
    </div>
  );
  if (n <= 5) {
    return (
      <ol className="dw-stairs" style={{ "--n": n } as React.CSSProperties}>
        {items.map((x, i) => (
          <li key={x.title} style={{ "--k": i } as React.CSSProperties}>
            <div className="dw-top self-end">
              <Drawing art={arts[i]} />
              <div className="dw-stair"><span aria-hidden="true" className="dw-no">{i + 1}</span></div>
            </div>
            {words(x)}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ol className="dw-track" style={{ "--n": n % 4 === 0 || n === 7 ? 4 : 3 } as React.CSSProperties}>
      {items.map((x, i) => (
        <li key={x.title}>
          <span aria-hidden="true" className="dw-no">{i + 1}</span>
          <Drawing art={arts[i]} />
          {words(x)}
        </li>
      ))}
    </ol>
  );
}

/** Ticks that draw themselves, or crosses for things to avoid. */
export function TickLines({ items, two = false, negative = false, dark = false }: { items: string[]; two?: boolean; negative?: boolean; dark?: boolean }) {
  return (
    <ul className={`dw-ticks ${two ? "dw-two" : ""}`}>
      {items.map((t, i) => (
        <li key={t}>
          <svg viewBox="0 0 26 26" fill="none" aria-hidden="true" className="dw-art dw-anim w-[26px]!" style={{ "--i": i } as React.CSSProperties}>
            <rect x="1" y="1" width="24" height="24" rx="8" fill={dark ? "rgba(255,255,255,.12)" : negative ? "#eceeea" : "#dfecd8"} />
            <path
              className="dr" pathLength="1" style={{ "--i": Math.min(i * 1.5, 12) } as React.CSSProperties}
              d={negative ? "M8.5 8.5l9 9M17.5 8.5l-9 9" : "M7 13.5l4 4 8-9"}
              stroke={dark ? "#C2F440" : negative ? "#5d6b61" : "#367f23"} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
          <span className="min-w-0">{rich(t, dark)}</span>
        </li>
      ))}
    </ul>
  );
}

/** White sheet with a folded corner, for lists people keep. */
export const Paper = ({ children, foot }: { children: ReactNode; foot?: ReactNode }) => (
  <div className="dw-paper"><div className="dw-pg"><span className="dw-corner" aria-hidden="true" />{children}{foot}</div></div>
);

export const Signature = () => (
  <div className="dw-sg" aria-hidden="true"><Drawing art={sign()} className="dw-sign" /><span className="dw-pen"><PenLine size={20} strokeWidth={1.8} className="text-lime-bg" /></span></div>
);
