import type { ReactNode } from "react";
import { getTrail, type Doc, type Trail } from "@/utils/doc";
import JsonLd from "../JsonLd";
import { heroes } from "./iso/approved.js";
import { drawing } from "./iso/files.js";
import { Crumbs } from "./Crumbs";
import { Art, Btn, Raw } from "./ui";

/** Buttons that jump down the same page instead of opening another one. */
export const JUMP: Record<string, string> = { "/careers": "#roles", "/insights": "#latest", "/contact": "#start" };

/** Splits a page title in two, so its last part can stand out. */
export function splitTitle(h1: string): [string, string] {
  const cut = h1.match(/^(.+?[,:?]) (.+)$/);
  if (cut) {
    const words = cut[2].split(" ").length;
    if (words >= 2 && words <= 8) return [cut[1], cut[2]];
  }
  const words = h1.split(" ");
  return [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
}

const DRAWN: Record<string, string> = { "/product-engineering": heroes.product, "/solutions/business-portals": heroes.portal };

/** Breadcrumb markup for search engines, for pages whose content file does not bring it */
export const trailSchema = (trail: Trail) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: `https://devwings.com${href}` })),
});

interface FrameProps { trail?: Trail; /** Adds breadcrumb markup */ markup?: boolean; label?: ReactNode; title: ReactNode; text?: string; children?: ReactNode; picture: ReactNode; className?: string }

/** First screen of an inner page: words on the left, one drawing about the page on the right. */
export function HeroFrame({ trail, markup, label, title, text, children, picture, className = "" }: FrameProps) {
  return (
    <section className={`hero dark xhr bhr xr ${className}`}>
      {markup && trail && <JsonLd data={trailSchema(trail)} />}
      <div className="w">
        <div>
          {trail && <Crumbs trail={trail} />}
          {label && <p className="xl">{label}</p>}
          <h1>{title}</h1>
          {text && <p className="xpa">{text}</p>}
          {children}
        </div>
        <div className="xhv">{picture}</div>
      </div>
    </section>
  );
}

const NAMED = (path: string) => `hero-${path.slice(1).replaceAll("/", ".")}.svg`;
/** The drawing of a page. Pages without one of their own (templates) share a general drawing. */
export const heroArt = (path: string) => (DRAWN[path] ? <Raw html={DRAWN[path]} /> : <Art name={drawing(NAMED(path)) ? NAMED(path) : "hero-other.svg"} className="xhero" eager />);

export default function Hero({ page }: { page: Doc }) {
  const [before, after] = splitTitle(page.h1);
  return (
    <HeroFrame trail={getTrail(page.path)} label={page.label} title={<>{before} <mark className={after.length > 24 ? "lg" : undefined}>{after}</mark></>} text={page.intro} picture={heroArt(page.path)} className={page.h1.length + page.intro.length / 3 > 104 ? "lng" : ""}>
      <div className="a">
        <Btn href={JUMP[page.path] ?? "/contact"}>{page.cta}</Btn>
        {page.second && <Btn href={page.second.href} line>{page.second.label}</Btn>}
      </div>
    </HeroFrame>
  );
}
