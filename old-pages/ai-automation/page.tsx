import type { Metadata } from "next";
import { BadgeDollarSign, FileStack, Headset, Megaphone, ScrollText, ShieldCheck, Undo2, UserRoundCheck, Wallet, Workflow } from "lucide-react";
import AIAutomationServices from "../components/AIAutomationServices";
import CaseStudyCarousel from "../components/CaseStudyCarousel";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import HeroMockup from "../components/HeroMockups";
import JsonLd from "../components/JsonLd";
import ServicesHero from "../components/ServicesHero";
import StrategicReviewCTA from "../components/StrategicReviewCTA";
import { workSlides } from "../portfolio/slides";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";
import ProcessSection from "../components/ProcessSection";
import { CardGrid, Section } from "../components/sections";
import WhoThisIsForSection from "../components/solutions/WhoThisIsForSection";

export const metadata: Metadata = {
    title: "AI & Automation Services, Architecture-First | Devwings",

    description:
        "AI and automation systems built with an Architecture-First approach: workflow automation, AI integration, and predictive systems for growing teams.",

    metadataBase: new URL("https://devwings.com"),

    alternates: {
        canonical: "/ai-automation",
    },

    robots: {
        index: true,
        follow: true,
    },

    openGraph: {
        title: "AI & Automation Services, Architecture-First | Devwings",

        description:
            "AI and automation systems built with an Architecture-First approach: workflow automation, AI integration, and predictive systems for growing teams.",

        url: "https://devwings.com/ai-automation",
        siteName: "Devwings",
        type: "website",

        images: [
            {
                url: "https://devwings-new.vercel.app/images/og-image.webp",
                alt: "AI & Automation Services, Architecture-First | Devwings",
            },
        ],
    },
};

const FAQS = [
  { question: "What does AI and workflow automation include?", answer: "AI and workflow automation can include AI agents, generative AI applications, intelligent assistants, business process automation, predictive analytics and system integrations. The right combination depends on your business objectives, existing technology and operational requirements." },
  { question: "What is the difference between AI agents and traditional automation?", answer: "Traditional automation follows predefined rules to complete specific tasks. AI agents can interpret information, retrieve relevant context and perform actions through connected tools within defined boundaries. Both approaches can work together depending on the complexity of the workflow." },
  { question: "Can you build AI assistants using our own business data?", answer: "Yes. AI assistants can be connected to company documents, knowledge bases, databases and internal applications using approaches such as Retrieval-Augmented Generation (RAG), with appropriate access controls and data protection measures." },
  { question: "Can AI integrate with our existing CRM, ERP and software?", answer: "Yes. Depending on available APIs, data access and system requirements, AI capabilities can be integrated into existing CRM platforms, ERP systems, websites, applications and internal business tools without necessarily replacing them." },
  { question: "How do you handle AI security, accuracy and human oversight?", answer: "Our recommended approach considers data privacy, access permissions, output validation, testing, monitoring and human approval for sensitive or critical actions. Safeguards are designed around the requirements and risks of each implementation." },
  { question: "How much does AI automation cost, and how do you measure its value?", answer: "Costs depend on workflow complexity, integrations, data requirements, model usage and ongoing support. We assess these factors alongside potential benefits such as time savings, reduced manual effort, improved accuracy and operational efficiency before recommending an implementation approach." },
];

const SLIDES = workSlides([
  { name: "RightFirms", category: "Technology & AI Discovery", heading: "Building a Platform for AI and Technology Discovery", text: "A scalable digital platform designed to help businesses discover relevant AI tools, software providers and technology solutions.", tags: ["Digital Platform Development", "AI Tool Discovery", "Platform Architecture"] },
  { name: "Pip Pip Yalah", category: "Travel & Mobility", heading: "Connecting Ride Discovery and Booking", text: "A travel platform that brings ride search and booking together in one clear customer journey.", tags: ["Web Development", "Booking Experience"] },
  { name: "Big Bang", category: "Business Technology", heading: "A Stronger Technical Foundation", text: "A rebuilt WordPress platform with clearer structure, better performance and technical SEO, ready for further development.", tags: ["Platform Modernization", "Performance"] },
]);

const STEPS = [
  { title: "Understand Before Automating", description: "We assess business objectives, existing workflows, data readiness and opportunities for meaningful automation." },
  { title: "Design the Right System", description: "We select appropriate AI models, architecture, integrations and automation methods based on business needs, cost and reliability." },
  { title: "Build, Integrate & Validate", description: "We develop and test connected AI systems with appropriate permissions, validation, error handling and human oversight." },
  { title: "Monitor, Learn & Improve", description: "We evaluate system performance, output quality, operating costs and business outcomes to guide ongoing improvements." },
];

export default function Page() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <ServicesHero
        eyebrow="AI & Workflow Automation"
        visual={<HeroMockup kind="ai" />}
        titleMain="AI-Powered Systems That Make Your Business"
        titleHighlight="Work Smarter."
        description="We build AI agents, intelligent applications and automated workflows that reduce manual work, connect business systems and help teams operate more efficiently."
        primaryCtaText="Discuss Your AI Project"
        bgColorClass="bg-hero"
      />
      <AIAutomationServices />
      <WhoThisIsForSection
        bgColor="bg-surface"
        title="Most AI Problems Start Before <span class='highlight'>AI Is Introduced.</span>"
        description="Successful automation starts with understanding business processes, identifying operational challenges and determining where intelligence can make a meaningful difference."
        points={[
          { iconName: "clock", title: "Repetitive Manual Work", description: "Teams spend valuable time completing recurring tasks that could be automated." },
          { iconName: "unplug", title: "Disconnected Systems & Data", description: "Information remains scattered across applications, documents and departments, making efficient collaboration difficult." },
          { iconName: "alert-triangle", title: "Unreliable Automation", description: "Existing workflows break, require frequent intervention or produce inconsistent results." },
          { iconName: "sparkles", title: "AI Without Clear Business Value", description: "AI tools are introduced without clearly defining the problem, expected outcomes or operational requirements." },
        ]}
        ctaHeading="Where AI Can Make a Difference"
        ctaChecklist={[
          "Lead qualification and CRM updates",
          "Customer enquiries and support",
          "Invoice and document processing",
          "Internal knowledge retrieval",
          "Reporting and operational workflows",
          "Marketing and content processes",
        ]}
        ctaDescription="The right AI solution starts with understanding your business, not introducing technology for its own sake."
      />
      <ProcessSection
        steps={STEPS}
        headingText="Understand the Workflow. Design the <span class='highlight'>Intelligence.</span>"
        subheadingText="AI and automation should solve operational problems, not introduce unnecessary complexity. We understand your processes, select the right technologies and develop systems that work within your business environment."
        cta={{ label: "Explore Our Process", href: "/process" }}
      />
      <Section tone="soft" title="Automation, by the <span class='highlight'>Work It Removes</span>" text="We start from the task your team repeats, not from the model that happens to be popular.">
        <CardGrid
          items={[
            { icon: BadgeDollarSign, title: "Sales", text: "Pipeline work that runs on copy, paste and follow-up.", tags: ["Prospect research", "Lead response", "Proposal drafting", "CRM updates"] },
            { icon: Megaphone, title: "Marketing", text: "Production and reporting that fills the week before the thinking starts.", tags: ["Content drafting", "Campaign reporting", "Scheduling", "Audience segmentation"] },
            { icon: Workflow, title: "Operations", text: "The chasing, routing and status checks between systems that do not talk.", tags: ["Request triage", "Status reporting", "Handoffs", "Data sync"] },
            { icon: Wallet, title: "Finance", text: "High-volume, rules-based work where accuracy matters most.", tags: ["Invoice processing", "Reconciliation", "Data entry", "Approval routing"] },
            { icon: Headset, title: "Support & HR", text: "Questions that have been answered before, and paperwork that follows a script.", tags: ["Ticket triage", "Knowledge retrieval", "Onboarding packs", "Policy answers"] },
            { icon: FileStack, title: "Documents & Data", text: "Anything that arrives as a PDF and leaves as a spreadsheet row.", tags: ["Document extraction", "Classification", "Validation rules", "Report generation"] },
          ]}
        />
      </Section>
      <Section title="Automation You Can <span class='highlight'>Hand Over Safely</span>" text="We plan for the day a system gets something wrong, so your team can notice it, review it and correct it.">
        <CardGrid
          cols={4}
          items={[
            { icon: UserRoundCheck, title: "A Human Stays in the Loop", text: "Decisions with money, legal or customer impact get a review step, agreed before we build." },
            { icon: ShieldCheck, title: "Your Data Stays Yours", text: "What data leaves your systems, and where it goes, is agreed and written down first." },
            { icon: ScrollText, title: "Actions Are Recorded", text: "What the system did, on what input and when, so your team can check it later." },
            { icon: Undo2, title: "There Is a Way Back", text: "A manual option for automated steps, so a bad output does not stop the business." },
          ]}
        />
      </Section>

      <CaseStudyCarousel caseStudiesData={SLIDES} bgcolor="bg-surface" heading="AI in Practice. <span class='highlight'>Real Business Value.</span>" subheading="Explore how intelligent applications, connected systems and well-built platforms address practical business challenges." />

      <FAQSection title="Questions Before <span class='highlight'>Getting Started</span>" subheading="Clear answers about AI development, business automation, system integration and what to expect when implementing intelligent solutions." faqs={FAQS} />
      <StrategicReviewCTA
        headingHtml="Put AI to Work Where It <span class='highlight'>Matters Most.</span>"
        subheading="Whether you're looking to automate repetitive processes, build intelligent applications or integrate AI into existing systems, let's identify where AI can create practical value for your business."
        primaryButton={{ label: "Discuss Your AI Project", href: "/contact" }}
        secondaryButton={{ label: "View Case Studies", href: "/case-studies" }}
        sublineHtml=""
      />
      <Footer />
    </main>
  );
}
