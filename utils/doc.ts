import type { Metadata } from "next";
import trails from "@/content/trails.json";

/* Page content lives in content/final, one JSON file per page. To change words, edit the file; the design stays in app/components/doc.
   content/pages holds only the older text that the design drafts (home-draft, web-applications-draft) still use. */

export interface DocItem { title: string; text?: string; href?: string; label?: string; points?: string[]; /** Lets a menu link open the page at this card */ id?: string }

export interface DocSection {
  type: string;
  title: string;
  intro?: string[];
  items?: DocItem[];
  faqs?: { question: string; answer: string }[];
  list?: string[];
  head?: string[];
  rows?: string[][];
  good?: string[];
  other?: string[];
  labels?: string[];
  names?: string[];
  photo?: string;
  label?: string;
  banner?: DocItem;
  /** Second-layer content: the visitor opens it with a tap. The words are always in the page. */
  tap?: boolean;
  /** Lists of problems or things to avoid: a cross in place of a tick */
  negative?: boolean;
  /** Checklist with boxes the visitor can tick (Resources page) */
  tick?: boolean;
  /** Name of the drawing in a "sample" section */
  art?: string;
}

export interface Doc {
  path: string;
  name: string;
  label: string;
  h1: string;
  intro: string;
  cta: string;
  /** Second button of the first screen */
  second?: { label: string; href: string };
  /** Last section of the page */
  closing?: { title: string; text: string; button: string };
  eyebrow?: string;
  answer?: { q: string; a: string };
  seo: { title: string; description: string; index: boolean };
  schema: object[];
  sections: DocSection[];
}

export type Trail = [name: string, href: string][];

const fileOf = (path: string) => (path === "/" ? "home" : path.slice(1).replaceAll("/", "--"));

/** Text of a live page. */
export const loadPage = async (path: string): Promise<Doc> =>
  (await import(`@/content/final/${fileOf(path)}.json`)).default as unknown as Doc;

/** Older text, for the design drafts only. */
export const getPage = async (path: string): Promise<Doc> =>
  (await import(`@/content/pages/${fileOf(path)}.json`)).default as unknown as Doc;

export const getTrail = (path: string) => (trails as unknown as Record<string, Trail>)[path];

const OG_IMAGE = "/assets/og.png";

export const docMeta = ({ path, seo }: Pick<Doc, "path" | "seo">): Metadata => ({
  title: seo.title,
  description: seo.description,
  metadataBase: new URL("https://devwings.com"),
  alternates: { canonical: path },
  robots: { index: seo.index, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: path,
    siteName: "Devwings",
    locale: "en_US",
    type: path.startsWith("/insights/") ? "article" : "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Devwings, technology partner" }],
  },
  twitter: { card: "summary_large_image", site: "@devwingsdigital", title: seo.title, description: seo.description, images: [OG_IMAGE] },
});
