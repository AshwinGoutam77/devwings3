"use client";

import { useState, type ReactNode } from "react";

/** The written questions. The pointed one is marked on the drawing. */
export default function QuestionList({ head, drawing, items }: { head: ReactNode; drawing: ReactNode; items: ReactNode[] }) {
  const [hot, setHot] = useState(-1);
  return (
    <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <div>{head}<div className="dw-brief" data-hot={hot + 1}>{drawing}</div></div>
      <ol className="dw-askq divide-y divide-white/15 border-y border-white/15">
        {items.map((q, i) => (
          <li key={i} onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(-1)} className="flex items-start gap-5 py-4 text-white sm:py-5">
            <span aria-hidden="true" className="w-9 shrink-0 font-display text-3xl font-bold leading-none text-lime-bg">{i + 1}</span>
            <span className="font-display text-lg font-semibold leading-snug sm:text-xl">{q}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
