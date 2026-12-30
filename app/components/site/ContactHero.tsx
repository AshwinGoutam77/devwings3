"use client";

import { useState, type ReactNode } from "react";
import type { Trail } from "@/utils/doc";
import { COUNTRIES, HeroGlobe, type Country } from "./Globe";
import { Crumbs } from "./Crumbs";

const STATS = [["200+", "Digital solutions"], ["80+", "Client partnerships"], ["18+", "Years of engineering, led by our founder"], ["10+", "Countries served"]];

/** First screen of the contact page. Pointing at a country turns the globe to it. */
export default function ContactHero({ trail, label, title, text, children }: { trail: Trail; label?: string; title: ReactNode; text: string; children: ReactNode }) {
  const [focus, setFocus] = useState<Country | null>(null);
  return (
    <section className="hero dark xhr bhr xr chr">
      <div className="w">
        <div>
          <Crumbs trail={trail} />
          {label && <p className="xl">{label}</p>}
          <h1>{title}</h1>
          <p className="xpa">{text}</p>
          {children}
          <dl>{STATS.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <div className="xhv"><HeroGlobe focus={focus} /></div>
        <div className="cty">
          <p id="countries-served"><b>Countries we work with</b> <span aria-hidden="true">Point at one to find it on the globe</span></p>
          <ul aria-labelledby="countries-served">
            {COUNTRIES.map((c) => (
              <li key={c.code} className={focus === c ? "on" : undefined} onPointerEnter={() => setFocus(c)} onPointerLeave={() => setFocus(null)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/flags/${c.code}.svg`} alt="" width={26} height={26} />{c.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
