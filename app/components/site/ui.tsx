import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, X } from "lucide-react";
import { box } from "./iso/files.js";

/* Small parts that every section uses. */

export const vars = (v: Record<string, string | number>) => v as CSSProperties;
export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const no = (i: number) => String(i + 1).padStart(2, "0");
export const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" };

const isOutside = (href: string) => /^(https?:|mailto:|tel:)/.test(href);

/** A link: pages of this website open without a full reload, other addresses are plain links. */
export function A({ href, children, ...rest }: { href: string; children: ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  if (/^https?:/.test(href)) return <a href={href} {...NEW_TAB} {...rest}>{children}</a>;
  return isOutside(href) || href.startsWith("#") ? <a href={href} {...rest}>{children}</a> : <Link href={href} {...rest}>{children}</Link>;
}

/** Turns [text](/page) inside a sentence into a link. */
export function rich(text: string): ReactNode {
  const parts = text.split(/\[([^\]]+)\]\((\/[^)]*)\)/);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (i % 3 === 0 ? part : i % 3 === 2 ? null : <Link key={i} href={parts[i + 1]} className="xt">{part}</Link>));
}

/** The round arrow of buttons and link rows */
export const Go = () => <ArrowRight aria-hidden="true" />;

export const Btn = ({ href, children, line, className = "" }: { href: string; children: ReactNode; line?: boolean; className?: string }) => (
  <A href={href} className={`btn ${line ? "o" : ""} ${className}`}><span>{children}</span><i className="dc" aria-hidden="true"><Go /></i></A>
);

export const Tick = ({ cross = false }: { cross?: boolean }) => (cross ? <X strokeWidth={2.4} aria-hidden="true" /> : <Check strokeWidth={2.4} aria-hidden="true" />);
export const PlusSign = () => <Plus aria-hidden="true" />;

/** A drawing that is part of the page, because the page moves its pieces. */
export const Raw = ({ html }: { html: string }) => <span className="raw" dangerouslySetInnerHTML={{ __html: html }} />;

/** A drawing from /art. It is decoration: the words next to it say the same. */
export function Art({ name, className = "xi", eager = false }: { name: string; className?: string; eager?: boolean }) {
  const [width, height] = box(name);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/art/${name}`} alt="" width={width} height={height} className={className} decoding="async" draggable={false} {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const })} />;
}

/** Heading of a section, with its sentences beside it on a computer. */
export function Head({ title, intro, eyebrow, className = "" }: { title: string; intro?: string[]; eyebrow?: string; className?: string }) {
  return (
    <div className={`xh ${className}`}>
      {eyebrow ? <div><p className="ey">{eyebrow}</p><h2>{title}</h2></div> : <h2>{title}</h2>}
      {intro?.length ? <div>{intro.map((t) => <p key={t} className="xpa">{rich(t)}</p>)}</div> : null}
    </div>
  );
}
