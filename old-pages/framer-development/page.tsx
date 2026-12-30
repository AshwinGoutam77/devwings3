import type { Metadata } from "next";
import { AppWindow, Database, MonitorSmartphone, MousePointerClick, PanelsTopLeft, PenTool, SearchCheck, Sparkles, SquarePen } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "../components/ServiceDetailPage";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Framer Development",
  kind: "digital",
  title: "Framer Websites That Launch Fast and",
  highlight: "Feel Alive.",
  description:
    "We design and build marketing websites and landing pages in Framer, with smooth motion, clean responsive layouts and content your team can update without a developer.",
  cta: "Discuss Your Framer Project",
  servicesTitle: "Framer Services for <span class='highlight'>Modern Marketing Sites.</span>",
  servicesText: "From one campaign page to a complete company website, we use Framer where speed and visual quality matter most.",
  services: [
    { icon: PanelsTopLeft, title: "Marketing Websites", text: "Company and product websites with a clear story and a polished look.", points: ["Multi-page websites", "Responsive layouts", "Reusable sections"] },
    { icon: MousePointerClick, title: "Landing Pages", text: "Focused pages for campaigns, launches and sign-ups.", points: ["Campaign pages", "Lead forms", "Page variations"] },
    { icon: PenTool, title: "Figma to Framer", text: "We turn your approved Figma designs into a working Framer website.", points: ["Accurate layouts", "Shared styles", "Component setup"] },
    { icon: Sparkles, title: "Motion & Interaction", text: "Scroll, hover and page effects that support the message and never slow the visitor down.", points: ["Scroll effects", "Page transitions", "Reduced-motion support"] },
    { icon: SquarePen, title: "Framer CMS Setup", text: "Collections for blogs, case studies and team pages that your team can edit.", points: ["Content collections", "Dynamic pages", "Editor training"] },
    { icon: SearchCheck, title: "SEO & Launch Setup", text: "The technical basics a new site needs from the first day.", points: ["Titles and descriptions", "Redirects", "Analytics setup"] },
  ],
  fitTitle: "Is Framer the <span class='highlight'>Right Choice?</span>",
  fitText: "Every platform has limits. We tell you early, before you spend money on the wrong one.",
  goodFit: [
    "You need a marketing site or landing page quickly",
    "Design quality and motion matter a lot",
    "Your team wants to edit text and pages alone",
    "The content structure is simple",
  ],
  otherFit: [
    "You need a large store or a customer login area",
    "The site has thousands of pages or complex content relations",
    "You need full control of the code and hosting",
    "Many systems must exchange data with the site",
  ],
  stepsTitle: "From Idea to <span class='highlight'>Live Framer Site.</span>",
  stepsText: "From the first call to launch and support, you always know what happens next and what we need from you.",
  steps: [
    { title: "Understand", description: "We learn about your goals, visitors, content and the tools you already use." },
    { title: "Plan & Design", description: "We agree the pages, content structure and design before building." },
    { title: "Build & Connect", description: "We build the site, add your content and connect forms, analytics and other tools." },
    { title: "Launch & Support", description: "We test on real screen sizes, plan redirects, launch and train your team." },
  ],
  relatedTitle: "Works Well <span class='highlight'>Together With</span>",
  related: [
    { icon: AppWindow, title: "Webflow", text: "Marketing sites your team can edit visually.", href: "/webflow-development", cta: "Explore Webflow" },
    { icon: Database, title: "Sanity", text: "Structured content for custom websites and apps.", href: "/sanity-development", cta: "Explore Sanity" },
    { icon: MonitorSmartphone, title: "Websites & Digital Experience", text: "Design, development and support for business websites.", href: "/digital-experience", cta: "Explore the Service" },
  ],
  faqs: [
    { question: "Can we edit the website ourselves?", answer: "Yes. Text, images and CMS content can be edited in Framer without code. We show your team how before we hand the site over." },
    { question: "Can you build from our Figma design?", answer: "Yes. We can build from your finished Figma file, or design the pages for you first." },
    { question: "Is a Framer website good for SEO?", answer: "Framer supports page titles, descriptions, redirects, sitemaps and clean page structure. We set these up. Rankings also depend on content and competition, so no one can promise a position." },
    { question: "Who owns the Framer account?", answer: "You do. We work inside your Framer workspace, or transfer the project to it, so you keep full control and pay Framer directly for the plan." },
    { question: "Can you move our current website to Framer?", answer: "Yes. We review your pages first, keep the valuable content and plan redirects from old addresses to new ones." },
    { question: "How much does a Framer website cost?", answer: "It depends on the number of pages, design work, motion and content. Send us your requirements and we will prepare an estimate." },
  ],
  closingTitle: "Ready for a Website That <span class='highlight'>Moves With You?</span>",
  closingText: "Tell us about the pages you need and when you want to launch. We will suggest a practical way to get there.",
};

export const metadata: Metadata = pageMeta("/framer-development", "Framer Development | Devwings", PAGE.description);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
