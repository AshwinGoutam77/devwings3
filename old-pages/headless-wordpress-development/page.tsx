import type { Metadata } from "next";
import { Code2, Database, Eye, Map, MonitorSmartphone, Plug, SearchCheck, Server, ShoppingCart } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "../components/ServiceDetailPage";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Headless WordPress Development",
  kind: "digital",
  title: "Keep WordPress for Editing. Get a",
  highlight: "Modern Front End.",
  description:
    "We connect the WordPress editor your team already knows to a fast, custom front end, so you gain design freedom and speed without teaching everyone a new system.",
  cta: "Discuss Your WordPress Project",
  servicesTitle: "Headless WordPress Services, <span class='highlight'>Start to Finish.</span>",
  servicesText: "We plan the split between WordPress and the front end carefully, so editing stays simple and the website becomes faster to use.",
  services: [
    { icon: Map, title: "Assessment & Planning", text: "We check your current site and tell you if going headless is worth it.", points: ["Plugin review", "Content review", "Clear recommendation"] },
    { icon: Code2, title: "Custom Front Ends", text: "Fast websites built with Next.js that read content from WordPress.", points: ["Next.js development", "Responsive design", "Accessible pages"] },
    { icon: Plug, title: "WordPress API Setup", text: "A clean connection between WordPress and the website.", points: ["WPGraphQL or REST", "Custom fields", "Caching"] },
    { icon: Eye, title: "Preview & Publishing", text: "Editors can preview drafts and publish as they do today.", points: ["Draft preview", "Automatic page updates", "Menus and settings"] },
    { icon: SearchCheck, title: "SEO Safe Migration", text: "Keep valuable pages, titles and addresses during the change.", points: ["Redirect plan", "Metadata transfer", "Sitemap and schema"] },
    { icon: ShoppingCart, title: "WooCommerce Connections", text: "Use WooCommerce data in a custom shopping experience.", points: ["Product data", "Cart and checkout planning", "Order connections"] },
  ],
  fitTitle: "Is Headless WordPress the <span class='highlight'>Right Choice?</span>",
  fitText: "Going headless brings speed and freedom, but also more parts to maintain. A normal WordPress site is sometimes the better answer.",
  goodFit: [
    "Your team likes WordPress and has a lot of content there",
    "You need a custom design or app-like experience",
    "Speed problems come from themes and plugins",
    "Other apps also need the content",
  ],
  otherFit: [
    "Your site depends on many visual plugins",
    "Editors build pages with a page builder every day",
    "The website is small and works well",
    "There is no budget for ongoing technical care",
  ],
  stepsTitle: "A Careful Move to <span class='highlight'>Headless WordPress.</span>",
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
    { icon: Server, title: "Strapi", text: "An open-source CMS you can host yourself.", href: "/strapi-development", cta: "Explore Strapi" },
    { icon: MonitorSmartphone, title: "Websites & Digital Experience", text: "Design, development and support for business websites.", href: "/digital-experience", cta: "Explore the Service" },
  ],
  faqs: [
    { question: "What does headless WordPress mean?", answer: "WordPress stays as the place where you write and manage content. A separate, custom-built website shows that content to visitors." },
    { question: "Will our editors need to learn a new system?", answer: "No. They keep using the WordPress admin. We set up previews and simple publishing so daily work stays familiar." },
    { question: "Will all our plugins still work?", answer: "Plugins that work inside the admin usually do. Plugins that change how pages look often need to be replaced in the new front end. We check this before the project starts." },
    { question: "Will we lose our Google rankings?", answer: "We plan redirects, keep titles and structured data, and test before launch. This lowers the risk, but no one can promise rankings during a migration." },
    { question: "Is headless WordPress more expensive?", answer: "The first build normally costs more than a theme-based site, because the front end is custom. We compare both options for your case before you decide." },
    { question: "Can you also improve a normal WordPress site?", answer: "Yes. If going headless is not worth it for you, we can redesign, speed up or repair your current WordPress website." },
  ],
  closingTitle: "Not Sure If Headless Is <span class='highlight'>Right for You?</span>",
  closingText: "Send us your website address and what you want to improve. We will give you an honest recommendation.",
};

export const metadata: Metadata = pageMeta("/headless-wordpress-development", "Headless WordPress Development | Devwings", PAGE.description);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
