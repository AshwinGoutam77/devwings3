import type { ComponentType, FC } from "react";
import NavigationLink from "./ui/Link";
import Container from "./Container";
import Heading from "./Heading";
import Link from "next/link";
import { ArrowUpRight, Blocks, ChartSpline, MessagesSquare, ScanEye, ThumbsUp, Workflow, type LucideIcon } from "lucide-react";
import { ActionButton } from "./ui/Button";
import InlineCTA from "./InlineCTA";
import type { ScreenArtProps } from "./ScreenArt";
import { AgentWorkflowArt, KnowledgeAssistantArt } from "./ServiceArt";
import { CARD, CheckList, IconBox, TextLink } from "./sections";

// --- Types ---
export interface ServiceItem {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  url: string;
}

export interface FeaturedServiceItem {
  title: string;
  description: string;
  points: string[];
  ctaLabel: string;
  url: string;
  art: ComponentType<ScreenArtProps>;
}

// --- Featured Top Cards Data ---
const featuredServices: FeaturedServiceItem[] = [
  {
    title: "AI Agents & Workflow Automation",
    description: "Automate repetitive tasks, approvals and operational processes so teams can focus on higher-value work.",
    points: ["Custom AI agents", "Multi-agent workflows", "Sales, marketing and CRM automation"],
    ctaLabel: "See AI Agents & Automation",
    url: "/services/ai-agents",
    art: AgentWorkflowArt,
  },
  {
    title: "Generative AI & Knowledge Assistants",
    description: "Build intelligent applications that generate content, retrieve business knowledge and assist teams.",
    points: ["Generative AI and LLM integration", "RAG and knowledge retrieval", "Custom AI copilots"],
    ctaLabel: "Discuss an AI Project",
    url: "/contact",
    art: KnowledgeAssistantArt,
  },
];

// --- Secondary Grid Data ---
const servicesData: ServiceItem[] = [
  {
    icon: ScanEye,
    title: "Computer Vision & Data Extraction",
    description: "Read images and documents automatically to support inspection, classification and data entry.",
    points: ["Computer vision", "Document data extraction", "Image classification"],
    url: "/contact",
  },
  {
    icon: ChartSpline,
    title: "Machine Learning & Intelligent Analytics",
    description: "Apply data-driven intelligence to uncover patterns, support predictions and improve business decisions.",
    points: ["Predictive analytics", "Forecasting", "Intelligent reporting"],
    url: "/contact",
  },
  {
    icon: ThumbsUp,
    title: "Recommendation Engines",
    description: "Deliver relevant recommendations using customer behaviour, preferences and business data.",
    points: ["Product recommendations", "Content personalization", "Customer segmentation"],
    url: "/contact",
  },
  {
    icon: MessagesSquare,
    title: "Conversational AI & Customer Automation",
    description: "Create intelligent conversations that assist customers, handle routine enquiries and connect users with relevant information.",
    points: ["AI chatbots and assistants", "Customer support automation", "Voice and messaging integrations"],
    url: "/contact",
  },
  {
    icon: Workflow,
    title: "AI API & System Integration",
    description: "Integrate AI capabilities into existing applications, business platforms and data without unnecessary system replacement.",
    points: ["CRM and ERP integrations", "AI APIs and workflow orchestration", "Connected business systems"],
    url: "/contact",
  },
  {
    icon: Blocks,
    title: "Low-Code Automation",
    description: "Build and manage workflows using modern automation platforms where they offer a practical solution.",
    points: ["n8n, Make and Zapier", "Document and email automation", "Approval workflows"],
    url: "/contact",
  },
];

const TECHNOLOGIES = ["OpenAI", "Claude", "Gemini", "n8n", "Make", "Zapier", "LangChain", "Python"];

export const AIAutomationServices: FC = () => {
  const secondaryServices = servicesData;

  return (
    <section className="section-gap relative z-0 bg-white scroll-mt-24">
      <Container>
        <Heading
          split
          upText="Our Services"
          heading="Practical AI and Automation Built Around <span class='highlight'>Your Business.</span>"
          subheading="From intelligent assistants to connected business workflows, we develop AI solutions that solve operational challenges and work alongside your existing systems."
          centerHeading={false}
        />

        {/* Top Featured Hero Cards */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-5 sm:gap-y-6 mb-6">
          {featuredServices.map((item) => (
            <div key={item.title} className={`group grid gap-6 p-6 md:grid-cols-2 md:items-stretch xl:gap-5 ${CARD}`}>
              <div className="flex flex-col justify-center">
                <h3 className="card-title">{item.title}</h3>
                <p className="card-description">{item.description}</p>
                <CheckList items={item.points} className="mt-4" />
                <ActionButton slug={item.url} variant="primary" size="sm" className="mt-5 w-fit">{item.ctaLabel}</ActionButton>
              </div>
              <div className="flex items-end overflow-hidden rounded-xl bg-linear-to-t from-primary/[0.08] via-primary/[0.03] to-transparent pt-4 max-md:-order-1">
                <item.art className="h-auto w-full origin-bottom scale-[1.16]" />
              </div>
            </div>
          ))}
        </div>

        {/* Lower Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 sm:gap-y-6">
          {secondaryServices.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl p-5 border border-gray-200 flex flex-col justify-between relative overflow-hidden bg-white transition-colors hover:shadow-[0_18px_40px_-22px_rgba(16,36,26,0.35)]"
            >
              <Link
                href={service.url}
                aria-label={service.title}
                className="absolute inset-0 z-0"
              />
              <div className="flex items-start sm:gap-4 gap-2 h-full md:flex-row flex-col relative z-10 pointer-events-none">
                <div className="flex gap-4 items-center">
                  <IconBox icon={service.icon} />
                  <h3 className="font-semibold text-lg leading-snug sm:hidden block">
                    {service.title}
                  </h3>
                </div>
                <div className="flex flex-col justify-between flex-1 h-full">
                  <div>
                    <h3 className="card-title sm:block hidden">
                      {service.title}
                    </h3>
                    <p className="card-description">{service.description}</p>
                    <CheckList items={service.points} className="mt-4" />
                  </div>
                  <NavigationLink
                    slug={service.url}
                    className="mt-4 pointer-events-auto w-fit"
                  >
                    Discuss Service
                  </NavigationLink>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-6 p-6 sm:p-7 ${CARD}`}>
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="card-title">Powered by the Right AI Technologies</h3>
              <p className="card-description">AI models, automation platforms and engineering frameworks selected around your business requirements.</p>
            </div>
            <TextLink href="/technology" className="shrink-0">Explore Our Technology Stack</TextLink>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
            {TECHNOLOGIES.map((name) => (
              <li key={name} className="flex h-14 items-center justify-center gap-2.5 rounded-xl border border-gray-200 px-3 font-semibold text-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/logos/tech/${name.toLowerCase()}.svg`} alt="" width={22} height={22} loading="lazy" className="h-[22px] w-[22px]" />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <InlineCTA className="mt-6" icon={ArrowUpRight} title="Not sure where AI fits into your business?" text="Let's identify the workflows and opportunities where AI can create meaningful value." label="Discuss Your AI Project" />
      </Container>
    </section>
  );
};

export default AIAutomationServices;