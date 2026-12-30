import Herosection from "../Herosection";
import HeroMockup from "../HeroMockups";
import NewHerosection from "../NewHerosection";
import ServicesHero from "../ServicesHero";
import { getTrail, type Doc } from "@/utils/doc";

/** Pictures of the four audience pages. */
export const AUDIENCE: Record<string, { hero: string; photo: string }> = {
  "/startups-founders": { hero: "/images/agencies-studios-approch.webp", photo: "/images/startups-founders-core-capabilities-challenge-light.webp" },
  "/businesses-brands": { hero: "/images/businesses-brands-hero-image-light.webp", photo: "/images/core-capabilities-challenge-light.webp" },
  "/scale-ups-enterprise": { hero: "/images/scale-ups-enterprise-hero-image-light.webp", photo: "/images/scale-ups-enterprise-core-capabilities-challenge-light.webp" },
  "/agencies-studios": { hero: "/images/agencies-studios-hero-image-light.webp", photo: "/images/agencies-studios-core-capabilities-challenge-light.webp" },
};

const PRACTICE: Record<string, "product" | "digital" | "seo" | "ai"> = {
  "Product Engineering": "product", "Digital Experience Systems": "digital", "SEO & Performance Growth": "seo", "AI & Automation Systems": "ai", "Python & AI Engineering": "ai",
};

/** Splits a page title in two, so its last part can be green. */
export function splitTitle(h1: string): [string, string] {
  const cut = h1.match(/^(.+?[,:?]) (.+)$/);
  if (cut) {
    const words = cut[2].split(" ").length;
    if (words >= 2 && words <= 8) return [cut[1], cut[2]];
  }
  const words = h1.split(" ");
  return [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
}

/** Keeps words such as "engineering-led" on one line. */
const keep = (text: string) =>
  text.split(" ").map((w, i) => <span key={i}>{i > 0 && " "}{w.includes("-") ? <span className="whitespace-nowrap">{w}</span> : w}</span>);

/** Buttons that jump down the same page instead of opening another one. */
export const JUMP: Record<string, string> = { "/careers": "#roles", "/insights": "#latest", "/contact": "#start" };

export default function DocHero({ page }: { page: Doc }) {
  const { path } = page;
  const trail = getTrail(path);
  const [before, after] = splitTitle(page.h1);
  const name = page.label;
  const main = { text: page.cta, slug: JUMP[path] ?? "/contact" };
  const second = { text: page.second!.label, slug: page.second!.href };

  if (AUDIENCE[path]) {
    return <NewHerosection trail={trail} label={name} titleBefore={before} titleAfter={after} description={page.intro} primaryButton={main} secondaryButton={second} video={AUDIENCE[path].hero} />;
  }

  const kind = trail?.map(([n]) => PRACTICE[n]).findLast(Boolean) ?? (/^\/(services|solutions|technology)\//.test(path) ? "product" : undefined);
  if (kind) {
    return (
      <ServicesHero
        trail={trail} eyebrow={name} titleMain={before} titleHighlight={after} description={page.intro} bgColorClass="bg-hero"
        primaryCtaText={main.text} primaryCtaHref={main.slug} secondaryCtaText={second.text} secondaryCtaHref={second.slug} visual={<HeroMockup kind={kind} />}
      />
    );
  }
  return <Herosection trail={trail} label={name} title={<>{keep(before)} <span className="highlight">{keep(after)}</span></>} description={page.intro} primaryButton={main} secondaryButton={second} />;
}
