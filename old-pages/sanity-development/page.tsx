import type { Metadata } from "next";
import { Code2, Eye, LayoutDashboard, MonitorSmartphone, Network, Newspaper, Plug, RefreshCw, Server } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "../components/ServiceDetailPage";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Sanity Development",
  kind: "digital",
  title: "Structured Content That Works",
  highlight: "Everywhere You Publish.",
  description:
    "We build with Sanity to give your editors a clear place to manage content once and publish it to websites, apps and other channels through fast, modern front ends.",
  cta: "Discuss Your Sanity Project",
  servicesTitle: "Sanity Services for <span class='highlight'>Content-Led Businesses.</span>",
  servicesText: "We plan the content first and the code second, so editors get a studio that matches the way they work.",
  services: [
    { icon: Network, title: "Content Modelling", text: "We turn your pages, products and articles into a clear content structure.", points: ["Content types", "Relations between content", "Validation rules"] },
    { icon: LayoutDashboard, title: "Custom Sanity Studio", text: "An editing area shaped around your team, not around the developer.", points: ["Custom fields", "Editor views", "Roles and workflow"] },
    { icon: Code2, title: "Next.js Front Ends", text: "Fast websites that read content from Sanity.", points: ["Next.js development", "Image handling", "Responsive design"] },
    { icon: Eye, title: "Live Preview", text: "Editors see how a page will look before they publish it.", points: ["Draft preview", "Visual editing", "Scheduled content"] },
    { icon: RefreshCw, title: "Migration to Sanity", text: "Move content from WordPress or another CMS in a controlled way.", points: ["Content mapping", "Import scripts", "Redirect plan"] },
    { icon: Plug, title: "APIs & Integrations", text: "Use the same content in apps, stores and other systems.", points: ["GROQ and APIs", "Webhooks", "Ecommerce connections"] },
  ],
  fitTitle: "Is Sanity the <span class='highlight'>Right Choice?</span>",
  fitText: "Sanity is powerful when content is important to your business. For a small site it can be more than you need.",
  goodFit: [
    "The same content appears in several places",
    "Your content has many types and relations",
    "Editors need a studio made for their work",
    "You want a custom, fast front end",
  ],
  otherFit: [
    "You need a simple site with only a few pages",
    "Your team wants to design pages by drag and drop",
    "You must host the content database yourself",
    "There is no developer support after launch",
  ],
  stepsTitle: "Content First. <span class='highlight'>Then the Build.</span>",
  stepsText: "From the first call to launch and support, you always know what happens next and what we need from you.",
  steps: [
    { title: "Understand", description: "We learn about your goals, visitors, content and the tools you already use." },
    { title: "Plan & Design", description: "We agree the pages, content structure and design before building." },
    { title: "Build & Connect", description: "We build the site, add your content and connect forms, analytics and other tools." },
    { title: "Launch & Support", description: "We test on real screen sizes, plan redirects, launch and train your team." },
  ],
  relatedTitle: "Works Well <span class='highlight'>Together With</span>",
  related: [
    { icon: Server, title: "Strapi", text: "An open-source CMS you can host yourself.", href: "/strapi-development", cta: "Explore Strapi" },
    { icon: Newspaper, title: "Headless WordPress", text: "The WordPress editor you know with a modern front end.", href: "/headless-wordpress-development", cta: "Explore Headless WordPress" },
    { icon: MonitorSmartphone, title: "Websites & Digital Experience", text: "Design, development and support for business websites.", href: "/digital-experience", cta: "Explore the Service" },
  ],
  faqs: [
    { question: "What is Sanity?", answer: "Sanity is a headless CMS. It stores your content in a structured way and sends it to any website or app, while your editors work in one place." },
    { question: "Is Sanity easy for editors?", answer: "It can be very easy when the studio is planned well. We name fields clearly, hide what editors do not need and train your team." },
    { question: "Which front end do you use with Sanity?", answer: "We usually use Next.js with React, because it gives fast pages and good control over SEO. We can also connect Sanity to an existing front end." },
    { question: "Can you move our content into Sanity?", answer: "Yes. We map your current content to the new structure, test the import with a small part first, then move the rest." },
    { question: "Does Sanity cost extra?", answer: "Sanity has a free plan and paid plans, based on users and usage. The account belongs to you, and we help you choose a plan." },
    { question: "Can you improve our existing Sanity studio?", answer: "Yes. We can review the content structure, queries and editor experience and suggest improvements in order of value." },
  ],
  closingTitle: "Give Your Content a <span class='highlight'>Better Home.</span>",
  closingText: "Tell us what you publish, where it appears and who edits it. We will help you plan the right structure.",
};

export const metadata: Metadata = pageMeta("/sanity-development", "Sanity Development | Devwings", PAGE.description);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
