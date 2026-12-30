import type { Metadata } from "next";
import { ChartNoAxesColumn, ClipboardCheck, Compass, FileSearch, Gauge, Hammer, Layers, LineChart, MousePointerClick, Network, Palette, Route, Search, SearchCheck, Workflow } from "lucide-react";
import CaseStudyPage, { type CaseStudy } from "@/app/components/casestudy/CaseStudyPage";
import { pageMeta } from "@/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "/work/bigbang",
  "Big Bang Website Redesign Case Study | Devwings",
  "Discover how Devwings transformed Big Bang’s website through UX design, WordPress development, technical SEO and performance optimisation.",
);

const STUDY: CaseStudy = {
  eyebrow: "Case Study · Digital Transformation · Canada",
  title: ["Turning Big Bang’s Website Into a", "Platform for Growth."],
  intro: "Devwings helped Big Bang transform its digital presence through strategic design, WordPress development, technical SEO and performance engineering, creating a clearer customer journey and a stronger foundation for business growth.",
  site: { url: "https://bigbang360.com/", label: "bigbang360.com" },
  desktop: { src: "/case-study/bigbang.webp", alt: "Homepage of the redesigned Big Bang website" },
  metrics: [
    { value: "5×", title: "Faster Page Loading", note: "Reported comparison with previous website" },
    { value: "+20%", title: "Lead Conversion Improvement", note: "Reported change" },
  ],
  overview: {
    title: "A Digital Experience That <span class='highlight'>Reflects the Business</span>",
    text: [
      "Big Bang needed a website that reflected the quality of its work and made its capabilities easier to discover.",
      "Its existing platform created friction between service discovery and customer enquiry. Devwings was brought in to improve that experience while establishing a stronger technical foundation for the business.",
    ],
    objectives: [
      "Communicate services with greater clarity.",
      "Simplify the customer journey.",
      "Increase qualified business enquiries.",
      "Improve website performance and search discoverability.",
      "Support future digital expansion.",
    ],
    snapshot: [
      ["Client", "Big Bang"],
      ["Location", "Canada"],
      ["Industry", "Media, Events & Digital Experiences"],
      ["Engagement", "Website Redesign & Digital Transformation"],
      ["Services", "[Product Engineering](/product-engineering), [UX/UI Design](/services/ui-ux-design), [Technical SEO](/services/seo-ai-search), [Conversion Strategy](/services/conversion-optimization)"],
      ["Technology", "WordPress, Google Analytics 4, Cloudflare CDN"],
    ],
  },
  opportunity: {
    title: "When the Website No Longer <span class='highlight'>Reflects the Business</span>",
    text: "Big Bang needed more than a visual refresh. Its website needed to communicate the breadth of its capabilities, make information easier to discover and support meaningful customer enquiries. The challenge was to remove the friction between discovering the business and deciding to engage with it.",
    items: [
      { icon: Network, title: "Complex Navigation", text: "Visitors needed additional effort to understand Big Bang’s service offerings, creating friction during the discovery process." },
      { icon: Gauge, title: "Performance Limitations", text: "Slow-loading pages interrupted the browsing experience, creating a potential barrier to visitor engagement." },
      { icon: MousePointerClick, title: "Conversion Journey", text: "Inconsistent calls to action made it less clear how interested visitors could take the next step." },
      { icon: FileSearch, title: "Content Discoverability", text: "The existing content structure made it harder to find relevant information and understand the relationship between services." },
      { icon: Workflow, title: "Limited Scalability", text: "The platform needed flexibility to accommodate new content, evolving business requirements and future functionality." },
    ],
  },
  solution: {
    title: "Rebuilding Around <span class='highlight'>the Customer</span>",
    text: "Devwings approached the transformation as a connected business, design and engineering challenge. The focus was to align how the website communicates, functions and performs with the needs of Big Bang and its customers.",
    items: [
      { icon: Compass, title: "Information Architecture That Simplifies Discovery", text: "We reorganised navigation and content hierarchy around user intent, making service information easier to find and understand." },
      { icon: Palette, title: "Design That Supports Customer Decisions", text: "Clearer messaging, improved visual hierarchy and consistent calls to action created a more intuitive path from initial discovery to enquiry." },
      { icon: SearchCheck, title: "SEO Built Into the Foundation", text: "Improved metadata, structured data and crawlability helped establish a clearer technical structure for search engine understanding." },
      { icon: Gauge, title: "Performance-Driven Engineering", text: "Core Web Vitals optimisation and Cloudflare CDN integration supported faster content delivery and a smoother browsing experience." },
      { icon: ChartNoAxesColumn, title: "Analytics That Support Better Decisions", text: "Google Analytics 4 was implemented to provide visibility into visitor behaviour and establish a foundation for ongoing optimisation." },
    ],
    thinking: {
      title: "Start With the Customer Journey, Not the Interface.",
      text: "The transformation prioritised how visitors discover services, understand information and progress towards an enquiry. Information architecture, content hierarchy and interface design were aligned around that journey.",
      steps: ["Discover", "Understand", "Enquire"],
    },
  },
  change: {
    text: "A clearer, more connected digital experience designed around how customers discover, understand and engage with Big Bang.",
    before: "An existing platform with navigation, performance and content organisation limitations.",
    after: "A redesigned experience with clearer service communication, more intuitive navigation and consistent enquiry pathways.",
    items: [
      { title: "A Clearer First Impression", text: "A homepage designed to communicate Big Bang’s capabilities more effectively." },
      { title: "More Intuitive Service Discovery", text: "Structured service content that makes relevant information easier to find." },
      { title: "Designed Across Devices", text: "A responsive digital experience across desktop, tablet and mobile." },
      { title: "A Connected Customer Journey", text: "Consistent calls to action that guide visitors towards meaningful engagement." },
    ],
    image: { src: "/portfolio/showcase/big-bang.webp", alt: "Three pages of the redesigned Big Bang website side by side" },
  },
  process: {
    text: "Our Architecture-First Delivery Model guided the transformation from initial assessment to ongoing optimisation.",
    steps: [
      "Identified business requirements, customer journey friction and technical limitations.",
      "Defined the information architecture, design direction and technical foundation.",
      "Translated the strategy into a responsive, performance-focused digital experience.",
      "Established a foundation for measurement and continued improvement.",
    ],
  },
  processIcons: [ClipboardCheck, Layers, Hammer, LineChart],
  impact: {
    title: "A Stronger Foundation for <span class='highlight'>What Comes Next</span>",
    text: "Big Bang’s transformation aligned its digital experience more closely with its business objectives, bringing together clearer service communication, performance-focused engineering and a more structured customer journey.",
    items: [
      { icon: Gauge, title: "A Faster Browsing Experience", text: "Performance optimisation and improved content delivery addressed limitations in the previous website experience." },
      { icon: Route, title: "A Clearer Path to Enquiry", text: "Improved content hierarchy and consistent conversion pathways made it easier for visitors to understand services and take the next step." },
      { icon: Search, title: "Stronger Search Foundations", text: "Technical SEO improvements established a clearer structure for search engine discovery and understanding." },
      { icon: Workflow, title: "Greater Flexibility for Growth", text: "A flexible WordPress platform and integrated analytics support future content expansion and ongoing optimisation." },
    ],
    closing: "The transformation established a digital foundation designed to evolve alongside Big Bang’s business.",
  },
  related: [
    { name: "Popipro", field: "NFC Cards · Digital Identity", title: "Building a Modern Digital Identity Platform for Popipro", text: "A responsive digital experience designed around NFC business cards, smart contact sharing and CRM integrations.", image: "/portfolio/showcase/popipro.webp", href: "https://popipro.com", external: true },
    { name: "Strokearts", field: "Arts & Crafts · Digital Growth", title: "Transforming Strokearts’ Online Presence Through SEO and Web Design", text: "A digital transformation focused on organic discoverability, website experience and qualified lead generation." },
  ],
  faqs: [
    { question: "Why did Big Bang need a website redesign?", answer: "Big Bang needed a digital platform that better communicated its services, addressed performance limitations and simplified the journey from service discovery to enquiry." },
    { question: "What did Devwings deliver for Big Bang?", answer: "Devwings delivered UX/UI design, WordPress development, product engineering, technical SEO, performance optimisation, conversion strategy and Google Analytics 4 implementation." },
    { question: "How was SEO considered during the redesign?", answer: "Technical SEO was integrated throughout development through improved metadata, structured data, content hierarchy and crawlability." },
    { question: "How was website performance improved?", answer: "The transformation included Core Web Vitals optimisation, improvements to the technical foundation and Cloudflare CDN integration." },
    { question: "Can a similar approach work for an existing business website?", answer: "Yes. Devwings assesses the existing platform, customer needs and business objectives before recommending targeted improvements or a complete redesign." },
  ],
  closing: {
    title: "Is Your Website Ready for Its <span class='highlight'>Next Stage of Growth?</span>",
    text: "Your business may need more than a visual redesign. We help you understand what needs to change, build the right digital solution and create a foundation for continued growth.",
  },
};

export default function BigBangCaseStudy() {
  return <CaseStudyPage c={STUDY} path="/work/bigbang" name="Big Bang" />;
}
