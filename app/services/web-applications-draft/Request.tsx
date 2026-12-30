"use client";

import { useEffect, useState } from "react";
import { Boards, type Scene } from "../../home-draft/boards";
import { calm } from "../../home-draft/kit";
import s from "./webapp.module.css";

const X = -66, Y = -54, W = 132, H = 108, GAP = 47;
const LAYERS = ["Screen", "API", "Rules on the server", "Records"];
const SCENE: Scene = {
  S: 2.6, view: [780, 640], origin: [232, 500],
  boards: [
    { id: "l3", kind: "data", x: X, y: Y, w: W, h: H, z: 0, tone: "mist" },
    { id: "l2", kind: "flow", x: X, y: Y, w: W, h: H, z: GAP, tone: "lime" },
    { id: "l1", kind: "form", x: X, y: Y, w: W, h: H, z: GAP * 2, tone: "forest" },
    { id: "l0", kind: "table", x: X, y: Y, w: W, h: H, z: GAP * 3 },
  ],
};

/* end: the layer where the request finishes. */
const JOBS = [
  { name: "A manager approves an order", end: 3, bad: false, log: ["The Approve button is there, because this role may use it.", "Carries the request, with who sent it.", "Checked: a manager may approve, and the order is still open.", "Order approved. Name and time are kept."] },
  { name: "Someone without permission tries", end: 2, bad: true, log: ["No Approve button, so they call the address directly.", "Carries the request, with who sent it.", "Stopped. This role can’t approve orders.", "Nothing changes."] },
  { name: "The connection drops halfway", end: 3, bad: false, log: ["Keeps the approval and says it is waiting for a signal.", "Sent again when the connection returns.", "Checked in the same way as any other request.", "Order approved once, not twice."] },
];

/** The page's main idea, made visible: one request going down through a web application. */
export default function Request() {
  const [job, setJob] = useState(0);
  const [run, setRun] = useState(0);
  const [at, setAt] = useState(3);
  const j = JOBS[job];

  useEffect(() => {
    if (calm()) return;
    const timers = [setTimeout(() => setAt(-1))];
    let t = run ? 150 : 1100;
    for (let k = 0; k <= j.end; k++) { timers.push(setTimeout(() => setAt(k), t)); t += job === 2 && k === 0 ? 2000 : 800; }
    return () => timers.forEach(clearTimeout);
  }, [job, run, j.end]);

  const pick = (k: number) => { setJob(k); setRun(run + 1); setAt(calm() ? JOBS[k].end : -1); };
  const done = at >= j.end;

  return (
    <div className={s.request} data-at={at} data-bad={(j.bad && done) || undefined} data-wait={(job === 2 && at === 0) || undefined}>
      <div className={s.model}>
        <Boards dark scene={SCENE} title="Four layers of a web application: the screen, the API, the rules on the server and the records">
          {(P) => {
            const spot = (k: number) => P(X + W, Y + H, GAP * (3 - k) + 1.5);
            const a = spot(0), z = spot(3), now = spot(Math.max(0, Math.min(at, j.end)));
            return (
              <>
                <path className={s.rail} d={`M${a[0]} ${a[1]}V${z[1]}`} />
                <g className={s.ball} style={{ transform: `translate(${now[0]}px, ${now[1]}px)`, opacity: at < 0 ? 0 : 1 }}><circle r="13" />{j.bad && done ? <path d="M-5 -5 5 5M5 -5-5 5" /> : <path d="M-5.5 0-1.5 4 6-4.5" />}</g>
              </>
            );
          }}
        </Boards>
        <ol>
          {LAYERS.map((l, k) => {
            const seen = at >= k || (done && k > j.end);
            return <li key={l} data-on={seen || undefined} data-stop={(j.bad && done && k === j.end) || undefined}><b>{l}</b><span>{seen ? j.log[k] : ""}</span></li>;
          })}
        </ol>
      </div>
      <div className={s.jobs}>
        <p id="try-request">Send a request through it</p>
        <div role="group" aria-labelledby="try-request">
          {JOBS.map((i, k) => <button key={i.name} type="button" aria-pressed={k === job} onClick={() => pick(k)}>{i.name}</button>)}
        </div>
        <p className="sr-only" role="status">{done && run ? j.log[j.end] : ""}</p>
      </div>
    </div>
  );
}
