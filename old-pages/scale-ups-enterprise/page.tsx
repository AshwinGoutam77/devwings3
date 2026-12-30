import type { Metadata } from "next";
import PlatformSolutions from "./PlatformSolutions";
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

export const metadata: Metadata = pageMeta("/scale-ups-enterprise", "Platform Modernization for Scale-Ups & Enterprise | Devwings", "Devwings helps scale-ups and enterprise teams modernize applications, strengthen architecture, improve delivery and integrate AI without breaking what works.");

const FAQS = [
  { question: "Can you modernize our existing platform without rebuilding everything?", answer: "Yes. We assess the existing architecture, codebase, dependencies and business requirements before recommending targeted improvements, incremental modernization or broader restructuring where necessary. The objective is to retain what works while addressing limitations that prevent the platform from evolving." },
  { question: "Can you work alongside our existing engineering team?", answer: "Yes. We can collaborate with internal engineering teams, complement their capabilities and provide additional technical support, architecture guidance and development expertise. Responsibilities, communication and delivery milestones are defined according to the engagement." },
  { question: "Can you take over an existing codebase developed by another team?", answer: "Yes. We begin by reviewing the available codebase, documentation, dependencies and infrastructure to understand its current condition. Based on the assessment, we recommend an appropriate approach to maintenance, improvement or modernization." },
  { question: "How do you minimize disruption during modernization?", answer: "We identify critical workflows, system dependencies and operational risks before making changes. Where appropriate, modernization is planned through phased implementation, testing, controlled releases and rollback planning to reduce disruption to existing operations." },
  { question: "Can you integrate AI and automation into our existing systems?", answer: "Yes. We assess available data, existing applications and business workflows to identify where AI or automation can deliver practical value. Depending on the requirements, this may include intelligent assistants, AI-powered features, connected workflows and automated business processes." },
  { question: "How do you assess modernization costs, security risks and timelines?", answer: "The approach depends on system complexity, technical debt, integrations, security requirements and operational constraints. We review these factors during assessment before recommending a prioritized roadmap, estimated effort and implementation strategy." },
];

const SLIDES = workSlides([
  { name: "Big Bang", category: "Digital Platform Modernization", heading: "Strengthening a Platform for Business Growth", text: "Big Bang needed a clearer, faster digital platform. We rebuilt the website around clearer navigation, performance, technical SEO and an improved foundation for ongoing development.", tags: ["Website Modernization", "WordPress", "Performance"] },
  { name: "RightFirms", category: "AI Tools & Software Directory", heading: "Building a Scalable Directory Platform", text: "A platform that organizes an expanding catalog of AI tools and software, focused on directory navigation, filtering, search visibility and performance.", tags: ["Platform Development", "WordPress", "Directory Architecture"] },
  { name: "Metrotest", category: "Testing & Compliance", heading: "Improving Service Discoverability", text: "A WordPress website redesign focused on helping customers find testing and compliance services, supported by web development and SEO.", tags: ["Website Development", "WordPress", "SEO"] },
]);

export default function Page() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <NewHerosection
        label="Scale-Ups & Enterprise"
        titleBefore="Scale Your Platform Without"
        titleAfter="Breaking What Works."
        description="We help growing businesses and enterprises modernize existing applications, strengthen system architecture, improve engineering delivery and integrate new capabilities while protecting the systems their business depends on."
        primaryButton={{ text: "Discuss Your Technology Needs", slug: "/contact" }}
        secondaryButton={{ text: "Explore Our Work", slug: "/case-studies" }}
        video="/images/scale-ups-enterprise-hero-image-light.webp"
      />
      <CoreCapabilities
        heading={"Where Growing Platforms <span class='highlight'>Need Us Most.</span>"}
        subheading={"As businesses grow, their technology environments become more complex. We help teams address architectural limitations, operational challenges and technical debt that make existing platforms harder to maintain and evolve."}
        imageSrc="/images/scale-ups-enterprise-core-capabilities-challenge-light.webp"
        workingWith={["Growing product teams", "Engineering leaders", "Established businesses", "Enterprise technology teams"]}
        data={[
          { iconName: "hourglass", title: "Slower Engineering Delivery", description: "Complex codebases and inefficient development workflows make new releases increasingly difficult." },
          { iconName: "boxes", title: "Architecture & Scalability Limitations", description: "Existing systems struggle to support changing requirements, increasing usage and new functionality." },
          { iconName: "network", title: "Complex Systems & Integrations", description: "Disconnected applications, fragmented data and growing dependencies make operations harder to manage." },
          { iconName: "wrench", title: "Technical Debt & Maintenance", description: "Legacy technologies and accumulated workarounds increase maintenance effort and constrain future development." },
        ]}
      />
      <PlatformSolutions />
      <ProcessSection
        headingText={"Modernize With Clarity. Scale With <span class='highlight'>Confidence.</span>"}
        subheadingText={"A structured approach to improving existing platforms through informed decisions, planned implementation and continuous optimization."}
        cta={{ label: "Explore Our Process", href: "/process" }}
        steps={[
          { title: "Assess", description: "Review existing systems, dependencies, technical debt and operational risks." },
          { title: "Define", description: "Establish the target architecture, priorities and phased implementation roadmap." },
          { title: "Build & Integrate", description: "Implement, test and introduce improvements through controlled releases." },
          { title: "Optimize", description: "Monitor performance, improve reliability and address evolving business requirements." },
        ]}
      />
      <CaseStudyCarousel caseStudiesData={SLIDES} bgcolor="bg-surface" heading={"Engineering Experience. Real <span class='highlight'>Platform Solutions.</span>"} subheading={"Explore how we've helped businesses improve digital platforms, develop connected systems and establish technical foundations that support evolving requirements."} />
      <ApproachSection
        bgClassName="bg-white"
        featuredImage="/images/scale-ups-enterprise-approch.webp"
        headingText={"Experienced Engineering Leadership. Built for <span class='highlight'>Complex Systems.</span>"}
        subheadingText={"Complex platforms require thoughtful technical decisions and consistent engineering direction. We work alongside your team to bring clarity, accountability and long-term thinking to every stage of engineering delivery."}
        features={[
          { title: "Senior Engineering Involvement", desc: "Experienced engineers contribute to architecture, technical planning and important delivery decisions." },
          { title: "Understanding Existing Systems", desc: "Understand the existing codebase, dependencies and business workflows before recommending changes." },
          { title: "Transparent & Controlled Delivery", desc: "Maintain clear priorities, defined milestones, testing and visibility throughout the engagement." },
          { title: "Knowledge Transfer & Long-Term Ownership", desc: "Support maintainable systems, technical documentation and knowledge transfer so your team can continue managing and evolving the platform." },
        ]}
      />
      <div className="bg-surface">
        <FAQSection title={"Questions Technical Leaders Ask Before <span class='highlight'>Getting Started.</span>"} subheading={"Clear answers about existing systems, application modernization, engineering collaboration and managing technical change."} faqs={FAQS} />
      </div>
      <StrategicReviewCTA tone="white"
        headingHtml={"Let's Talk About Your Platform's <span class='highlight'>Next Stage.</span>"}
        subheading={"Whether you're modernizing existing applications, improving architecture or extending your engineering capabilities, let's understand your systems and identify the right technical direction for what comes next."}
        primaryButton={{ label: "Discuss Your Technology Needs", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
        sublineHtml=""
      />
      <Footer />
    </main>
  );
}
