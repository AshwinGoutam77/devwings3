import type { Metadata } from "next";
import { ArrowLeftRight, ClipboardCheck, Eye, FileSearch, FileText, Gauge, LifeBuoy, MonitorSmartphone, PenTool, Rocket, Route, Search, ShoppingCart } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { Section, Timeline } from "@/app/components/sections";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Website Redesign & Migration",
  kind: "digital",
  title: "Redesign the Website.",
  highlight: "Keep What It Earned.",
  description:
    "Your old site may look tired, but some of its pages bring you customers every week. We find those first, then redesign or move the site around them.",
  cta: "Discuss a Redesign",
  servicesTitle: "Redesign Is <span class='highlight'>Half Design.</span>",
  servicesText: "The other half is knowing what to keep, what to move and what to finally delete.",
  services: [
    { icon: FileSearch, title: "Page Audit", text: "We list every page with its visits, enquiries and links, then mark it keep, improve, join or remove.", points: ["Traffic review", "Backlink check", "Keep or remove list"] },
    { icon: PenTool, title: "New Design", text: "A fresh look made for your current services, not for the ones you offered five years ago.", points: ["New layouts", "Brand update", "Mobile first"] },
    { icon: FileText, title: "Content Rewrite", text: "Old copy often explains the company. We rewrite it to explain the customer's problem.", points: ["Clearer services", "Joined-up pages", "New calls to action"] },
    { icon: ArrowLeftRight, title: "Platform Migration", text: "From an old CMS, a page builder or a custom system to something your team can manage.", points: ["Content transfer", "Media clean-up", "User accounts"] },
    { icon: Route, title: "Redirect Map", text: "Every old address gets a new home, page by page. Sending everything to the homepage is a common and costly shortcut.", points: ["Old to new list", "Redirect testing", "No long chains"] },
    { icon: Gauge, title: "Speed Repair", text: "Years of plugins, tracking codes and huge images make a site heavy. We clear them out.", points: ["Script clean-up", "Image sizes", "Hosting review"] },
  ],
  strip: { title: "Lost traffic after a recent redesign?", text: "Send us the old and new addresses. Missing redirects are often the first thing to check." },
  extra: (
    <Section
      tone="soft"
      title="How We Protect <span class='highlight'>Your Google Traffic.</span>"
      text="Changing page addresses is the risky part. Google advises keeping redirects for at least a year after a move, so we plan them before design is finished."
    >
      <Timeline
        items={[
          { icon: ClipboardCheck, label: "Before", title: "Record", text: "Save today's rankings, visits and enquiries. Without them nobody can tell what changed." },
          { icon: Route, label: "Build", title: "Map", text: "Match each old address to the closest new page, and keep the good addresses as they are." },
          { icon: Rocket, label: "Launch day", title: "Test", text: "Check redirects, forms, page titles and that the test site's block on search engines is gone." },
          { icon: Eye, label: "After", title: "Watch", text: "Follow errors and search visits in Search Console and repair what we missed." },
        ]}
      />
      <p className="mx-auto mt-10 max-w-3xl text-center text-sm text-muted">
        Source: <a className="text-primary underline underline-offset-4" href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer">Google Search Central, site moves with URL changes</a>. Rankings can still move for a while after any large change.
      </p>
    </Section>
  ),
  work: {
    heading: "Redesigns We <span class='highlight'>Have Worked On.</span>",
    text: "The live sites are public, so you can see where each one ended up.",
    items: [
      { name: "Big Bang", category: "Professional Services", heading: "New Structure Before a New Look", text: "We regrouped the content around what visitors came to find, improved the metadata and rebuilt the site on WordPress.", tags: ["Website Redesign", "Technical SEO"] },
      { name: "Metrotest", category: "Testing & Compliance", heading: "Helping People Reach Test and Tag Services", text: "A redesigned WordPress site with clearer content and simpler navigation.", tags: ["Website Redesign", "SEO"] },
      { name: "KPI Digital", category: "Data Analytics", heading: "A Technical Offer in Plain View", text: "The site presents AI and analytics services so that visitors can find the solution they came for.", tags: ["WordPress", "Digital Experience"] },
    ],
  },
  fitTitle: "Redesign, or <span class='highlight'>Just Repair?</span>",
  fitText: "A full redesign is a big step. Often a few good repairs buy you another year or two.",
  fitLabels: ["Redesign when", "Repair when"],
  goodFit: [
    "Your business has changed and the site still sells the old one",
    "Simple edits need a developer, every time",
    "The platform no longer gets security updates",
    "Phone visitors leave much faster than desktop visitors",
  ],
  otherFit: [
    "Only the homepage feels old",
    "The site is slow but the content works",
    "Enquiries are good and you are simply bored with the design",
    "You are about to change your brand name. Do that first",
  ],
  stepsTitle: "The Order <span class='highlight'>We Work In.</span>",
  stepsText: "Audit before design. It feels slower and it saves the pages that pay for the project.",
  steps: [
    { title: "Assess the Old Site", description: "What works, what is visited, what breaks and what nobody has opened since 2021." },
    { title: "Plan the Structure", description: "New menu, page list and redirect map, agreed before any design." },
    { title: "Build & Move", description: "Design, development and content transfer on a private test site." },
    { title: "Launch & Watch", description: "A launch checklist, then close attention in the first weeks." },
  ],
  relatedTitle: "Other Ways <span class='highlight'>to Get There</span>",
  related: [
    { icon: MonitorSmartphone, title: "New Website", text: "Start fresh, with no old site worth saving.", href: "/services/websites", cta: "See Websites" },
    { icon: ShoppingCart, title: "Store Migration", text: "Move an online shop with its orders and customers.", href: "/services/ecommerce", cta: "See Ecommerce" },
    { icon: LifeBuoy, title: "Maintenance & Support", text: "Repair and care for the site you have now.", href: "/services/maintenance-support", cta: "See Maintenance" },
  ],
  faqTitle: "Worries We Hear <span class='highlight'>Before a Redesign</span>",
  faqText: "Mostly about traffic, time and surprises.",
  faqs: [
    { question: "Will we lose our Google rankings?", answer: "Some movement is normal after a large change. The avoidable losses come from deleted pages, missing redirects and changed content, and those are the things we plan for. We cannot promise that every position stays the same." },
    { question: "Can the current site stay online while you work?", answer: "Yes. We build on a private address that search engines are told to ignore. Visitors keep using the old site until launch." },
    { question: "Can we keep our content and change only the design?", answer: "Yes, if the content still does its job. The audit shows which pages do." },
    { question: "How long does a redesign take?", answer: "It depends on the number of pages, how much copy is new and how fast decisions are made. We give you a schedule after the audit, with your own tasks marked on it." },
    { question: "How much does it cost?", answer: "From $60 per hour. The audit tells us how many pages must be designed, rewritten or moved, so the estimate rests on a real list." },
    { question: "Can you move us from Wix, Squarespace or an old CMS?", answer: "Usually, yes. Some builders export very little, so parts may have to be moved by hand. We check this first and include it in the estimate." },
  ],
  closingTitle: "Send Us <span class='highlight'>the Old Site.</span>",
  closingText: "Include the address and what bothers you most about it. We will reply within 24 hours and tell you whether it sounds like a redesign or a repair.",
};

export const metadata: Metadata = pageMeta(
  "/services/website-redesign",
  "Website Redesign & Migration Services | Devwings",
  "Website redesign that starts with the pages already bringing you customers. Audit, new design, content, platform migration and a tested redirect map.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
