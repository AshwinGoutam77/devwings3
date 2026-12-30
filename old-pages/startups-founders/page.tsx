import type { Metadata } from "next";
import ApproachTimelineSection from "../components/ApproachTimelineSection";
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

export const metadata: Metadata = pageMeta("/startups-founders", "MVP Development for Startups | Devwings", "From validating an idea to building an MVP or scaling a product, Devwings brings product strategy, design and engineering together for startup founders.");

const FAQS = [
  { question: "Can Devwings help me validate an idea and build an MVP?", answer: "Yes. We help founders assess product ideas, understand user requirements, prioritize essential features and establish the right technical direction. We can then design and develop a focused Minimum Viable Product (MVP) that supports real-world testing and future improvements." },
  { question: "How much does MVP development cost, and how long does it take?", answer: "The cost and timeline depend on the product scope, functionality, integrations, technical complexity and development requirements. We assess these factors before recommending an approach, development roadmap and project estimate." },
  { question: "Can you improve an existing MVP or AI-generated prototype?", answer: "Yes. We can assess an existing application or prototype, identify technical limitations and determine what can be retained, improved or rebuilt. Our approach focuses on creating a more reliable, maintainable and scalable product foundation." },
  { question: "Can you work with non-technical founders and existing development teams?", answer: "Yes. We help non-technical founders understand important product and engineering decisions. We can also collaborate with existing development teams, complement their capabilities and provide additional technical direction where required." },
  { question: "Will I own the source code and intellectual property?", answer: "Source code ownership, intellectual property rights, third-party licensing and handover arrangements are defined in the project agreement. These details are discussed before development begins so that responsibilities and expectations remain clear." },
  { question: "What happens after my product launches?", answer: "Depending on the engagement, we can continue supporting your product through performance improvements, maintenance, analytics, new feature development and technical optimization as user needs and business requirements evolve." },
];

const SLIDES = workSlides([
  { name: "RightFirms", category: "AI Directory Platform", heading: "Creating a Next-Generation AI Directory", text: "A digital platform designed to help users discover AI tools and software providers, supported by a scalable architecture and search-friendly experience.", tags: ["Digital Platform", "AI Directory", "SEO"] },
  { name: "Popipro", category: "Digital Identity Platform", heading: "A Digital Experience for Modern Networking", text: "Our own product: a responsive digital experience designed around NFC-enabled business cards and modern contact sharing.", tags: ["Digital Experience", "Responsive Website", "NFC Business Cards"] },
  { name: "Pip Pip Yalah", category: "Travel & Mobility", heading: "Simplifying the Travel Booking Journey", text: "A travel website designed to make ride discovery and the booking journey easier to navigate.", tags: ["Website Development", "Booking Experience"] },
]);

export default function Page() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <NewHerosection
        label="Startups & Founders"
        titleBefore="Startup Product Development, From"
        titleAfter="MVP to Growth."
        description="From validating your first idea to building an MVP, launching an AI-powered product or scaling an existing platform, we bring product strategy, design and engineering together to help founders make the right decisions at every stage."
        primaryButton={{ text: "Discuss Your Product", slug: "/contact" }}
        secondaryButton={{ text: "Explore Our Work", slug: "/case-studies" }}
        video="/images/agencies-studios-approch.webp"
      />
      <CoreCapabilities
        heading={"Where Founders <span class='highlight'>Need Us Most.</span>"}
        subheading={"Every stage of building a product brings different challenges. We help founders navigate product, technology and engineering decisions without introducing unnecessary complexity."}
        imageSrc="/images/startups-founders-core-capabilities-challenge-light.webp"
        imageAlt="Founder explaining a product roadmap drawn on a glass wall"
        wideImage
        workingWith={["First-time founders", "Non-technical founders", "Early-stage startups", "Growing product teams"]}
        data={[
          { title: "From Idea to MVP", art: "route", description: "Validate your idea, prioritize essential features and develop your first usable product." },
          { title: "Product & Technical Direction", art: "review", description: "Make informed decisions about architecture, technology, scope and development priorities." },
          { title: "Improve an Existing MVP", art: "rebuild", description: "Address technical limitations, improve your product and avoid unnecessary rebuilds." },
          { title: "Scale Your Product", art: "gauge", description: "Improve performance, expand functionality and build systems that support increasing user demands." },
        ]}
      />
      <ApproachTimelineSection />
      <ProcessSection
        headingText={"How We Take a Product From <span class='highlight'>Idea to Growth.</span>"}
        subheadingText={"A structured approach that brings clarity to product decisions, development and continuous improvement."}
        cta={{ label: "Explore Our Process", href: "/process" }}
        steps={[
          { title: "Assess", description: "Understand the idea, users, opportunities and risks." },
          { title: "Define", description: "Establish the scope, architecture and development roadmap." },
          { title: "Build", description: "Design, develop, test and launch the product." },
          { title: "Evolve", description: "Learn from feedback, improve and prepare for growth." },
        ]}
      />
      <CaseStudyCarousel caseStudiesData={SLIDES} bgcolor="bg-surface" heading={"Products We've Helped <span class='highlight'>Bring to Life.</span>"} subheading={"Explore how we've helped businesses and product teams transform ideas into digital platforms, applications and connected experiences."} />
      <ApproachSection
        bgClassName="bg-white"
        featuredImage="/images/startups-founders-approch.webp"
        headingText={"Experienced Engineers. Clear <span class='highlight'>Product Direction.</span>"}
        subheadingText={"We bring experienced engineering leadership and practical product thinking together, helping founders make informed technical decisions throughout the product journey."}
        features={[
          { title: "Senior Engineering Involvement", desc: "Work with experienced engineers on architecture, technology choices and important product decisions." },
          { title: "Consistent Engineering Direction", desc: "Maintain continuity between product discovery, technical planning, development and future improvements." },
          { title: "Direct Communication", desc: "Collaborate with the people responsible for shaping and building your product." },
          { title: "Long-Term Product Thinking", desc: "Make engineering decisions that support maintainability, future functionality and sustainable product growth." },
        ]}
      />
      <div className="bg-surface">
        <FAQSection title={"Questions Founders Ask <span class='highlight'>Before Building.</span>"} subheading={"Clear answers to common questions about MVP development, startup engineering and building products with Devwings."} faqs={FAQS} />
      </div>
      <StrategicReviewCTA tone="white"
        headingHtml={"Let's Talk About What <span class='highlight'>You're Building.</span>"}
        subheading={"Whether you're validating an idea, preparing your MVP or improving an existing product, let's understand your goals and identify the right technical direction for your next stage."}
        primaryButton={{ label: "Discuss Your Product", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
        sublineHtml=""
      />
      <Footer />
    </main>
  );
}
