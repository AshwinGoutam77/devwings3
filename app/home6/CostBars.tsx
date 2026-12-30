"use client";

import { useState } from "react";
import s from "./home6.module.css";

const RATE = 60;
const BARS = 25;

/** Shows what the starting rate means for a number of hours. One bar is 40 hours. */
export default function CostBars() {
  const [hours, setHours] = useState(200);
  return (
    <div className={s.cost}>
      <label htmlFor="h6-hours">How many hours of work? <b>{hours} hours</b></label>
      <div className={s.bars}>
        {Array.from({ length: BARS }, (_, i) => (
          <i key={i} data-on={hours >= (i + 1) * 40 || undefined} style={{ height: `${22 + (i / (BARS - 1)) * 78}%` }} />
        ))}
        <input id="h6-hours" type="range" min={40} max={1000} step={40} value={hours} onChange={(e) => setHours(Number(e.target.value))} />
      </div>
      <output htmlFor="h6-hours">From <b>${(hours * RATE).toLocaleString("en-US")}</b></output>
      <p>Based on our starting rate of ${RATE} per hour. You get your real estimate after the assessment, before any build work begins.</p>
    </div>
  );
}
