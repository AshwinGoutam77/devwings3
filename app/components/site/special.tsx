import Image from "next/image";
import type { DocItem } from "@/utils/doc";
import { pickIcons } from "../doc/icons";
import { Shell, type Props } from "./blocks";
import Drag from "./Drag";
import { A, Art, Go, Head, NEW_TAB, rich } from "./ui";

/* Sections that only one page uses. */

const LINKEDIN = "https://www.linkedin.com/in/prafullgupta-devwings/";
export const LinkedIn = ({ label }: { label: string }) => (
  <a href={LINKEDIN} {...NEW_TAB} aria-label={label} className="lin">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3 0-3-1.85-3s-2.13 1.45-2.13 2.9V21H10V9Z" /></svg>
  </a>
);

/** Numbers in one strip, used on About and Careers. */
export const FigureStrip = ({ items }: { items: DocItem[] }) => (
  <dl className="fst">{items.map((i) => <div key={i.text}><dt>{i.text}</dt><dd>{i.title}</dd></div>)}</dl>
);

export function FounderIntro({ s, look }: Props) {
  const isFigure = (i: DocItem) => /^\d/.test(i.title);
  const points = s.items!.filter((i) => !isFigure(i)), icons = pickIcons(points);
  return (
    <Shell look={look} name="fin">
      <div className="fig">
        <div className="fip">
          <Image src="/images/clarity-who-we-are.webp" alt="Prafull Gupta, founder of Devwings" width={620} height={700} sizes="(min-width:1000px) 36vw, 90vw" />
          <p className="plate"><b>Prafull Gupta</b><span>Founder, Devwings</span></p>
        </div>
        <div>
          <h2>{s.title}</h2>
          {s.intro?.map((t) => <p key={t} className="xpa">{rich(t)}</p>)}
          <ul className="pil">{points.map((p, i) => { const I = icons[i]; return <li key={p.title}><I strokeWidth={1.8} aria-hidden="true" /><div><h3>{p.title}</h3><p>{rich(p.text!)}</p></div></li>; })}</ul>
        </div>
      </div>
      <FigureStrip items={s.items!.filter(isFigure)} />
    </Shell>
  );
}

export function FounderStory({ s, look }: Props) {
  return (
    <Shell look={look} name="fos" id="prafull">
      <Image src="/images/prafull-linkedin.jpeg" alt="Prafull Gupta" width={460} height={460} />
      <div>
        <div className="fon"><h2>{s.title}</h2><LinkedIn label="Prafull Gupta on LinkedIn" /></div>
        <p className="xl">Founder, Devwings</p>
        {s.intro?.map((t) => <p key={t} className="xpa">{rich(t)}</p>)}
      </div>
    </Shell>
  );
}

/** Stays empty until a client approves a quote. Do not add invented reviews. */
export function QuoteArea({ s, look, arts }: Props) {
  return (
    <Shell look={look} name="qta">
      <Art name={arts.pair({ title: "message team approval", text: s.title }, "c")} />
      <div><h2>{s.title}</h2>{s.intro?.map((t) => <p key={t} className="xpa">{t}</p>)}</div>
    </Shell>
  );
}

/** Article written before this website version, still online at its new address. */
const EARLIER = {
  title: "Why your company needs a digital marketing firm",
  href: "/insights/why-your-company-requirements-a-digital-marketing-firm",
  text: "How strategic expertise, coordinated marketing channels, analytics and ongoing optimisation support sustainable business growth.",
};
const COVERS = ["/images/expolore-articles.webp", "/images/growth-and-marketing-teams.webp"];

export function Articles({ s, look }: Props) {
  return (
    <Shell look={look} name="art" id="latest">
      <Head {...s} />
      <ul>
        {[...s.items!, EARLIER].map((a, i) => (
          <li key={a.title}>
            <A href={a.href!}>
              <Image src={COVERS[i % COVERS.length]} alt="" width={1000} height={560} sizes="(min-width:1000px) 50vw, 100vw" />
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <i className="go" aria-hidden="true"><Go /></i>
            </A>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* Concept designs, not client projects. The label on every picture says so. */
const CONCEPTS: [file: string, title: string, category: string][] = [
  ["desktop-1", "AERO-7", "Drone product website"], ["mobile-2", "Delivery assistant", "Logistics app"], ["desktop-2", "Vibe TRVL", "Travel website"], ["mobile-1", "Solaire", "App identity"],
  ["desktop-4", "Flaren", "AI product website"], ["desktop-5", "Cognix", "AI learning platform"], ["mobile-5", "Fitness coach", "Health and fitness app"], ["desktop-3", "Morphos", "Research institute website"],
  ["mobile-3", "Cubee", "Home energy app"], ["mobile-4", "Wallet", "Finance app"],
];

export function Showcase({ s, look }: Props) {
  return (
    <Shell look={look} name="shw">
      <Head {...s} />
      <Drag label="Concept designs">
        {CONCEPTS.map(([file, title, category]) => (
          <li key={title} className={file.startsWith("mobile") ? "tall" : undefined}>
            <Image src={`/images/${file}.webp`} alt={`Concept design: ${title}, ${category.toLowerCase()}`} width={file.startsWith("mobile") ? 450 : 930} height={600} draggable={false} />
            <small>Concept</small>
            <p><b>{title}</b><span>{category}</span></p>
          </li>
        ))}
      </Drag>
    </Shell>
  );
}
