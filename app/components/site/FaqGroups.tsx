"use client";

import { useRef, useState } from "react";
import { ChevronDown, Handshake, KeyRound, Layers, LifeBuoy, Plus, Receipt, Search, Workflow, X } from "lucide-react";
import { rich } from "./ui";

const ICONS = [Handshake, Receipt, Workflow, KeyRound, LifeBuoy, Layers];
const count = (n: number) => `${n} ${n === 1 ? "question" : "questions"}`;

interface Group { title: string; faqs: { question: string; answer: string }[] }

/** All questions in their groups, with search. One answer is open at a time. */
export default function FaqGroups({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const [open, setOpen] = useState<string | null>("group-0-0");
  const list = useRef<HTMLDivElement>(null);

  const q = query.toLowerCase().trim();
  const shown = groups
    .map((g, i) => ({ ...g, id: `group-${i}`, Icon: ICONS[i % ICONS.length], faqs: g.faqs.map((f, k) => ({ ...f, id: `group-${i}-${k}` })).filter((f) => !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)) }))
    .filter((g) => g.faqs.length && (q || active === "all" || g.id === active));

  const select = (id: string) => {
    setActive(id);
    setQuery("");
    setOpen(id === "all" ? null : `${id}-0`);
    requestAnimationFrame(() => {
      const el = list.current;
      if (el && el.getBoundingClientRect().top < 90) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
    });
  };

  return (
    <div className="fqg" ref={list}>
      <aside>
        <p>Browse Sections</p>
        <div role="navigation" aria-label="Question groups">
          {groups.map((g, i) => {
            const I = ICONS[i % ICONS.length], on = active === `group-${i}` && !q;
            return <button key={g.title} type="button" onClick={() => select(`group-${i}`)} aria-current={on ? "true" : undefined}><I strokeWidth={1.8} aria-hidden="true" /><span>{g.title}</span><b aria-label={count(g.faqs.length)}>{g.faqs.length}</b></button>;
          })}
        </div>
      </aside>
      <div>
        <div className="fnd two">
          <div className="fsr">
            <Search aria-hidden="true" />
            <input type="text" placeholder="Search questions..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search questions" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X aria-hidden="true" /></button>}
          </div>
          <div className="fsl">
            <select aria-label="Section" value={active} onChange={(e) => select(e.target.value)}>
              <option value="all">All Sections</option>
              {groups.map((g, i) => <option key={g.title} value={`group-${i}`}>{g.title}</option>)}
            </select>
            <ChevronDown aria-hidden="true" />
          </div>
        </div>
        {shown.map(({ id, title, Icon, faqs }) => (
          <section key={id} id={id} className="fqs">
            <div><Icon strokeWidth={1.8} aria-hidden="true" /><h2>{title}</h2><span>{count(faqs.length)}</span></div>
            {faqs.map((f) => (
              <div key={f.id} className={`fqi ${open === f.id ? "on" : ""}`}>
                <h3><button type="button" aria-expanded={open === f.id} aria-controls={`${f.id}-a`} onClick={() => setOpen(open === f.id ? null : f.id)}><span>{f.question}</span><i className="pm1" aria-hidden="true"><Plus /></i></button></h3>
                <div className="fan" id={`${f.id}-a`}><div><p>{rich(f.answer)}</p></div></div>
              </div>
            ))}
          </section>
        ))}
        {shown.length === 0 && <p className="nor">No matching questions found for &ldquo;{query}&rdquo;.</p>}
      </div>
    </div>
  );
}
