import { Blocks, Search, ShieldCheck, UserCheck } from "lucide-react";
import ArchitectureFirstSection from "../components/ArchitectureFirstSection";
import CaseStudyCarousel from "../components/CaseStudyCarousel";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import HeroMockup from "../components/HeroMockups";
import JsonLd from "../components/JsonLd";
import ProcessSection from "../components/ProcessSection";
import ServicesHero from "../components/ServicesHero";
import StrategicReviewCTA from "../components/StrategicReviewCTA";
import { workSlides } from "../portfolio/slides";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";
import ServicesSection from "../components/ServicesSection";
import SystemEvolutionSection from "../components/SystemEvolutionSection";

const FAQS = [
  { question: "Can Devwings build a digital product from scratch?", answer: "Yes. We can help shape requirements, define an MVP where appropriate, select an architecture, and build and release the software. The scope and delivery plan depend on your goals." },
  { question: "How much does product engineering typically cost?", answer: "Cost depends on the product scope, complexity, integrations, existing technology and delivery requirements. We review your requirements first and recommend a practical scope and estimate." },
  { question: "Can you modernize or improve our existing software?", answer: "Yes. We first assess the existing application, integrations and constraints to identify where modernization, performance improvements or targeted redevelopment will provide value." },
  { question: "Can you work alongside our internal engineering team?", answer: "Yes. We can collaborate with your team on defined engineering responsibilities, integrate with existing workflows and agree on communication and delivery practices together." },
  { question: "How do you choose the right technology stack?", answer: "We assess business needs, existing systems, technical constraints, team capabilities, performance and long-term maintenance. The technology follows the architecture rather than a fixed preference." },
  { question: "Do you provide support and improvements after launch?", answer: "We can plan ongoing maintenance, monitoring, performance improvements and product evolution based on the needs of the platform. The support scope is agreed before engagement." },
];

const SLIDES = workSlides([
  { name: "Pip Pip Yalah", category: "Travel & Mobility", heading: "Simplifying the Digital Travel Booking Experience", text: "A travel platform designed to help users discover rides and move through the booking journey more easily.", tags: ["Web Development", "Booking Experience"] },
  { name: "World Caregivers", category: "Caregiving & Community", heading: "Creating a More Connected Space for Caregivers", text: "A digital platform designed to make resources and services easier to discover and help caregivers connect with their community.", tags: ["Website Development", "Digital Experience"] },
  { name: "RightFirms", category: "AI Tools & Software Directory", heading: "Building a Scalable Directory Platform", text: "A platform that organizes an expanding catalog of AI tools and software, focused on navigation, filtering and search visibility.", tags: ["Platform Development", "Directory Architecture"] },
]);

export default function Code() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <ServicesHero
        eyebrow="Product Engineering"
        visual={<HeroMockup kind="product" />}
        titleMain="Build Digital Products That Move Your"
        titleHighlight="Business Forward."
        description="We design, build and improve custom software, web applications and SaaS platforms, helping businesses turn ideas into reliable products that evolve with their needs."
        primaryCtaText="Book a Strategy Call"
        bgColorClass="bg-hero"
      />
      <ServicesSection />
      <SystemEvolutionSection
        title="The System That Got You Here May Not Support What <span class='highlight'>Comes Next.</span>"
        subtitle="As products grow, early decisions can make everyday development increasingly difficult."
        steps={[
          { stage: "Early Product", tagline: "Focused, fast and easier to change." },
          { stage: "Growing Product", tagline: "More features, integrations and dependencies." },
          { stage: "Under Pressure", tagline: "Slower releases, harder changes and growing technical debt." },
        ]}
        bannerText="It starts with understanding what needs to change and making the right engineering decisions."
      />
      <ArchitectureFirstSection
        title="Understand the Product. Get the <span class='highlight'>Engineering Right.</span>"
        subtitle="We understand the product, identify what needs attention and make engineering decisions that support both immediate needs and future growth."
        steps={[
          { icon: Search, title: "Understand Before We Build", description: "We assess business goals, users, existing systems and technical constraints. Discovery and MVP planning help identify what to build first." },
          { icon: UserCheck, title: "Experienced Engineering Ownership", description: "Experienced engineers guide priorities, architecture and implementation, keeping decisions and delivery progress visible." },
          { icon: Blocks, title: "Architecture That Supports Change", description: "We design around modular architecture, integrations, scalability and security, so new requirements can be accommodated without unnecessary rework." },
          { icon: ShieldCheck, title: "Built to Be Maintained", description: "Testing, performance checks, documentation and release planning support reliable software. Ongoing improvements help the product evolve after launch." },
        ]}
      />
      <ProcessSection
        bgColor="bg-surface"
        headingText="The Architecture-First <span class='highlight'>Delivery Model</span>"
        subheadingText="Every engagement runs on the same four stages, whether it is a new build, a redesign, platform modernization or long-term product improvement."
        steps={[
          { title: "Assessment", description: "Understand business goals, existing systems and technical constraints." },
          { title: "Blueprint", description: "Define architecture, integrations and technology choices." },
          { title: "Build", description: "Design, develop and integrate with visibility throughout delivery." },
          { title: "Optimize & Grow", description: "Improve performance and evolve your platform as needs change." },
        ]}
        cta={{ label: "See the Full Delivery Model", href: "/process" }}
      />

      <CaseStudyCarousel caseStudiesData={SLIDES} bgcolor="bg-white" heading="Built for <span class='highlight'>Real-World Needs.</span>" subheading="Explore selected digital platforms and experiences we've helped build." />

      <div className="bg-surface">
        <FAQSection title="Questions Before <span class='highlight'>Getting Started</span>" subheading="Clear answers to common questions about building and improving digital products with Devwings." faqs={FAQS} />
      </div>
      <StrategicReviewCTA tone="white"
        headingHtml="Building Something New or <span class='highlight'>Improving What Already Exists?</span>"
        subheading="Let's discuss your product, technical challenges and the right engineering approach to move your business forward."
        primaryButton={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
        sublineHtml=""
      />
      <Footer />
    </main>
  );
}
