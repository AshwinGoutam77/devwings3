import { AppWindow, BarChart3, FileSearch, Gauge, LifeBuoy, Map, MonitorSmartphone, PenTool, SquarePen } from "lucide-react";
import Link from "next/link";
import CaseStudyCarousel from "../components/CaseStudyCarousel";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import HeroMockup from "../components/HeroMockups";
import JsonLd from "../components/JsonLd";
import ServicesHero from "../components/ServicesHero";
import StrategicReviewCTA from "../components/StrategicReviewCTA";
import { workSlides } from "../portfolio/slides";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";
import DigitalExperienceServices from "../components/DigitalExperienceServices";
import ProcessSection from "../components/ProcessSection";
import { CARD, CARD_HOVER, CardGrid, Section } from "../components/sections";
import WhoThisIsForSection from "../components/solutions/WhoThisIsForSection";

const FAQS = [
  { question: "What do website design and development services include?", answer: "Depending on the scope, services can include planning, content structure, UI/UX design, responsive development, CMS configuration, integrations, testing and launch preparation." },
  { question: "Can Devwings redesign my existing website while preserving its search visibility?", answer: "We plan redesigns around existing search visibility by reviewing URLs, valuable content, redirects and technical SEO. Careful migration planning helps reduce avoidable losses, but rankings cannot be guaranteed." },
  { question: "Do you develop custom ecommerce websites?", answer: "Yes. Depending on the project, ecommerce development can include product catalogues, storefronts, payment gateways, checkout, shipping and inventory integrations." },
  { question: "Which technology or CMS is right for my website?", answer: "The choice depends on your content, functionality, integrations, budget and future needs. We assess these requirements before recommending a suitable CMS or custom development approach." },
  { question: "How much does a website cost and how long does it take?", answer: "Cost and timeline depend on the website's size, design requirements, functionality, content and integrations. We recommend a practical scope and estimate after reviewing your requirements." },
  { question: "Do you provide website maintenance and support after launch?", answer: "Maintenance can cover updates, backups, security checks, troubleshooting and improvements, depending on the agreed engagement. We can discuss ongoing support and handover requirements before launch." },
];

const SLIDES = workSlides([
  { name: "Big Bang", category: "Business Technology", heading: "Website Redesign for a Clearer Digital Presence", text: "A redesigned WordPress experience presenting Big Bang's services through a clearer structure and updated interface.", tags: ["Website Redesign", "WordPress", "Digital Experience"] },
  { name: "Metrotest", category: "Testing & Compliance", heading: "A More Discoverable Digital Experience", text: "A website for Metrotest helping customers navigate its testing and compliance services and find relevant information.", tags: ["Website Development", "WordPress", "Usability"] },
  { name: "Pip Pip Yalah", category: "Travel & Mobility", heading: "Simplifying the Travel Booking Journey", text: "A travel website designed to make ride discovery and the booking journey easier to navigate.", tags: ["Website Development", "Booking Experience", "Responsive Design"] },
]);

const STEPS = [
  { title: "Understand Before Designing", description: "We consider business objectives, audience needs and user behaviour before shaping the experience." },
  { title: "Structure the Experience", description: "We organize content, navigation and user journeys so visitors can find what matters." },
  { title: "Design for Real Use", description: "We balance visual consistency, usability and accessibility across devices." },
  { title: "Build for Performance and Change", description: "We develop responsive websites that remain practical to manage, maintain and improve." },
];

const PLATFORMS = [
  { name: "Framer", href: "/framer-development" },
  { name: "Webflow", href: "/webflow-development" },
  { name: "Sanity", href: "/sanity-development" },
  { name: "Strapi", href: "/strapi-development" },
  { name: "Headless WordPress", href: "/headless-wordpress-development" },
];

export default function Code() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <ServicesHero
        eyebrow="Websites & Digital Experience"
        visual={<HeroMockup kind="digital" />}
        titleMain="Digital Experiences That Turn"
        titleHighlight="Attention Into Action."
        description="We design and develop high-performing business websites, ecommerce stores and digital experiences that connect brands with their audiences, simplify customer journeys and support measurable business growth."
        primaryCtaText="Book a Strategy Call"
        bgColorClass="bg-hero"
      />
      <DigitalExperienceServices />
      <WhoThisIsForSection
        bgColor="bg-surface"
        title="A Website Should Make the <span class='highlight'>Next Step Clear.</span>"
        description="When visitors cannot find information, understand your offering or complete an action easily, even a visually attractive website can lose valuable opportunities."
        points={[
          { iconName: "compass", title: "Difficult Navigation", description: "Visitors struggle to find information and understand where to go next." },
          { iconName: "route", title: "Unclear Customer Journeys", description: "Important information and actions are buried in confusing layouts." },
          { iconName: "unplug", title: "Disconnected Experiences", description: "Inconsistent design and functionality create friction across devices and touchpoints." },
        ]}
        ctaHeading="What a Better Digital Experience Should Deliver"
        ctaChecklist={[
          "Clearer customer journeys",
          "Faster, more accessible experiences",
          "Simpler paths to enquiries and purchases",
          "A website that is easier to manage and grow",
        ]}
        ctaDescription="Good design should make the next step easier."
        strip={{ title: "Need a more effective digital experience?", text: "Let's talk about your goals and how we can help you improve your website, ecommerce or user journey.", label: "Book a Strategy Call" }}
      />
      <ProcessSection
        steps={STEPS}
        headingText="Design With Purpose. Build With <span class='highlight'>Clarity.</span>"
        subheadingText="Every website has a different audience, purpose and set of business goals. We bring these requirements together before deciding how the experience should work."
        cta={{ label: "Explore Our Process", href: "/process" }}
      />
      <Section tone="soft" title="What You Get, <span class='highlight'>End to End</span>" text="Every engagement covers the same ground. The scope changes, the disciplines do not.">
        <CardGrid
          cols={4}
          items={[
            { icon: Map, title: "Discovery & Structure", text: "Content and navigation structured around user intent before anything is designed." },
            { icon: PenTool, title: "UI/UX Design", text: "Interface and journey design, from wireframe through to the delivered system." },
            { icon: MonitorSmartphone, title: "Front-End Development", text: "The build itself, responsive across desktop, tablet and mobile." },
            { icon: SquarePen, title: "CMS Development", text: "A content system your team can run day to day without coming back to us." },
            { icon: FileSearch, title: "Technical SEO", text: "Clean structure, metadata, schema and crawlability built in from the start." },
            { icon: Gauge, title: "Performance", text: "Core Web Vitals optimization and fast delivery, checked before launch." },
            { icon: BarChart3, title: "Analytics", text: "Google Analytics 4 set up to give you meaningful insight after launch." },
            { icon: LifeBuoy, title: "Maintenance & Support", text: "Ongoing improvement as the platform and the business keep changing." },
          ]}
        />
        <div className="mt-10">
          <h3 className="mb-5 text-center text-xl! font-bold">Content Platforms We Build With</h3>
          <ul className="flex flex-wrap justify-center gap-3">
            {PLATFORMS.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={`flex items-center gap-2.5 px-5 py-3 font-semibold text-ink hover:text-primary ${CARD} ${CARD_HOVER}`}>
                  <AppWindow size={20} strokeWidth={1.8} aria-hidden="true" className="text-primary" /> {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CaseStudyCarousel caseStudiesData={SLIDES} bgcolor="bg-white" heading="Digital Experiences Built for <span class='highlight'>Real Businesses.</span>" subheading="Explore selected websites and digital experiences designed around real customer and business needs." />

      <div className="bg-surface">
        <FAQSection title="Questions Before <span class='highlight'>Getting Started</span>" subheading="Clear answers about building, redesigning and maintaining your website." faqs={FAQS} />
      </div>
      <StrategicReviewCTA tone="white"
        headingHtml="Let's Make Your Digital Experience <span class='highlight'>Work Better.</span>"
        subheading="Whether you're launching a new website, improving an existing platform or building an ecommerce experience, let's discuss what your business needs next."
        primaryButton={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
        sublineHtml=""
      />
      <Footer />
    </main>
  );
}
