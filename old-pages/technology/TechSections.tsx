import { Accessibility, Bot, BrainCircuit, Clapperboard, Cloud, Code2, Database, FileCheck, Gauge, Mail, MousePointer2, Palette, PenTool, Plug, Share2, ShieldCheck, ShoppingCart, SquareCheckBig, SquarePen, TrendingUp, WandSparkles, Workflow } from "lucide-react";
import { ActionButton } from "../components/ui/Button";
import { CARD, CardGrid, CompareTable, IconBox, Section, TextLink, WorkCards, type CardItem } from "../components/sections";
import { Sparkles } from "lucide-react";

const GROUPS: { title: string; items: CardItem[] }[] = [
  {
    title: "Engineering Foundations",
    items: [
      { icon: Code2, title: "Web & Product Engineering", text: "Modern websites, applications and digital products.", tags: ["React", "Next.js", "Vue.js", "Astro", "Node.js", "Laravel", "Python"] },
      { icon: Database, title: "Databases & Data Systems", text: "Reliable data foundations for connected applications.", tags: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
      { icon: Cloud, title: "Cloud, Infrastructure & DevOps", text: "Deployment, infrastructure, monitoring and media delivery.", tags: ["AWS", "Cloudflare", "Docker", "CI/CD", "GitHub Actions", "Mux", "Bunny Stream"] },
      { icon: ShoppingCart, title: "Ecommerce & Commerce", text: "Flexible stores and connected commerce experiences.", tags: ["Shopify", "Shopify Plus", "WooCommerce", "Magento", "Headless Commerce", "Custom Commerce"] },
    ],
  },
  {
    title: "Modern & Emerging Technologies",
    items: [
      { icon: BrainCircuit, title: "AI Models & Intelligent Systems", text: "Intelligent applications, assistants and knowledge retrieval.", tags: ["Claude", "OpenAI", "Google Gemini", "Open-source AI models", "RAG"] },
      { icon: Bot, title: "AI Automation & Agents", text: "Connected workflows, intelligent agents and process automation.", tags: ["n8n", "Make", "Zapier", "AI APIs", "Agentic Workflows"] },
      { icon: MousePointer2, title: "AI-Assisted Engineering", text: "Coding, debugging and testing with human oversight.", tags: ["Cursor", "Claude Code", "GitHub Copilot"] },
      { icon: WandSparkles, title: "AI-Powered Creative Production", text: "AI-assisted image creation, video concepts and visual storytelling.", tags: ["Google Flow", "Veo", "Runway", "Kling AI", "Vidu", "Adobe Firefly"] },
    ],
  },
  {
    title: "Design & Creative Technologies",
    items: [
      { icon: PenTool, title: "UI/UX Design & Prototyping", text: "Interface design, design systems and interactive prototypes.", tags: ["Figma", "Framer", "Webflow"] },
      { icon: SquarePen, title: "CMS & Digital Platforms", text: "Flexible content management and digital publishing.", tags: ["WordPress", "Strapi", "Sanity", "Contentful", "Headless CMS"] },
      { icon: Palette, title: "Graphic Design & Content Creation", text: "Brand assets, campaign visuals and digital content.", tags: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Figma"] },
      { icon: Clapperboard, title: "Video Production & Motion Design", text: "Video editing, motion graphics, animation and branded storytelling.", tags: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut"] },
    ],
  },
  {
    title: "Business & Growth Technologies",
    items: [
      { icon: TrendingUp, title: "SEO, Analytics & Performance", text: "Technical SEO, search visibility, behaviour and performance insights.", tags: ["Google Analytics 4", "Google Search Console", "Lighthouse", "PageSpeed Insights", "Microsoft Clarity"] },
      { icon: Share2, title: "Social Media & Digital Marketing", text: "Social media optimisation (SMO), campaign management and paid media.", tags: ["Meta Business Suite", "LinkedIn Campaign Manager", "Google Ads", "YouTube Studio"] },
      { icon: Mail, title: "Marketing Automation", text: "Email campaigns, lead nurturing and connected marketing workflows.", tags: ["Mailchimp", "HubSpot", "Brevo", "n8n", "Zapier"] },
      { icon: Workflow, title: "Business Systems & Integrations", text: "Connected platforms and reliable information exchange.", tags: ["CRM", "ERP", "Payment Gateways", "REST APIs", "Webhooks", "Middleware"] },
    ],
  },
];

export function Ecosystem() {
  return (
    <Section
      id="ecosystem"
      title="Modern Technologies. <span class='highlight'>Purposeful Decisions.</span>"
      text="Proven frameworks, creative platforms and growth technologies, selected to build reliable products, meaningful experiences and stronger digital visibility."
    >
      <div className="space-y-10">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <h3 className="mb-4 text-xl!">{g.title}</h3>
            <CardGrid items={g.items} cols={2} row headingLevel="h4" />
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-5 rounded-2xl bg-ink p-6 text-white sm:p-8 md:flex-row md:items-center">
        <IconBox icon={Sparkles} dark />
        <div className="flex-1">
          <h3 className="card-title text-white!">Exploring What’s Next</h3>
          <p className="text-[15px] leading-relaxed text-white">We evaluate emerging AI, engineering and creative tools for practical value, reliability, security and human oversight, not simply because they are new.</p>
        </div>
        <TextLink href="/ai-automation" className="text-lime-bg!">Explore AI & Workflow Automation</TextLink>
      </div>
      <p className="mt-4 text-sm text-muted">These are examples of technologies we may consider. The right tools depend on your project requirements.</p>
    </Section>
  );
}

const NEEDS = [
  ["Business website", "WordPress · Framer · Webflow · Astro"],
  ["Digital product / SaaS", "React · Next.js · Node.js · Python · Laravel"],
  ["Ecommerce platform", "Shopify · WooCommerce · Headless Commerce"],
  ["Content-driven platform", "WordPress · Sanity · Strapi · Headless CMS"],
  ["AI application", "LLM integrations · Python · RAG · AI agents"],
  ["Business automation", "n8n · APIs · workflow orchestration"],
  ["Platform modernisation", "Assessment · integration · phased migration"],
  ["Social media growth", "Content planning · social media optimisation · analytics"],
  ["Brand & creative content", "Figma · Adobe Creative Cloud · Canva"],
  ["Video & motion content", "Video editing · motion graphics · AI-assisted production"],
  ["Digital advertising", "Google Ads · Meta Ads · LinkedIn Ads"],
  ["Marketing automation", "CRM integrations · email campaigns · automated workflows"],
];

const STEPS = [
  ["Understand", "Business goals, users, existing systems and requirements."],
  ["Architect", "System structure, data, integrations and scalability."],
  ["Evaluate", "Performance, security, cost, maintainability and ownership."],
  ["Build & Evolve", "Implement, validate and plan for future improvements."],
];

export function Selection() {
  return (
    <Section
      id="decisions"
      title="The Right Technology for <span class='highlight'>the Right Challenge.</span>"
      text="We consider what you’re building, how it needs to operate and where you want it to go before recommending an approach."
    >
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div>
          <CompareTable caption="Technology by business need" head={["Business need", "Potential approach"]} rows={NEEDS} />
          <p className="mt-3 text-sm text-muted">Examples only. Every recommendation is specific to the project.</p>
        </div>
        <div className={`h-fit p-6 sm:p-8 lg:sticky lg:top-28 ${CARD}`}>
          <h3 className="mb-6 text-xl!">How We Choose Technology</h3>
          <ol className="relative space-y-8 before:absolute before:bottom-8 before:left-6 before:top-6 before:w-px before:bg-primary/30">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="relative flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e7f1e3] font-display text-lg font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h4 className="card-title">{title}</h4>
                  <p className="card-description">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        <ActionButton slug="/contact">Discuss Your Requirements</ActionButton>
        <TextLink href="/process">Explore Our Delivery Model</TextLink>
      </div>
    </Section>
  );
}

export function Practice() {
  return (
    <Section
      id="projects"
      title="Technology Decisions. <span class='highlight'>Real-World Solutions.</span>"
      text="See how purposeful technology choices translate into digital experiences and real client projects."
    >
      <WorkCards
        items={[
          { image: "/portfolio/showcase/big-bang.webp", alt: "Big Bang website pages", label: "Big Bang", title: "Turning Big Bang’s Website Into a Platform for Growth", text: "Website transformation focused on performance, service discoverability and a clearer customer journey.", tags: ["WordPress", "Cloudflare", "Google Analytics 4"], href: "/case-studies/bigbang", cta: "Read Case Study" },
          { image: "/portfolio/showcase/kpi-digital.webp", alt: "KPI Digital website on three phones", label: "KPI Digital", title: "Building a Data-Driven Digital Experience for KPI Digital", text: "A digital platform that communicates complex AI and data analytics capabilities more clearly.", tags: ["WordPress", "Digital Experience"], href: "/case-studies", cta: "Explore Case Studies" },
        ]}
      />
      <div className="mt-9 text-center">
        <ActionButton slug="/case-studies" variant="secondary">Explore All Case Studies</ActionButton>
      </div>
    </Section>
  );
}

export function Standards() {
  return (
    <Section
      id="standards"
      tone="soft"
      title="Beyond the <span class='highlight'>Technology Stack.</span>"
      text="Engineering quality is about more than tools. We consider how products perform, remain reliable and evolve beyond launch."
    >
      <CardGrid
        cols={3}
        row
        items={[
          { icon: ShieldCheck, title: "Security & Privacy", text: "Access controls and responsible data handling." },
          { icon: Gauge, title: "Performance", text: "Responsive, dependable experiences." },
          { icon: Accessibility, title: "Accessibility", text: "Inclusive, usable experiences." },
          { icon: SquareCheckBig, title: "Quality Assurance", text: "Testing, code review and validation." },
          { icon: FileCheck, title: "Documentation & Maintenance", text: "Clear handovers and ongoing evolution." },
          { icon: Plug, title: "Compatibility", text: "Consider existing systems and future integrations." },
        ]}
      />
      <p className="mt-9 text-center font-display text-xl font-bold text-primary">We ask before we build. We stay after we deliver.</p>
    </Section>
  );
}
