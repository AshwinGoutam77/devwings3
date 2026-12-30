import type { Metadata } from "next";
import { Code2, Database, Newspaper, Plug, Puzzle, RefreshCw, Server, ShieldCheck } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "../components/ServiceDetailPage";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Strapi Development",
  kind: "product",
  title: "A Flexible CMS and API That",
  highlight: "You Control.",
  description:
    "We build with Strapi, the open-source headless CMS, to give you a custom admin panel, a clean API and the freedom to host your content where you want.",
  cta: "Discuss Your Strapi Project",
  servicesTitle: "Strapi Services for <span class='highlight'>Websites and Applications.</span>",
  servicesText: "We use Strapi when a project needs an editing area, an API and full control of the data.",
  services: [
    { icon: Database, title: "Strapi Setup & Content Types", text: "A clean content structure and admin panel for your project.", points: ["Content types", "Components", "Media library"] },
    { icon: Plug, title: "API Development", text: "REST or GraphQL APIs for your website, app or partner systems.", points: ["REST and GraphQL", "Custom endpoints", "API documentation"] },
    { icon: ShieldCheck, title: "Roles & Permissions", text: "The right access for editors, managers and applications.", points: ["User roles", "API tokens", "Access rules"] },
    { icon: Puzzle, title: "Plugins & Custom Logic", text: "Extend Strapi for the way your business works.", points: ["Custom plugins", "Webhooks", "Business rules"] },
    { icon: Server, title: "Hosting & Deployment", text: "A reliable setup on your own cloud or server.", points: ["Cloud deployment", "Database setup", "Backups"] },
    { icon: RefreshCw, title: "Upgrades & Migration", text: "Move to Strapi or to a newer version with a tested plan.", points: ["Version upgrades", "Content migration", "Testing"] },
  ],
  fitTitle: "Is Strapi the <span class='highlight'>Right Choice?</span>",
  fitText: "Strapi gives you control. Control also means someone has to take care of hosting and updates.",
  goodFit: [
    "You want to host the CMS and data yourself",
    "You need a CMS and an API together",
    "A website and a mobile app share content",
    "You need custom fields, rules or roles",
  ],
  otherFit: [
    "Nobody will look after the server and updates",
    "You need a small marketing site only",
    "Editors want to design pages visually",
    "You want a ready-made store",
  ],
  stepsTitle: "From Content Plan to <span class='highlight'>Working API.</span>",
  stepsText: "From the first call to launch and support, you always know what happens next and what we need from you.",
  steps: [
    { title: "Understand", description: "We learn about your goals, visitors, content and the tools you already use." },
    { title: "Plan & Design", description: "We agree the pages, content structure and design before building." },
    { title: "Build & Connect", description: "We build the site, add your content and connect forms, analytics and other tools." },
    { title: "Launch & Support", description: "We test on real screen sizes, plan redirects, launch and train your team." },
  ],
  relatedTitle: "Works Well <span class='highlight'>Together With</span>",
  related: [
    { icon: Database, title: "Sanity", text: "Structured content for custom websites and apps.", href: "/sanity-development", cta: "Explore Sanity" },
    { icon: Newspaper, title: "Headless WordPress", text: "The WordPress editor you know with a modern front end.", href: "/headless-wordpress-development", cta: "Explore Headless WordPress" },
    { icon: Code2, title: "Product Engineering", text: "Custom applications, portals and platforms.", href: "/product-engineering", cta: "Explore the Service" },
  ],
  faqs: [
    { question: "What is Strapi used for?", answer: "Strapi is an open-source headless CMS built on Node.js. It gives you an admin panel for content and an API that your website or app can read from." },
    { question: "Can we host Strapi ourselves?", answer: "Yes. It can run on your own cloud account or server. Strapi also offers a hosted service if you prefer not to manage it." },
    { question: "Can Strapi serve a website and a mobile app?", answer: "Yes. Both can use the same API, so your team manages content once." },
    { question: "Is Strapi secure?", answer: "Security depends on the setup. We configure roles, tokens, updates, backups and server access, and explain what needs regular care." },
    { question: "Can you upgrade our old Strapi project?", answer: "Yes. We check your version, plugins and custom code first, then test the upgrade on a copy before touching the live system." },
    { question: "Is Strapi free?", answer: "The community edition is free and open source. Some advanced features and the hosted service are paid. We tell you if your project needs them." },
  ],
  closingTitle: "Need a CMS That <span class='highlight'>Fits Your System?</span>",
  closingText: "Tell us what content you manage and which websites or apps need it. We will suggest the right setup.",
};

export const metadata: Metadata = pageMeta("/strapi-development", "Strapi Development | Devwings", PAGE.description);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
