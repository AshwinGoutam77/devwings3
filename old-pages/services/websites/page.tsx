import type { Metadata } from "next";
import { ClipboardList, FileText, Gauge, LayoutPanelTop, LifeBuoy, MousePointerClick, PenTool, RefreshCw, Search, ShoppingCart, SquarePen } from "lucide-react";
import ServiceDetailPage, { type ServiceDetail } from "@/app/components/ServiceDetailPage";
import { CARD, CheckList, IconBox, Section } from "@/app/components/sections";
import { pageMeta } from "@/utils/pageMeta";

const PAGE: ServiceDetail = {
  name: "Website Design & Development",
  kind: "digital",
  title: "A Business Website That",
  highlight: "Answers the Buyer.",
  description:
    "Your visitor wants to know three things: do you do what they need, can they trust you, and what happens next. We plan, write, design and build the website around those answers.",
  cta: "Discuss a Website",
  servicesTitle: "What Goes Into <span class='highlight'>a Site We Build.</span>",
  servicesText: "Take the whole package or only the parts your team cannot cover.",
  services: [
    { icon: LayoutPanelTop, title: "Page Planning", text: "Which pages you need, what each one must say and which ones you can happily leave out.", points: ["Site structure", "Page goals", "Menu labels"] },
    { icon: FileText, title: "Content & Copy", text: "We interview you, then write in the words your customers use on the phone.", points: ["Page copy", "Editing your drafts", "Image list"] },
    { icon: PenTool, title: "Design", text: "Layouts made for your real content, checked on a small phone before a wide screen.", points: ["Visual direction", "Mobile layouts", "Reusable sections"] },
    { icon: SquarePen, title: "Editing Without a Developer", text: "A content system your team can use to change text, add a page or publish news.", points: ["WordPress, Webflow or Framer", "Simple editor", "Short training"] },
    { icon: Gauge, title: "Speed & Accessibility", text: "Light pages that load on a weak connection and work with a keyboard or screen reader.", points: ["Image sizes", "Clean code", "Contrast checks"] },
    { icon: Search, title: "Search Basics", text: "Titles, headings, redirects and a sitemap, so that Google can read the site from day one.", points: ["Page titles", "Sitemap", "Search Console"] },
  ],
  strip: { title: "Already have designs in Figma?", text: "Good. We can build from them, and we will point out anything that breaks on a phone." },
  extra: (
    <Section
      tone="soft"
      title="Websites Get Stuck on Content. <span class='highlight'>Plan for It.</span>"
      text="Design is rarely what delays a launch. Missing photos and an unwritten About page are. So we split the work clearly from the start."
    >
      <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
        <div className={`p-6 sm:p-7 ${CARD}`}>
          <div className="mb-5 flex items-center gap-4"><IconBox icon={ClipboardList} /><h3 className="card-title mb-0!">What we need from you</h3></div>
          <CheckList items={["One person who can make decisions", "The questions customers ask before they buy", "Logo files and any brand rules", "Photos of your people, place or product", "Access to the domain and the current site"]} />
        </div>
        <div className={`p-6 sm:p-7 ${CARD}`}>
          <div className="mb-5 flex items-center gap-4"><IconBox icon={MousePointerClick} /><h3 className="card-title mb-0!">What is checked before launch</h3></div>
          <CheckList items={["Every form sends, and somebody receives it", "Pages work on phone, tablet and desktop", "Old addresses lead to the right new page", "Each page has its own title and description", "Analytics counts enquiries as well as visits"]} />
        </div>
      </div>
    </Section>
  ),
  work: {
    heading: "Business Websites <span class='highlight'>You Can Visit.</span>",
    text: "Open them, click around and judge for yourself.",
    items: [
      { name: "Big Bang", category: "Professional Services", heading: "A Clearer Way Into a Wide Range of Services", text: "We reorganised the menu and content around what visitors come to find, then rebuilt the site on WordPress.", tags: ["WordPress", "UX/UI Design", "Technical SEO"] },
      { name: "KPI Digital", category: "Data Analytics", heading: "Explaining AI and Analytics to Business Buyers", text: "A WordPress site that presents a technical offer in a way that non-technical visitors can follow.", tags: ["WordPress", "Digital Experience"] },
      { name: "Metrotest", category: "Testing & Compliance", heading: "Test and Tag Services, Easier to Find", text: "Clearer service pages and navigation for a compliance business in New Zealand.", tags: ["Web Design", "WordPress", "SEO"] },
    ],
  },
  fitTitle: "Is This the <span class='highlight'>Right Project?</span>",
  fitText: "A new website is not the answer to every slow month.",
  fitLabels: ["We can help when", "Start somewhere else when"],
  goodFit: [
    "You explain your business better on a call than your website does",
    "Your team waits days for a developer to change a sentence",
    "The site looks fine on a laptop and falls apart on a phone",
    "You are launching a new company, service or location",
  ],
  otherFit: [
    "You need one page this week. A ready template will do",
    "The site is good but nobody visits it. That is a marketing job",
    "You have not decided what you sell yet",
    "You want users to log in and manage data. That is software",
  ],
  stepsTitle: "Words First, <span class='highlight'>Then Design.</span>",
  stepsText: "Designing around fake text is how pages end up looking good and saying nothing.",
  steps: [
    { title: "Understand", description: "We talk about your buyers, your competitors and the calls you wish you had more of." },
    { title: "Plan the Pages", description: "You approve the page list and the main message of each page." },
    { title: "Design & Build", description: "Real copy goes into real layouts. You comment on a working test site." },
    { title: "Launch & Support", description: "We go through the checks, launch, and show your team how to edit." },
  ],
  relatedTitle: "Maybe You Need <span class='highlight'>One of These</span>",
  related: [
    { icon: RefreshCw, title: "Website Redesign", text: "You have a site with traffic you cannot afford to lose.", href: "/services/website-redesign", cta: "See Website Redesign" },
    { icon: ShoppingCart, title: "Ecommerce Development", text: "You want to sell and take payment online.", href: "/services/ecommerce", cta: "See Ecommerce" },
    { icon: LifeBuoy, title: "Maintenance & Support", text: "You need someone to look after the site you have.", href: "/services/maintenance-support", cta: "See Maintenance" },
  ],
  faqTitle: "Before You <span class='highlight'>Ask for a Quote</span>",
  faqText: "Straight answers about price, platform and who does what.",
  faqs: [
    { question: "How much does a business website cost?", answer: "We charge from $60 per hour. Five simple pages with ready content cost far less than thirty pages with new copy, custom design and a booking system. Tell us the pages you have in mind and we will estimate it." },
    { question: "Which platform do you recommend?", answer: "It depends on who will edit the site. WordPress suits content-heavy sites, Webflow and Framer suit marketing teams who like visual editing, and a custom build suits sites with unusual features. We explain the choice before you commit." },
    { question: "Will you write the content?", answer: "We can. We ask you questions, write a draft and you correct the facts. If you prefer to write it yourself, we give you an outline for every page." },
    { question: "Will the website rank on Google?", answer: "We build it so Google can read it properly. The position depends on your content, your competition and time. Anyone who promises first place is guessing." },
    { question: "Do we own the website?", answer: "Yes, after final payment. Keep the domain and hosting accounts in your own name from the first day as well. It saves trouble later." },
    { question: "Can we update the website ourselves?", answer: "Yes. We set up editing for the parts you will really change, and show the people who will do it." },
  ],
  closingTitle: "What Do Customers Keep Asking <span class='highlight'>on the Phone?</span>",
  closingText: "Send us those questions with a link to your current site. It is the best brief you can write, and we reply within 24 hours.",
};

export const metadata: Metadata = pageMeta(
  "/services/websites",
  "Business Website Design & Development | Devwings",
  "Business websites planned around what buyers ask, with copy, design, build and an editor your team can use. See what we need from you and what we check before launch.",
);

export default function Page() {
  return <ServiceDetailPage page={PAGE} />;
}
