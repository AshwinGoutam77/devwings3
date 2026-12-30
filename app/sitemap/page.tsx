import type { Metadata } from "next";
import pages from "@/content/pages.json";
import { docMeta, loadPage } from "@/utils/doc";
import SitePage from "../components/site/Page";
import PageIndex from "../components/site/PageIndex";

export const generateMetadata = async (): Promise<Metadata> => docMeta(await loadPage("/sitemap"));

const PLATFORMS = ["wordpress", "shopify", "woocommerce", "webflow", "framer", "strapi", "sanity", "headless-wordpress"].map((s) => `/services/${s}`);
const pick = (test: (path: string) => boolean) =>
  pages.filter((p) => test(p.path) && !p.path.endsWith("-template")).map((p) => ({ name: p.name, href: p.path }));
const under = (folder: string) => pick((p) => p === folder || p.startsWith(`${folder}/`));

const GROUPS = [
  { title: "Company", subtitle: "Who we are and how we work", links: pick((p) => ["/", "/about", "/process", "/engagement-models", "/pricing", "/trust-security", "/where-we-work", "/testimonials", "/careers", "/contact"].includes(p)) },
  {
    title: "Services", subtitle: "What you can ask us for",
    links: pick((p) => ["/product-engineering", "/digital-experience", "/seo-performance-growth", "/ai-automation"].includes(p) || ((p === "/services" || p.startsWith("/services/")) && !PLATFORMS.includes(p))),
  },
  { title: "Solutions", subtitle: "By goal and by type of business", links: [...under("/solutions"), ...pick((p) => ["/startups-founders", "/businesses-brands", "/scale-ups-enterprise", "/agencies-studios"].includes(p))] },
  {
    title: "Work", subtitle: "Client projects",
    links: [...under("/work"), { name: "Big Bang", href: "/work/bigbang" }, { name: "Pip Pip Yalah", href: "/work/pip-pip-yalah" }, { name: "World Caregivers", href: "/work/world-caregivers" }],
  },
  { title: "Platforms", subtitle: "Websites your team can update", links: pick((p) => PLATFORMS.includes(p)) },
  { title: "Industries", subtitle: "Sectors we work in", links: under("/industries") },
  { title: "Technology", subtitle: "The tools we build with", links: under("/technology") },
  { title: "Devwings Intelligence", subtitle: "Eight-question assessments", links: under("/intelligence") },
  {
    title: "Insights & Resources", subtitle: "Articles, checklists and answers",
    links: [...under("/insights"), { name: "Why Your Company Needs a Digital Marketing Firm", href: "/insights/why-your-company-requirements-a-digital-marketing-firm" }, ...pick((p) => p === "/resources" || p === "/faq")],
  },
];

export default async function SitemapPage() {
  return <SitePage page={await loadPage("/sitemap")} slots={{ "page index": (p) => <PageIndex {...p} groups={GROUPS} /> }} closing={false} />;
}
