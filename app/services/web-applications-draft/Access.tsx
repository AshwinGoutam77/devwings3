"use client";

import { useEffect, useRef, useState } from "react";
import { mount, RECORDS, ROLES } from "../../home-draft/hairline/lockers";
import s from "./webapp.module.css";

const list = (n: number[]) => n.map((k) => RECORDS[k].toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1");

/** Access by role, as a bank of lockers: top row to see a record, bottom row to change it. */
export default function Access() {
  const [role, setRole] = useState(0);
  const stage = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null), read = useRef<HTMLSpanElement>(null);
  const fig = useRef<ReturnType<typeof mount> | null>(null);
  useEffect(() => {
    fig.current = mount({ stage: stage.current!, svg: svg.current!, read: read.current! }, 0);
    return () => fig.current?.destroy();
  }, []);
  const r = ROLES[role];
  return (
    <div className={s.access}>
      <div role="group" aria-label="Signed in as">
        {ROLES.map((i, k) => <button key={i.name} type="button" aria-pressed={k === role} onClick={() => { setRole(k); fig.current?.set(k); }}>{i.name}</button>)}
      </div>
      <div ref={stage} className={s.lockers} data-hairline=""><svg ref={svg} viewBox="56 46 288 236" aria-hidden="true" /><span ref={read} hidden /></div>
      <p role="status">{r.name}: sees {list(r.see)}. Changes {list(r.change)}. Every other door stays shut.<small>Top row: may see it. Bottom row: may change it.</small></p>
    </div>
  );
}
