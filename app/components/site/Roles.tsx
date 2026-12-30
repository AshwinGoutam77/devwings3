"use client";

import { useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { JOBS } from "../../careers/jobs";
import ApplyButton from "./ApplyButton";

const KEYS = ["stream", "experience", "location"] as const;
type Key = (typeof KEYS)[number];
const LABELS: Record<Key, [label: string, all: string]> = { stream: ["Department", "All departments"], experience: ["Experience", "All experience levels"], location: ["Location", "All locations"] };
const VALUES = Object.fromEntries(KEYS.map((k) => [k, [...new Set(JOBS.map((j) => j[k]))].sort()])) as Record<Key, string[]>;
const NONE: Record<Key, string> = { stream: "all", experience: "all", location: "all" };

const Other = ({ className }: { className: string }) => (
  <div className={`oth ${className}`}>
    <h3>Don&apos;t See the Right Role?</h3>
    <p>Tell us about your experience and the kind of work you want to do.</p>
    <ApplyButton>Submit Your Profile</ApplyButton>
  </div>
);

/** The open roles, with search and filters */
export default function Roles() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(NONE);
  const q = query.trim().toLowerCase();
  const jobs = JOBS.filter((j) => (!q || [j.title, j.description, j.stream, j.experience, j.location, ...j.skills].join(" ").toLowerCase().includes(q)) && KEYS.every((k) => filter[k] === "all" || j[k] === filter[k]));
  const filtered = q !== "" || KEYS.some((k) => filter[k] !== "all");
  const reset = () => { setQuery(""); setFilter(NONE); };

  return (
    <div className="rol">
      <aside>
        <h2>Open Roles</h2>
        <p className="xpa">Engineering, design, SEO, AI, content and delivery.</p>
        <p aria-live="polite" className="cnt"><b>{jobs.length}</b> open {jobs.length === 1 ? "role" : "roles"}</p>
        <Other className="wide" />
      </aside>
      <div>
        <div className="fnd">
          <div className="fsr">
            <Search aria-hidden="true" />
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by job title, skill or keyword" aria-label="Search roles" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X aria-hidden="true" /></button>}
          </div>
          {KEYS.map((k) => (
            <div key={k} className="fsl">
              <select aria-label={LABELS[k][0]} value={filter[k]} onChange={(e) => setFilter((f) => ({ ...f, [k]: e.target.value }))}>
                <option value="all">{LABELS[k][1]}</option>
                {VALUES[k].map((v) => <option key={v}>{v}</option>)}
              </select>
              <ChevronDown aria-hidden="true" />
            </div>
          ))}
        </div>
        {filtered && <button type="button" className="clr" onClick={reset}><X aria-hidden="true" /> Clear all filters</button>}
        <ul className="jbs">
          {jobs.map((j) => (
            <li key={j.title}>
              <div><h3>{j.title}</h3><p>{j.description}</p></div>
              <ul>{KEYS.map((k) => <li key={k}>{j[k]}</li>)}</ul>
              <ApplyButton position={j.title}>Apply</ApplyButton>
            </li>
          ))}
        </ul>
        {jobs.length === 0 && <div className="nor"><h3>No matching roles</h3><p>Try another keyword or change your filters.</p><button type="button" className="btn" onClick={reset}><span>Clear Filters</span></button></div>}
        <Other className="nrw" />
      </div>
    </div>
  );
}
