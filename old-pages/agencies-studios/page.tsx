import type { Metadata } from "next";
import { Bot, Building2, Code2, MonitorSmartphone, PenTool, Smartphone, TrendingUp } from "lucide-react";
import ServiceCards from "../components/ServiceCards";
import { CARD, CheckList, IconBox, Section, TextLink } from "../components/sections";
import Partnership from "./Partnership";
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

export const metadata: Metadata = pageMeta("/agencies-studios", "White-Label Development for Agencies | Devwings", "Devwings is a white-label development partner for digital agencies, creative studios and marketing teams. Senior engineering, confidential, behind your brand.");

const FAQS = [
  { question: "What is white-label development, and can Devwings work under our brand?", answer: "White-label development allows agencies to deliver technical services under their own brand using an external engineering partner. Devwings works within agreed client-facing and communication arrangements, allowing your agency to retain control of the client relationship." },
  { question: "Can we engage Devwings for a single project or ongoing development?", answer: "Yes. We support individual client projects, recurring development requirements and extended engineering arrangements. The engagement model depends on your scope, workload and technical requirements." },
  { question: "Can you work alongside our existing designers and developers?", answer: "Yes. We can collaborate with your existing team, design files, development environments and agreed project management tools." },
  { question: "How do you handle confidentiality and client ownership?", answer: "Confidentiality, client communication boundaries, intellectual property and deliverable ownership are agreed before an engagement begins. NDA requirements can be discussed during onboarding." },
  { question: "How much does a white-label development partnership cost?", answer: "Pricing depends on project scope, technical complexity, required expertise and the engagement model. We discuss your requirements before recommending a suitable commercial arrangement." },
  { question: "What happens after a client project is delivered?", answer: "We provide agreed documentation, technical handover and post-launch support. Agencies can also engage Devwings for ongoing maintenance, improvements and additional development requirements." },
];

const SLIDES = workSlides([
  { name: "RightFirms", category: "Digital Platforms", heading: "Building a Scalable Directory Platform", text: "A directory platform for discovering and evaluating software and AI solutions, with a focus on navigation, filtering, search visibility and performance.", tags: ["Platform Development", "CMS", "Search Visibility"] },
  { name: "Popipro", category: "Websites & Digital Experience", heading: "A Modern Digital Identity Experience", text: "A modern, responsive website for an NFC-based business identity and contact-sharing platform, built to communicate product value.", tags: ["Website Development", "Digital Experience"] },
  { name: "Big Bang", category: "Website Modernization & SEO", heading: "A Stronger Digital Foundation for Growth", text: "A website modernization project focused on clearer navigation, WordPress development, performance improvements and technical SEO.", tags: ["Website Modernization", "WordPress", "Technical SEO"] },
]);

const ROLES = [
  { icon: Building2, title: "Your Agency", items: ["Client relationships", "Business strategy", "Creative direction", "Client communication", "Final client approval"] },
  { icon: Code2, title: "Devwings, Your Engineering Partner", items: ["Technical planning", "Development and integrations", "Testing and quality assurance", "Technical documentation", "Handover and ongoing support"] },
];

export default function Page() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <NewHerosection
        label="Agencies & Studios"
        titleBefore="Your Technical Partner."
        titleAfter="Behind Your Brand."
        description="Devwings is a white-label development and engineering partner for digital agencies, creative studios and marketing teams looking to expand their capabilities, deliver complex projects and scale without increasing permanent headcount."
        primaryButton={{ text: "Discuss an Agency Partnership", slug: "/contact" }}
        secondaryButton={{ text: "Explore Our Work", slug: "/case-studies" }}
        video="/images/agencies-studios-hero-image-light.webp"
      />
      <CoreCapabilities
        heading={"Deliver More. Without Building a <span class='highlight'>Bigger Team.</span>"}
        subheading={"Winning new business shouldn't mean compromising delivery quality or stretching your existing team beyond its capacity."}
        imageSrc="/images/agencies-studios-core-capabilities-challenge-light.webp"
        workingWith={["Creative and branding studios", "Web and design agencies", "Digital marketing agencies", "Technology consultancies"]}
        data={[
          { iconName: "workflow", title: "Complex Client Projects", description: "Take on technically demanding projects that require expertise beyond your existing team." },
          { iconName: "clock-alert", title: "Growing Delivery Pressure", description: "Manage overlapping projects, tight deadlines and changing client requirements." },
          { iconName: "puzzle", title: "Specialist Technical Expertise", description: "Access engineering, AI, automation and integration capabilities when your projects need them." },
          { iconName: "user-plus", title: "Flexible Delivery Capacity", description: "Expand development capacity without the overhead of permanent hiring." },
        ]}
      />
      <ServiceCards
        soft
        split={false}
        eyebrow=""
        title={"Technical Capabilities Your Agency <span class='highlight'>Can Rely On.</span>"}
        text="From design and development to AI and digital growth, extend your service offering with the right technical expertise behind your brand."
        items={[
          { icon: MonitorSmartphone, title: "Websites & Ecommerce", text: "Build websites and commerce experiences aligned with your clients' requirements.", points: ["Custom website development", "WordPress and CMS development", "Shopify and WooCommerce", "Website maintenance"], href: "/digital-experience", cta: "Explore Digital Experience" },
          { icon: PenTool, title: "UI/UX & Digital Experience", text: "Create intuitive, consistent digital experiences from concept to implementation.", points: ["UI/UX design", "Figma-to-development", "Design systems and prototyping", "Landing page development"], href: "/digital-experience", cta: "Explore Design & Experience" },
          { icon: Smartphone, title: "Web & Mobile Applications", text: "Develop reliable applications built around real user and business needs.", points: ["Custom web applications", "iOS and Android applications", "Frontend and backend development", "API engineering"], href: "/product-engineering", cta: "Explore Application Development" },
          { icon: Code2, title: "Software & Platform Engineering", text: "Deliver scalable software, connected systems and complex digital products.", points: ["SaaS platform development", "Custom business applications", "Architecture and databases", "System integrations"], href: "/product-engineering", cta: "Explore Product Engineering" },
          { icon: Bot, title: "AI & Workflow Automation", text: "Bring intelligent capabilities and operational automation into client projects.", points: ["AI assistants and agents", "LLM integrations", "Business workflow automation", "AI-powered applications"], href: "/ai-automation", cta: "Explore AI & Automation" },
          { icon: TrendingUp, title: "SEO & Digital Growth", text: "Help clients improve digital visibility, engagement and measurable performance.", points: ["Technical and organic SEO", "AEO and GEO", "Social media optimization", "Website performance and conversion"], href: "/seo-performance-growth", cta: "Explore SEO & Growth" },
        ]}
      >
        <div className="mt-8 flex justify-center"><TextLink href="/technology">Explore Our Technology Stack</TextLink></div>
      </ServiceCards>
      <Partnership />
      <Section tone="soft" title="Who Takes Care of <span class='highlight'>What</span>" text="Clear responsibilities from the first day, so nothing is missed and your client always knows who to speak to: you.">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {ROLES.map((r) => (
            <div key={r.title} className={`p-6 sm:p-7 ${CARD}`}>
              <div className="mb-5 flex items-center gap-4"><IconBox icon={r.icon} /><h3 className="card-title mb-0!">{r.title}</h3></div>
              <CheckList items={r.items} />
            </div>
          ))}
        </div>
      </Section>
      <ProcessSection
        headingText={"A Delivery Process That <span class='highlight'>Fits Yours.</span>"}
        subheadingText={"We work within your agency's existing tools, processes and communication structure while maintaining clear technical accountability."}
        cta={{ label: "Explore Our Process", href: "/process" }}
        steps={[
          { title: "Understand", description: "Review your client brief, project requirements, existing systems and delivery expectations." },
          { title: "Plan", description: "Define scope, technical direction, responsibilities and delivery milestones." },
          { title: "Deliver", description: "Build, test and refine the solution with regular progress updates and agency review before client delivery." },
          { title: "Support", description: "Provide agreed handover, maintenance and additional technical support as requirements evolve." },
        ]}
      />
      <CaseStudyCarousel caseStudiesData={SLIDES} bgcolor="bg-surface" heading={"Engineering Experience You Can <span class='highlight'>Build On.</span>"} subheading={"Explore websites, applications and digital platforms that demonstrate the capabilities we bring to agency partnerships."} />
      <ApproachSection
        bgClassName="bg-white"
        featuredImage="/images/agencies-studios-approch.webp"
        headingText={"Built Around Your <span class='highlight'>Agency's Trust.</span>"}
        subheadingText={"A good development partnership should make your agency's delivery easier, not add another layer of management."}
        features={[
          { title: "Senior Engineering Involvement", desc: "Experienced technical input throughout planning and delivery." },
          { title: "Your Client Relationships Stay Yours", desc: "Your agency remains in control of its client relationships, brand and communication." },
          { title: "Clear Technical Ownership", desc: "Defined responsibilities, deliverables, documentation and handover." },
          { title: "Flexible Engagement", desc: "Work with us on individual projects, ongoing development or additional engineering capacity as your workload changes." },
        ]}
      />
      <div className="bg-surface">
        <FAQSection title={"Questions Agencies Ask <span class='highlight'>Before Partnering.</span>"} subheading={"Straightforward answers about how we work, protect your brand and support your client projects."} faqs={FAQS} />
      </div>
      <StrategicReviewCTA tone="white"
        headingHtml={"Scale Your Agency. <span class='highlight'>Keep Your Brand.</span>"}
        subheading={"Whether you need additional development capacity, specialist engineering expertise or an ongoing white-label partner, let's discuss how we can support your agency."}
        primaryButton={{ label: "Discuss an Agency Partnership", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
        sublineHtml=""
      />
      <Footer />
    </main>
  );
}
