"use client";

import { useState } from "react";
import s from "./webapp.module.css";

/* Five small working screens, one for each common build. Sample data. */

function Tool() {
  const [ask, setAsk] = useState("55");
  const [sent, setSent] = useState(false);
  const n = Number(ask), stock = 40;
  const wrong = !ask || !Number.isInteger(n) || n < 1 ? "Enter a whole number." : n > stock ? `Only ${stock} in stock. Ask for ${stock} or fewer.` : "";
  return (
    <div className={`${s.ui} ${s.tool}`}>
      <table>
        <caption>Stock requests</caption>
        <thead><tr><th scope="col">Item</th><th scope="col">In stock</th><th scope="col">Request</th></tr></thead>
        <tbody>
          <tr><th scope="row">Safety gloves</th><td>210</td><td>60</td></tr>
          <tr><th scope="row">Test leads</th><td>85</td><td>12</td></tr>
          <tr data-edit><th scope="row"><label htmlFor="demo-ask">Batteries</label></th><td>{stock}</td><td><input id="demo-ask" inputMode="numeric" value={ask} aria-invalid={Boolean(wrong)} aria-describedby="demo-rule" onChange={(e) => { setAsk(e.target.value.trim().slice(0, 4)); setSent(false); }} /></td></tr>
        </tbody>
      </table>
      <div className={s.row}>
        <p id="demo-rule" role="status" data-bad={Boolean(wrong) || undefined}>{wrong || (sent ? `Request for ${n} sent.` : "Within the rules.")}</p>
        <button type="button" disabled={Boolean(wrong) || sent} onClick={() => setSent(true)}>Send request</button>
      </div>
    </div>
  );
}

const ORDERS = [["1042", "Oak desk"], ["1043", "Desk lamp"], ["1044", "Filing unit"], ["1045", "Side table"]];
function Panel() {
  const [picked, setPicked] = useState<string[]>(["1042", "1043"]);
  const [shipped, setShipped] = useState<string[]>([]);
  return (
    <div className={`${s.ui} ${s.panel}`}>
      <p className={s.uiTitle}>Orders to ship</p>
      <ul>
        {ORDERS.map(([id, name]) => {
          const gone = shipped.includes(id);
          return <li key={id} data-gone={gone || undefined}><label><input type="checkbox" disabled={gone} checked={picked.includes(id)} onChange={(e) => setPicked(e.target.checked ? [...picked, id] : picked.filter((p) => p !== id))} /><b>{id}</b>{name}<span>{gone ? "Shipped" : "Ready"}</span></label></li>;
        })}
      </ul>
      <div className={s.row}>
        {shipped.length > 0 && <button type="button" data-quiet onClick={() => { setPicked([]); setShipped([]); }}>Undo</button>}
        <button type="button" disabled={!picked.length} onClick={() => { setShipped([...shipped, ...picked]); setPicked([]); }}>{picked.length ? `Mark ${picked.length} as shipped` : "Select orders"}</button>
      </div>
    </div>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"], HOURS = ["9:00", "11:00", "14:00", "16:00"], TAKEN = [1, 4, 7, 8, 13, 15, 19];
function Booking() {
  const [slot, setSlot] = useState<number | null>(6);
  const [booked, setBooked] = useState(false);
  const name = (k: number) => `${DAYS[k % 5]} ${HOURS[Math.floor(k / 5)]}`;
  return (
    <div className={`${s.ui} ${s.booking}`}>
      <p className={s.uiTitle}>Choose a time</p>
      <div className={s.slots}>
        {DAYS.map((t) => <b key={t}>{t}</b>)}
        {Array.from({ length: 20 }, (_, k) => <button key={k} type="button" disabled={TAKEN.includes(k) || (booked && k !== slot)} aria-pressed={k === slot} aria-label={name(k)} onClick={() => setSlot(k)}>{HOURS[Math.floor(k / 5)]}</button>)}
      </div>
      <div className={s.row}>
        <p role="status">{slot === null ? "Pick a free time." : booked ? `${name(slot)} is booked.` : `${name(slot)} is free.`}</p>
        <button type="button" disabled={slot === null} onClick={() => setBooked(!booked)}>{booked ? "Change booking" : "Book it"}</button>
      </div>
    </div>
  );
}

function Offline() {
  const [on, setOn] = useState(false);
  const [notes, setNotes] = useState([{ t: "Meter read", sent: true }, { t: "Photo added", sent: false }]);
  const waiting = notes.filter((n) => !n.sent).length;
  return (
    <div className={s.phone}>
      <div className={`${s.ui} ${s.phoneUi}`}>
        <button type="button" role="switch" aria-checked={on} onClick={() => { setOn(!on); if (!on) setNotes(notes.map((n) => ({ ...n, sent: true }))); }}>Signal<i /></button>
        <p className={s.uiTitle}>Site visit</p>
        <ul>{notes.map((n, k) => <li key={k}><b>{n.t}</b><span data-wait={!n.sent || undefined}>{n.sent ? "Sent" : "Waiting"}</span></li>)}</ul>
        <p role="status">{waiting ? `${waiting} saved on this phone. Sends when the signal returns.` : "Everything is sent."}</p>
        <button type="button" disabled={notes.length > 4} onClick={() => setNotes([...notes, { t: `Note ${notes.length - 1}`, sent: on }])}>Add a note</button>
      </div>
    </div>
  );
}

const USERS = [["Customer", ["Orders", "Invoices", "Support"]], ["Supplier", ["Purchase orders", "Deliveries", "Payments"]], ["Partner", ["Referrals", "Shared files", "Reports"]]] as const;
function Accounts() {
  const [u, setU] = useState(0);
  return (
    <div className={`${s.ui} ${s.accounts}`}>
      <div role="group" aria-label="Sign in as">{USERS.map(([n], k) => <button key={n} type="button" aria-pressed={k === u} onClick={() => setU(k)}>{n}</button>)}</div>
      <p className={s.uiTitle}>What a {USERS[u][0].toLowerCase()} sees</p>
      <ul key={u}>{USERS[u][1].map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

const DEMOS = [Tool, Panel, Booking, Offline, Accounts];
export function Demo({ n }: { n: number }) { const One = DEMOS[n]; return <One />; }

/** The arithmetic behind “it costs hours each month”: delay, opens and people, over 21 working days. */
export function Speed() {
  const [delay, setDelay] = useState(0.5);
  const [opens, setOpens] = useState(300);
  const [people, setPeople] = useState(10);
  const hours = (delay * opens * people * 21) / 3600;
  const rows: [string, string, number, (n: number) => void, number, number, number][] = [
    ["Delay on each open", `${delay.toFixed(1)} s`, delay, setDelay, 0.1, 3, 0.1],
    ["Opens a day, each person", String(opens), opens, setOpens, 20, 600, 20],
    ["People using it", String(people), people, setPeople, 1, 100, 1],
  ];
  return (
    <div className={s.calc}>
      <p role="status"><b>{hours < 10 ? hours.toFixed(1) : Math.round(hours).toLocaleString("en")}</b> hours of waiting each month</p>
      <div>
        {rows.map(([label, text, v, set, min, max, step]) => (
          <label key={label}><span>{label}<output>{text}</output></span>
            <input type="range" min={min} max={max} step={step} value={v} aria-valuetext={text} onChange={(e) => set(Number(e.target.value))} style={{ "--at": `${((v - min) / (max - min)) * 100}%` } as React.CSSProperties} />
          </label>
        ))}
        <small>Counted over 21 working days.</small>
      </div>
    </div>
  );
}

/** Tick what sounds familiar and get a plain answer. */
export function Signs({ list }: { list: string[] }) {
  const [on, setOn] = useState<number[]>([]);
  const n = on.length;
  return (
    <div className={s.signs}>
      <ul>{list.map((t, k) => <li key={t}><label><input type="checkbox" checked={on.includes(k)} onChange={(e) => setOn(e.target.checked ? [...on, k] : on.filter((i) => i !== k))} /><span>{t}</span></label></li>)}</ul>
      <p role="status">{n === 0 ? "Tick the ones that sound familiar." : n < 3 ? `${n} of ${list.length}. A no-code tool may still be enough for now.` : `${n} of ${list.length}. A web application is worth a proper conversation.`}</p>
    </div>
  );
}
