"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { menus } from "../components/menu";
import { Button } from "./kit";
import { to } from "./links";
import d from "./draft.module.css";

const GROUPS = menus.find((m) => m.key === "services")!.groups;
const LINKS = [["Solutions", "/solutions"], ["Industries", "/industries"], ["Our Work", "/work"], ["Insights", "/insights"], ["About", "/about"]];

/** Header of the two draft pages. Same destinations as the live header. */
export default function Header({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [moved, setMoved] = useState(false);
  const [away, setAway] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setMoved(y > 8);
      if (Math.abs(y - last) > 6) { setAway(y > last && y > 400); last = y; }
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); } };
    const out = (e: Event) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener("keydown", key);
    addEventListener("pointerdown", out);
    addEventListener("focusin", out);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", out); removeEventListener("focusin", out); };
  }, [open]);

  const logo = <Image src={dark ? "/images/devwings-logo-white.png" : "/images/devwings-logo.webp"} alt="Devwings" width={550} height={160} priority />;

  return (
    <header ref={root} className={`${d.head} ${dark ? d.dark : ""}`} data-moved={moved || undefined} data-away={(away && !open) || undefined}>
      <a href="#main" className={d.skip}>Skip to content</a>
      <div className={`${d.wrap} ${d.bar}`}>
        <Link href={to("/")} className={d.logo}>{logo}</Link>
        <nav className={d.nav} aria-label="Main">
          <button ref={trigger} type="button" aria-expanded={open} aria-controls="draft-services" onClick={() => setOpen(!open)}>
            Services
            <svg width="11" height="7" viewBox="0 0 11 7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m1 1 4.5 4.5L10 1" /></svg>
          </button>
          {LINKS.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}
        </nav>
        <div className={d.cta}><Button href="/contact">Discuss a Project</Button></div>
        <button type="button" className={d.burger} aria-label="Open menu" onClick={() => sheet.current?.showModal()}><i /><i /></button>
      </div>

      {open && (
        <div id="draft-services" className={d.panel}>
          <div className={`${d.wrap} ${d.groups}`}>
            {GROUPS.map((g) => (
              <div key={g.label}>
                <h2>{g.href ? <Link href={g.href}>{g.label}</Link> : g.label}</h2>
                <p>{g.text}</p>
                <ul>{g.links.map((l) => <li key={l.href}><Link href={to(l.href)} onClick={() => setOpen(false)}>{l.title}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      )}

      <dialog ref={sheet} className={d.sheet} aria-label="Menu" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) sheet.current?.close(); }}>
        <div className={`${d.sheetIn} ${d.dark}`}>
          <div className={d.sheetTop}>
            <Link href={to("/")} className={d.logo}><Image src="/images/devwings-logo-white.png" alt="Devwings" width={550} height={160} /></Link>
            <button type="button" className={d.close} onClick={() => sheet.current?.close()}>Close</button>
          </div>
          <nav aria-label="Mobile">
            <Link href="/services">Services</Link>
            <ul>
              {GROUPS.filter((g) => g.href).map((g) => <li key={g.label}><Link href={g.href!}>{g.label}</Link></li>)}
              <li><Link href={to("/services/web-applications")}>Web Applications</Link></li>
              <li><Link href="/pricing">Pricing Guide</Link></li>
            </ul>
            {LINKS.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}
          </nav>
          <Button href="/contact">Discuss a Project</Button>
        </div>
      </dialog>
    </header>
  );
}
