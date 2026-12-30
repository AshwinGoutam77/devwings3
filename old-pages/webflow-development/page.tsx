import type { Metadata } from "next";
import { Frame, LifeBuoy, MonitorSmartphone, Newspaper, PanelsTopLeft, PenTool, Plug, RefreshCw, SquarePen } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "../components/ServiceDetailPage";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Webflow Development",
  kind: "digital",
  title: "Webflow Websites Your Team Can",
  highlight: "Run Without Code.",
  description:
    "We design, build and improve Webflow websites with a clean structure, a flexible CMS and simple editing, so your marketing team can publish without waiting for a developer.",
  cta: "Discuss Your Webflow Project",
  servicesTitle: "Webflow Services for <span class='highlight'>Growing Teams.</span>",
  servicesText: "We build Webflow sites that stay easy to manage after launch, with clear naming, reusable parts and content your team understands.",
  services: [
    { icon: PanelsTopLeft, title: "Webflow Website Development", text: "Custom company websites built on a clean and reusable structure.", points: ["Custom layouts", "Reusable components", "Responsive design"] },
    { icon: PenTool, title: "Figma to Webflow", text: "Your approved designs built carefully in Webflow.", points: ["Accurate layouts", "Shared classes", "Style guide page"] },
    { icon: SquarePen, title: "Webflow CMS", text: "Collections for blogs, resources, case studies and landing pages.", points: ["CMS collections", "Dynamic templates", "Editor roles"] },
    { icon: RefreshCw, title: "Migration to Webflow", text: "Move from WordPress or another platform with a clear plan.", points: ["Content transfer", "Redirect plan", "SEO checks"] },
    { icon: Plug, title: "Integrations", text: "Connect forms, CRM, analytics and automation tools.", points: ["CRM connections", "Form routing", "Analytics setup"] },
    { icon: LifeBuoy, title: "Improvement & Support", text: "Fix, tidy and extend a Webflow site that already exists.", points: ["Structure clean-up", "Speed improvements", "New pages"] },
  ],
  fitTitle: "Is Webflow the <span class='highlight'>Right Choice?</span>",
  fitText: "Webflow is strong for marketing websites. It is not the answer to every project.",
  goodFit: [
    "Marketing publishes new pages often",
    "You want design freedom without a developer for every change",
    "You need a blog, resources or case study section",
    "You want hosting and editing in one place",
  ],
  otherFit: [
    "You are building a web application or customer portal",
    "You need complex product catalogues or checkout rules",
    "Content must feed an app and several websites",
    "You must host the website on your own servers",
  ],
  stepsTitle: "A Clear Path to <span class='highlight'>Your New Site.</span>",
  stepsText: "From the first call to launch and support, you always know what happens next and what we need from you.",
  steps: [
    { title: "Understand", description: "We learn about your goals, visitors, content and the tools you already use." },
    { title: "Plan & Design", description: "We agree the pages, content structure and design before building." },
    { title: "Build & Connect", description: "We build the site, add your content and connect forms, analytics and other tools." },
    { title: "Launch & Support", description: "We test on real screen sizes, plan redirects, launch and train your team." },
  ],
  relatedTitle: "Works Well <span class='highlight'>Together With</span>",
  related: [
    { icon: Frame, title: "Framer", text: "Fast marketing websites with smooth motion.", href: "/framer-development", cta: "Explore Framer" },
    { icon: Newspaper, title: "Headless WordPress", text: "The WordPress editor you know with a modern front end.", href: "/headless-wordpress-development", cta: "Explore Headless WordPress" },
    { icon: MonitorSmartphone, title: "Websites & Digital Experience", text: "Design, development and support for business websites.", href: "/digital-experience", cta: "Explore the Service" },
  ],
  faqs: [
    { question: "Will our team be able to update the website?", answer: "Yes. We set up the CMS and editing roles, and show your team how to add pages, posts and images." },
    { question: "Can you move our WordPress site to Webflow?", answer: "Yes. We list your current pages and content, move what is valuable, and plan redirects so visitors and search engines find the new addresses." },
    { question: "Can you work on a Webflow site someone else built?", answer: "Yes. We first review its structure, classes and CMS, then tell you what can be improved and what would be better rebuilt." },
    { question: "Do we need to pay for Webflow separately?", answer: "Yes. Webflow charges for hosting and site plans. The account and plan belong to you, and we help you choose the right one." },
    { question: "Can Webflow connect with our CRM?", answer: "In most cases, yes. We can connect forms to a CRM directly, through an automation tool or with a small custom integration." },
    { question: "How much does a Webflow website cost?", answer: "It depends on the number of pages, design, CMS content, migration and integrations. We review your needs and then give you an estimate." },
  ],
  closingTitle: "Let's Build a Website <span class='highlight'>Your Team Will Use.</span>",
  closingText: "Share your goals, your current website and what slows your team down. We will suggest the right next step.",
};

export const metadata: Metadata = pageMeta("/webflow-development", "Webflow Development | Devwings", PAGE.description);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
