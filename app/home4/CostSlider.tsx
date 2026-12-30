"use client";

import { useState } from "react";
import s from "./home4.module.css";

const RATE = 60;

/** Shows what the starting rate means for a number of hours. */
export default function CostSlider() {
  const [hours, setHours] = useState(200);
  return (
    <div className={s.cost}>
      <label htmlFor="h4-hours">How many hours of work? <b>{hours} hours</b></label>
      <input
        id="h4-hours"
        type="range"
        min={20}
        max={1000}
        step={20}
        value={hours}
        onChange={(e) => setHours(Number(e.target.value))}
        style={{ "--fill": `${((hours - 20) / 980) * 100}%` } as React.CSSProperties}
      />
      <output htmlFor="h4-hours">From <b>${(hours * RATE).toLocaleString("en-US")}</b></output>
      <p>Based on our starting rate of ${RATE} per hour. You get your real estimate after the assessment, before any build work begins.</p>
    </div>
  );
}
