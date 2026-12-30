"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Blocks, Bot, Boxes, Braces, ChartColumn, Clapperboard, Cloud, Code2, Database, FileSearch, FileText, Frame, Gauge, Globe, LayoutTemplate, Megaphone, MessageCircle, MonitorSmartphone, PenTool, Rocket, Search, Share2, ShoppingBag, ShoppingCart, Smartphone, Sparkles, Store, Target, TrendingUp, Workflow, type LucideIcon } from "lucide-react";
import Container from "../Container";
import Heading from "../Heading";
import { ActionButton } from "../ui/Button";

interface Item { name: string; note: string; icon: LucideIcon; href?: string }
interface Service { id: string; tab: string; icon: LucideIcon; text: string; href: string; cta: string; items: Item[] }

const SERVICES: Service[] = [
  {
    id: "web-apps", tab: "Web & SaaS Products", icon: Code2, href: "/product-engineering", cta: "Explore Product Engineering",
    text: "Custom software, SaaS platforms and business systems built on a foundation that can grow.",
    items: [
      { name: "React & Next.js", note: "Web applications", icon: Braces },
      { name: "Node.js", note: "APIs and backends", icon: Boxes },
      { name: "PostgreSQL & MongoDB", note: "Data platforms", icon: Database },
      { name: "AWS & Vercel", note: "Cloud and delivery", icon: Cloud },
    ],
  },
  {
    id: "mobile", tab: "Mobile App Development", icon: Smartphone, href: "/product-engineering", cta: "Explore Mobile Development",
    text: "iOS and Android apps designed for useful, reliable everyday experiences.",
    items: [
      { name: "React Native", note: "One codebase, two platforms", icon: Smartphone },
      { name: "Flutter", note: "Cross-platform apps", icon: Blocks },
      { name: "Push & messaging", note: "Customer engagement", icon: MessageCircle },
      { name: "Store release", note: "App Store and Google Play", icon: Rocket },
    ],
  },
  {
    id: "websites", tab: "Websites & CMS", icon: MonitorSmartphone, href: "/digital-experience", cta: "Explore Digital Experience",
    text: "High-performing websites your team can update without waiting for a developer.",
    items: [
      { name: "Webflow", note: "Visual development", icon: LayoutTemplate, href: "/webflow-development" },
      { name: "Framer", note: "Fast marketing sites", icon: Frame, href: "/framer-development" },
      { name: "Sanity", note: "Structured content", icon: FileText, href: "/sanity-development" },
      { name: "Strapi", note: "Open-source headless CMS", icon: Database, href: "/strapi-development" },
      { name: "Headless WordPress", note: "Familiar editing, modern front end", icon: Globe, href: "/headless-wordpress-development" },
    ],
  },
  {
    id: "ecommerce", tab: "Ecommerce", icon: ShoppingCart, href: "/digital-experience", cta: "Explore Ecommerce",
    text: "Online stores planned around product discovery, clear buying journeys and simple checkout.",
    items: [
      { name: "Shopify", note: "Hosted commerce", icon: ShoppingBag },
      { name: "WooCommerce", note: "Commerce on WordPress", icon: Store },
      { name: "Headless stores", note: "Custom storefronts", icon: Braces },
      { name: "Payment & shipping", note: "System integrations", icon: Workflow },
    ],
  },
  {
    id: "seo", tab: "SEO & Performance", icon: TrendingUp, href: "/seo-performance-growth", cta: "Explore Growth Services",
    text: "Search, content and paid activity connected to enquiries and sales, not only to traffic.",
    items: [
      { name: "Technical SEO", note: "Crawling, speed, structure", icon: FileSearch },
      { name: "AI search", note: "AEO and GEO", icon: Sparkles },
      { name: "Google & Meta Ads", note: "Paid campaigns", icon: Target },
      { name: "GA4 & Search Console", note: "Measurement", icon: ChartColumn },
    ],
  },
  {
    id: "social", tab: "Social & Video", icon: Megaphone, href: "/smo-services", cta: "Explore SMO Services",
    text: "Consistent profiles, useful content and short video that keep your brand visible.",
    items: [
      { name: "Social media optimization", note: "Profiles and content", icon: Share2, href: "/smo-services" },
      { name: "Video generation", note: "AI-assisted production", icon: Clapperboard, href: "/video-generation" },
      { name: "Creative design", note: "Posts and ad visuals", icon: PenTool },
      { name: "Reporting", note: "What works and why", icon: Gauge },
    ],
  },
  {
    id: "ai", tab: "AI & Automation", icon: Bot, href: "/ai-automation", cta: "Explore AI & Automation",
    text: "Assistants, agents and connected workflows that take repetitive work off your team.",
    items: [
      { name: "OpenAI, Claude & Gemini", note: "Language models", icon: Sparkles },
      { name: "n8n, Make & Zapier", note: "Workflow automation", icon: Workflow },
      { name: "LangChain", note: "Agents and retrieval", icon: Blocks },
      { name: "Python", note: "Data and machine learning", icon: Code2 },
    ],
  },
];

/** Services on the left, the platforms and technologies behind each one on the right. */
export default function ServicesTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + SERVICES.length) % SERVICES.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="section-gap bg-white">
      <Container>
        <Heading
          upText="Services & Platforms"
          heading="The Platforms Behind <span class='highlight'>Every Service</span>"
          subheading="Choose a service to see the tools and technologies we use to deliver it."
        />
        <div className="grid overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_20px_50px_-36px_rgba(16,36,26,0.45)] lg:grid-cols-[320px_1fr]">
          <div
            role="tablist"
            aria-label="Services"
            onKeyDown={onKey}
            className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-gray-200 bg-surface-soft p-3 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r lg:p-4"
          >
            {SERVICES.map((s, i) => {
              const on = i === active;
              return (
                <button
                  key={s.id}
                  ref={(el) => { tabs.current[i] = el; }}
                  type="button"
                  role="tab"
                  id={`svc-tab-${s.id}`}
                  aria-selected={on}
                  aria-controls={`svc-panel-${s.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`flex shrink-0 cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-[15px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary ${on ? "bg-ink text-white" : "text-ink hover:bg-hover"}`}
                >
                  <s.icon size={20} strokeWidth={1.8} aria-hidden="true" className={on ? "text-lime-bg" : "text-primary"} />
                  {s.tab}
                </button>
              );
            })}
          </div>

          {SERVICES.map((s, i) => (
            <div
              key={s.id}
              role="tabpanel"
              id={`svc-panel-${s.id}`}
              aria-labelledby={`svc-tab-${s.id}`}
              hidden={i !== active}
              className="p-5 sm:p-8 lg:min-h-[470px] lg:p-10"
            >
              <div className="flex h-full flex-col">
                <div className="flex items-start gap-4 border-b border-gray-200 pb-6">
                  <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:flex">
                    <s.icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="card-title mb-1! text-[22px]!">{s.tab}</h3>
                    <p className="card-description max-w-xl">{s.text}</p>
                  </div>
                </div>
                <ul className="grid gap-3 py-6 sm:grid-cols-2">
                  {s.items.map((item) => {
                    const body = (
                      <>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <item.icon size={19} strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-[15px] font-bold text-ink">{item.name}</span>
                          <span className="block text-sm text-muted">{item.note}</span>
                        </span>
                      </>
                    );
                    const cls = "flex h-full items-center gap-3.5 rounded-2xl bg-surface-soft p-3.5 shadow-[0_0_0_1px_#e6ebe4]";
                    return (
                      <li key={item.name}>
                        {item.href ? (
                          <Link href={item.href} className={`${cls} transition-shadow duration-200 hover:shadow-[0_0_0_1px_#e6ebe4,0_14px_28px_-18px_rgba(16,36,26,0.5)]`}>{body}</Link>
                        ) : (
                          <div className={cls}>{body}</div>
                        )}
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-auto">
                  <ActionButton slug={s.href}>{s.cta}</ActionButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
