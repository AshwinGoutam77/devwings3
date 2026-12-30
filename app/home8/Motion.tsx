import type { CSSProperties } from "react";
import s from "./home8.module.css";

/* Small motion pieces without JavaScript. The movement follows the scroll (CSS view timelines);
   browsers without it, and visitors who prefer less motion, see the finished state. */
const at = (i: number) => ({ "--i": i }) as CSSProperties;

/** A short headline: "rise" lifts the words into place, "ink" fills them with colour while reading */
export function Words({ children, look = "rise" }: { children: string; look?: "rise" | "ink" }) {
  return children.split(" ").map((word, i) => (
    <span key={i}>{i > 0 && " "}<span className={s[look]} style={at(i)}><span>{word}</span></span></span>
  ));
}

/** A number whose digits roll into place like a counter */
export function Reel({ value }: { value: string }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span className={s.reel} aria-hidden="true">
        {[...value].map((digit, i) => /\d/.test(digit)
          ? <span key={i} style={at(i)}><i>{digit}</i><i>{(+digit + 7) % 10}</i><i>{(+digit + 4) % 10}</i><i>{(+digit + 1) % 10}</i></span>
          : <b key={i}>{digit}</b>)}
      </span>
    </>
  );
}

/** The next section climbs over the last one as columns of different height */
export function Skyline({ color }: { color: string }) {
  return (
    <div className={s.skyline} style={{ color }} aria-hidden="true">
      {[3, 0, 5, 2, 6, 1, 4, 7, 2, 5].map((delay, i) => <i key={i} style={at(delay)} />)}
    </div>
  );
}
