import type { Metadata } from "next";
import SolutionCards from "./SolutionCards";
import CaseStudyCarousel from "../components/CaseStudyCarousel";
import CoreCapabilities from "../components/CoreCapabilities";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import JsonLd from "../components/JsonLd";
import NewHerosection from "../components/NewHerosection";
import ProcessSection from "../components/ProcessSection";
import StrategicReviewCTA from "../components/StrategicReviewCTA";
import ApproachSection from "../components/solutions/ApproachSection";
import { workSlides } from "../portfolio/slides";
import { pageMeta } from "@/utils/pageMeta";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";

export const metadata: Metadata = pageMeta("/businesses-brands", "Digital Solutions for Businesses & Brands | Devwings", "From digital platforms and ecommerce to search growth, AI automation and connected systems, Devwings helps businesses solve practical challenges and grow.");

const FAQS = [
  { question: "Can Devwings work with our existing website or digital platform?", answer: "Yes. We can improve, redesign, optimize or rebuild an existing platform depending on its condition and your requirements." },
  { question: "Can you integrate with our existing business software?", answer: "Yes. Depending on available APIs, permissions and system requirements, we can connect existing CRM, ERP, ecommerce and other business applications." },
  { question: "Can you work alongside our internal team?", answer: "Yes. We can work with your internal team, complementing its capabilities through engineering, design, marketing or automation support, with clear responsibilities and regular communication." },
  { question: "Can you help us decide what needs to be built or improved?", answer: "Yes. We start by assessing business objectives, customer needs, existing systems and constraints, then recommend priorities and next steps." },
  { question: "Which services can Devwings combine for our business?", answer: "Depending on your goals, we can bring together product engineering, websites and digital experiences, SEO and performance growth, and AI and workflow automation. We recommend the combination that fits your business requirements." },
  { question: "Do you work with businesses outside India?", answer: "Yes. Based in India, Devwings works with businesses across international markets, collaborating remotely and aligning delivery with project requirements and communication needs." },
];

const SLIDES = workSlides([
  { name: "Big Bang", category: "Business Technology", heading: "A Website Built Around Clearer Discovery", text: "A WordPress website redesign combining clearer service content, improved navigation and technical SEO to strengthen the foundation for digital visibility.", tags: ["Website Redesign", "Digital Experience", "Technical SEO"] },
  { name: "Popipro", category: "NFC & QR Business Cards", heading: "Building a Digital-First Brand Presence", text: "A responsive website for our own digital business card product, designed to communicate its offering and make its online experience easier to explore.", tags: ["Website Development", "Responsive Design", "SEO"] },
  { name: "Metrotest", category: "Testing & Compliance", heading: "Improving Service Discoverability", text: "A WordPress website redesign focused on helping customers find testing and compliance services, supported by web development and SEO.", tags: ["Website Development", "WordPress", "SEO"] },
]);

export default function Page() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <NewHerosection
        label="Businesses & Brands"
        titleBefore="Digital Solutions Built Around"
        titleAfter="Your Business."
        description="From digital platforms and ecommerce to search growth, AI automation and connected business systems, we help growing and established businesses solve practical challenges and build for what's next."
        primaryButton={{ text: "Discuss Your Business Needs", slug: "/contact" }}
        secondaryButton={{ text: "Explore Our Work", slug: "/case-studies" }}
        video="/images/businesses-brands-hero-image-light.webp"
      />
      <CoreCapabilities
        heading={"Where Businesses Need a Better <span class='highlight'>Digital Approach.</span>"}
        subheading={"As businesses grow, customer expectations evolve, operational demands increase and existing technology may struggle to keep pace."}
        imageSrc="/images/core-capabilities-challenge-light.webp"
        data={[
          { iconName: "target", title: "Customer Acquisition", description: "Reach relevant audiences and create more qualified business opportunities." },
          { iconName: "smile", title: "Customer Experience", description: "Make it easier for customers to discover, understand and engage with your business." },
          { iconName: "zap", title: "Operational Efficiency", description: "Reduce repetitive work and simplify everyday business processes through intelligent automation." },
          { iconName: "layers", title: "Technology & Scalability", description: "Build connected, maintainable systems that support future business growth." },
        ]}
      />
      <SolutionCards />
      <ProcessSection
        headingText={"A Practical Approach to Getting the <span class='highlight'>Work Right.</span>"}
        subheadingText={"Whether you're improving an existing platform or planning something new, we start by understanding your business, defining what needs to change and identifying the right way forward."}
        cta={{ label: "Explore Our Process", href: "/process" }}
        steps={[
          { title: "Understand", description: "Understand your business goals, customer needs, existing platforms and operational challenges." },
          { title: "Define", description: "Establish the right solution, priorities, architecture and implementation roadmap." },
          { title: "Build & Integrate", description: "Develop and integrate the solution with clear communication throughout delivery." },
          { title: "Improve", description: "Measure performance and continue refining the solution as business requirements evolve." },
        ]}
      />
      <CaseStudyCarousel caseStudiesData={SLIDES} bgcolor="bg-surface" heading={"Digital Solutions <span class='highlight'>in Practice.</span>"} subheading={"Explore how we've helped businesses build digital platforms, improve customer experiences and connect technology with practical business needs."} />
      <ApproachSection
        bgClassName="bg-white"
        featuredImage="/images/businesses-brands-approach.webp"
        headingText={"A Technology Partner That <span class='highlight'>Understands Your Business.</span>"}
        subheadingText={"We combine experienced engineering leadership with practical business thinking, helping you make informed technology decisions at every stage."}
        features={[
          { title: "Experienced Engineering Ownership", desc: "Experienced engineers involved in key decisions, architecture and implementation throughout the engagement." },
          { title: "Business-Led Technology Decisions", desc: "Technologies and approaches selected around your objectives, existing systems and future requirements." },
          { title: "Transparent Collaboration & Delivery", desc: "Clear priorities, regular communication and visibility throughout the engagement." },
          { title: "Built for Maintainability & Growth", desc: "Digital solutions designed to remain reliable, manageable and adaptable as your business evolves." },
        ]}
      />
      <div className="bg-surface">
        <FAQSection title={"Questions Businesses Ask Before <span class='highlight'>Getting Started.</span>"} subheading={"Clear answers to common questions about working with Devwings, improving existing platforms and building for business growth."} faqs={FAQS} />
      </div>
      <StrategicReviewCTA tone="white"
        headingHtml={"Let's Discuss What Your Business <span class='highlight'>Needs Next.</span>"}
        subheading={"Whether you're planning a new digital initiative, improving an existing platform or connecting your business systems, let's understand your goals and identify the right next step."}
        primaryButton={{ label: "Discuss Your Business Needs", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
        sublineHtml=""
      />
      <Footer />
    </main>
  );
}
