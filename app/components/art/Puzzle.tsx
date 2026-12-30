"use client";

import { useState, type ReactNode } from "react";
import type { Art } from "./kit";
import Drawing from "./Drawing";

const COLOURS = ["#c9e2b9", "#10241a", "#b9d6ab", "#C2F440"];

/** Four parts that belong together: a puzzle in the middle, one text beside each piece. */
export default function Puzzle({ art, items }: { art: Art; items: { title: string; text: ReactNode }[] }) {
  const [lifted, setLifted] = useState(-1);
  return (
    <ol className={`dw-pzl ${lifted < 0 ? "" : `dw-lift${lifted + 1}`}`}>
      <li className="dw-pic" role="presentation"><Drawing art={art} /></li>
      {items.map((x, i) => (
        <li key={x.title} className={`dw-t dw-t${i + 1}`} style={{ "--pc": COLOURS[i] } as React.CSSProperties} onMouseEnter={() => setLifted(i)} onMouseLeave={() => setLifted(-1)}>
          <h3 className="card-title">{x.title}</h3>
          <p className="card-description">{x.text}</p>
        </li>
      ))}
    </ol>
  );
}
