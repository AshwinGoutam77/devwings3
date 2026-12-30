import type { Metadata } from "next";
import { Activity, Archive, BadgeCheck, FileSearch, PencilLine, RefreshCw, ShieldCheck, Wrench } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { CARD, CheckList, IconBox, Section } from "@/app/components/sections";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Maintenance & Support",
  kind: "digital",
  title: "Someone Should Be Looking",
  highlight: "After Your Website.",
  description:
    "Plugins age, certificates expire and a contact form can stop sending without telling anyone. We take care of websites and web apps after launch, including ones we did not build.",
  cta: "Discuss Maintenance",
  servicesTitle: "The Jobs <span class='highlight'>Nobody Remembers.</span>",
  servicesText: "They take little time when done regularly, and a very bad week when they are not.",
  services: [
    { icon: RefreshCw, title: "Updates", text: "System, plugin and library updates, tried on a copy of the site before the live one.", points: ["Tested first", "Easy to undo", "Change notes"] },
    { icon: Archive, title: "Backups You Can Restore", text: "A backup is only a hope until somebody has restored it. So we test it.", points: ["Separate storage", "Restore test", "Agreed schedule"] },
    { icon: ShieldCheck, title: "Security Care", text: "Old accounts, weak passwords and known holes in outdated software.", points: ["Access review", "Security patches", "Malware checks"] },
    { icon: Activity, title: "Uptime & Form Checks", text: "Alerts when the site is down, plus test messages through the forms that bring you business.", points: ["Uptime alerts", "Form tests", "Domain and SSL dates"] },
    { icon: PencilLine, title: "Small Changes", text: "A new team member, a price change, a page for the event next month.", points: ["Text and images", "New sections", "Simple pages"] },
    { icon: Wrench, title: "Repairs", text: "Broken layouts, errors after an update, slow pages and strange things on one customer's phone.", points: ["Bug fixes", "Speed repair", "Cause explained"] },
  ],
  strip: { title: "Did another company build your site?", text: "That is fine. We look at it first and tell you about any problems we would be inheriting." },
  extra: (
    <Section
      tone="soft"
      title="Read This Before Signing <span class='highlight'>Any Care Plan.</span>"
      text="Ours or anybody else's. Most arguments about maintenance start with something that was never written down."
    >
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
        <div className={`p-6 sm:p-7 ${CARD}`}>
          <div className="mb-5 flex items-center gap-4"><IconBox icon={BadgeCheck} /><h3 className="card-title mb-0!">Usually part of maintenance</h3></div>
          <CheckList items={["Software updates and testing", "Backups and restore checks", "Security patches", "Fixing what breaks", "Small text and image edits"]} />
        </div>
        <div className={`p-6 sm:p-7 ${CARD}`}>
          <div className="mb-5 flex items-center gap-4"><IconBox icon={FileSearch} /><h3 className="card-title mb-0!">Ask about these in writing</h3></div>
          <CheckList items={["How fast someone replies, and on which days", "What happens to unused hours", "Who pays for plugin licences and hosting", "Where backups are kept, and for how long", "New features, which are normally quoted apart"]} />
        </div>
      </div>
    </Section>
  ),
  fitTitle: "Do You Need <span class='highlight'>a Monthly Plan?</span>",
  fitText: "Some websites do. A simple static page that never changes may be fine with a check twice a year.",
  fitLabels: ["Regular care is worth it when", "Pay as you go when"],
  goodFit: [
    "The site takes payments, bookings or personal details",
    "It runs on WordPress or WooCommerce with several plugins",
    "An hour offline costs you orders",
    "Nobody on your team knows who would fix it",
  ],
  otherFit: [
    "The site is small, static and rarely edited",
    "A platform such as Shopify or Framer already handles updates",
    "You have a developer who only needs help now and then",
    "The site will be replaced soon",
  ],
  stepsTitle: "The First <span class='highlight'>Few Weeks.</span>",
  stepsText: "We check what we are taking over before we agree to look after it.",
  steps: [
    { title: "Review the Site", description: "Versions, plugins, accounts, backups and any known problems." },
    { title: "Structure the Care", description: "We agree on the tasks, the hours, the contact person and what counts as urgent." },
    { title: "Repair & Secure", description: "Old problems are fixed first, so that they do not come back every month." },
    { title: "Support", description: "Regular work, a short note on what was done and advice when something bigger is coming." },
  ],
  relatedTitle: "When Care <span class='highlight'>Is Not Enough</span>",
  related: [
    { icon: RefreshCw, title: "Website Redesign", text: "The site costs more to patch than to replace.", href: "/services/website-redesign", cta: "See Website Redesign" },
    { icon: Wrench, title: "Project Recovery", text: "You are locked out, or nobody knows how it works.", href: "/services/project-recovery", cta: "See Project Recovery" },
    { icon: BadgeCheck, title: "Pricing Guide", text: "How hourly and monthly work are charged.", href: "/pricing", cta: "See Pricing" },
  ],
  faqTitle: "Maintenance <span class='highlight'>Questions</span>",
  faqText: "Short answers to what people ask before handing over the keys.",
  faqs: [
    { question: "Can you maintain a website you did not build?", answer: "Yes. We review it first. If it has serious problems we show you the list before any monthly work begins." },
    { question: "How much does website maintenance cost?", answer: "It is based on time, from $60 per hour. A small company site needs very little each month. A store with many plugins needs more. After the review we suggest a number of hours." },
    { question: "How quickly do you respond?", answer: "We reply to messages within 24 hours. If your site needs faster cover for urgent problems, we discuss it and write the terms into your agreement." },
    { question: "Is hosting included?", answer: "Hosting is normally paid by you, straight to the provider and in your own name. We can help you choose it and manage it." },
    { question: "Will you add new features too?", answer: "Yes, with a separate estimate for anything bigger than a small change. That way the care hours stay free for care." },
    { question: "Can we stop whenever we want?", answer: "The notice period is written in your agreement. When you leave, you get the access list and notes, so the next person can begin without guessing." },
  ],
  closingTitle: "When Did You Last <span class='highlight'>Test Your Contact Form?</span>",
  closingText: "Try it now. If the message does not arrive, or you are not sure who would fix it, write to us.",
};

export const metadata: Metadata = pageMeta(
  "/services/maintenance-support",
  "Website Maintenance & Support Services | Devwings",
  "Website maintenance with tested updates, backups that restore, security care and small changes. Also for sites built by someone else. From $60 per hour.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
