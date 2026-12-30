import type { Metadata } from "next";
import { ArrowUpRight, Bot, Clock3, Code2, Lightbulb, MonitorSmartphone, RefreshCw, Search, SearchCheck, TrendingUp, UserX } from "lucide-react";
import CaseStudyCarousel from "@/app/components/CaseStudyCarousel";
import Container from "@/app/components/Container";
import FAQSection from "@/app/components/FAQSection";
import Footer from "@/app/components/Footer";
import HeroMockup from "@/app/components/HeroMockups";
import InlineCTA from "@/app/components/InlineCTA";
import JsonLd from "@/app/components/JsonLd";
import ServicesHero from "@/app/components/ServicesHero";
import StrategicReviewCTA from "@/app/components/StrategicReviewCTA";
import { BridgeBanner, CARD, CardGrid, CompareTable, IconBox, Section, TextLink } from "@/app/components/sections";
import { workSlides } from "@/app/portfolio/slides";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";
import { pageMeta } from "@/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "/services",
  "Software, Website, SEO & AI Services | Devwings",
  "Not sure which service you need? Start with your situation: a new idea, a tired website, a stuck project or too much manual work. See every Devwings service in one place.",
);

const SITUATIONS = [
  { icon: Lightbulb, title: "“I have an idea and no product”", text: "Decide what version one must prove, then build only that.", href: "/services/mvp-development", cta: "MVP & SaaS Development" },
  { icon: MonitorSmartphone, title: "“Our website does not bring enquiries”", text: "Clear pages for real buyers, with an editor your team can use.", href: "/services/websites", cta: "Website Development" },
  { icon: RefreshCw, title: "“The site is old, but it ranks well”", text: "A new design that keeps the pages and the traffic you earned.", href: "/services/website-redesign", cta: "Website Redesign" },
  { icon: UserX, title: "“Our developer disappeared”", text: "We recover access, review the code and tell you what can be saved.", href: "/services/project-recovery", cta: "Project Recovery" },
  { icon: Clock3, title: "“We copy data between systems all day”", text: "Connect the tools and let people check results, not type them.", href: "/services/ai-agents", cta: "AI Agents & Automation" },
  { icon: SearchCheck, title: "“Nobody finds us on Google”", text: "Repair the site, then publish pages that answer real searches.", href: "/services/seo-ai-search", cta: "SEO & AI Search" },
];

const GROUPS = [
  {
    icon: Code2, title: "Build software", text: "For products and tools with logins, data and rules.", main: ["/product-engineering", "Product Engineering"],
    links: [["/services/custom-software", "Custom Software Development"], ["/services/mobile-apps", "Mobile App Development"], ["/services/mvp-development", "MVP & SaaS Development"], ["/services/project-recovery", "Project Recovery & Takeover"]],
  },
  {
    icon: MonitorSmartphone, title: "Build websites and stores", text: "For companies that sell, explain or take orders online.", main: ["/digital-experience", "Digital Experience"],
    links: [["/services/websites", "Website Design & Development"], ["/services/ecommerce", "Ecommerce Development"], ["/services/website-redesign", "Website Redesign & Migration"], ["/services/maintenance-support", "Maintenance & Support"]],
  },
  {
    icon: TrendingUp, title: "Get found", text: "For good businesses that too few people can find.", main: ["/seo-performance-growth", "SEO & Performance Growth"],
    links: [["/services/seo-ai-search", "SEO & AI Search"]],
  },
  {
    icon: Bot, title: "Save time", text: "For teams who lose hours to copying, sorting and chasing.", main: ["/ai-automation", "AI & Automation"],
    links: [["/services/ai-agents", "AI Agents & Automation"]],
  },
];

const FAQS = [
  { question: "We are not sure which service we need. What should we do?", answer: "Describe the problem and skip the service name. Something like “customers call because they cannot find our prices” helps us more than “we need a redesign”. We will suggest where to begin." },
  { question: "Can one project use several services?", answer: "Yes, most do. A new website usually needs some SEO, and a custom system often includes automation. You get one plan and one contact, and the parts are estimated separately." },
  { question: "What does it cost to work with you?", answer: "Work starts from $60 per hour. Our pricing guide shows what changes the number of hours and the three ways we can set up a project." },
  { question: "Can you join our existing team?", answer: "Yes. We can take one clear piece of work, or work next to your developers and follow your tools and routines." },
  { question: "Which countries do you work with?", answer: "Our team is based in Jaipur, India. We work with clients in India, the USA, the UK, Canada, Australia, the UAE, Germany, Singapore, the Netherlands, Saudi Arabia and Switzerland." },
  { question: "Is there work you do not take?", answer: "Yes. If a project is outside what we do well, or a ready product would serve you better, we tell you early." },
];

const SLIDES = workSlides([
  { name: "Big Bang", category: "Website Redesign", heading: "A Wide Service List, Made Easy to Read", text: "We regrouped Big Bang's services around what visitors look for and rebuilt the site on WordPress.", tags: ["WordPress", "UX/UI Design", "Technical SEO"] },
  { name: "Pip Pip Yalah", category: "Booking Platform", heading: "Booking a Seat in a Stranger's Car", text: "Web development and booking experience for a ride-sharing service in Morocco.", tags: ["Web Development", "Booking"] },
  { name: "World Caregivers", category: "Two-Sided Platform", heading: "Where Families and Caregivers Meet", text: "One platform with separate paths for the people who offer care and the people who need it.", tags: ["Website Development", "Digital Experience"] },
]);

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <ServicesHero
        eyebrow="Our Services"
        visual={<HeroMockup kind="product" />}
        titleMain="Tell Us the Problem."
        titleHighlight="We'll Name the Service."
        description="Software, websites, search and automation from one team in Jaipur. You do not need to know the right technical word. Find the sentence that sounds like you and start there."
        primaryCtaText="Discuss Your Project"
        bgColorClass="bg-hero"
      />

      <Section title="Which One <span class='highlight'>Sounds Like You?</span>" text="Six common situations, each with the page that deals with it.">
        <CardGrid items={SITUATIONS} />
        <InlineCTA className="mt-8" icon={ArrowUpRight} title="None of these?" text="Write the problem in your own words. A few honest lines are better than a formal brief." label="Discuss Your Project" />
      </Section>

      <Section tone="soft" title="All Services, <span class='highlight'>by What They Do.</span>" text="Each group has a main page, plus pages that go deeper into one type of work.">
        <ul className="grid gap-5 md:grid-cols-2">
          {GROUPS.map((g) => (
            <li key={g.title} className={`flex flex-col p-6 sm:p-7 ${CARD}`}>
              <div className="flex items-center gap-4"><IconBox icon={g.icon} /><h3 className="card-title mb-0!">{g.title}</h3></div>
              <p className="card-description mt-4!">{g.text}</p>
              <ul className="mt-4 divide-y divide-gray-200 border-t border-gray-200">
                {g.links.map(([href, label]) => (
                  <li key={href}><TextLink href={href} className="w-full! justify-between py-3 text-ink! hover:text-primary!">{label}</TextLink></li>
                ))}
              </ul>
              <div className="mt-auto pt-5"><TextLink href={g.main[0]}>See all of {g.main[1]}</TextLink></div>
            </li>
          ))}
        </ul>
      </Section>

      <CaseStudyCarousel caseStudiesData={SLIDES} bgcolor="bg-white" heading="What It Looks Like <span class='highlight'>When It Is Done.</span>" subheading="Three client projects. All of them are online, so you can check our work yourself." />

      <Section tone="soft" title="Easy to <span class='highlight'>Mix Up</span>" text="Some of our services sound alike. This is how to tell them apart.">
        <div className="mx-auto max-w-5xl">
          <CompareTable
            caption="How similar services differ"
            head={["If you are choosing between", "Take the first when", "Take the second when"]}
            rows={[
              ["Website or custom software", "People come to read, compare and contact you.", "People log in and get work done."],
              ["New website or redesign", "There is nothing online worth keeping.", "Some pages already bring visitors or enquiries."],
              ["MVP or custom software", "You want to sell the product to others.", "Your own team will use it."],
              ["Maintenance or project recovery", "The site works and needs regular care.", "It is broken, unfinished or you are locked out."],
              ["Automation or an AI agent", "The steps are the same every time.", "Each case is different and a person can check the result."],
            ]}
          />
        </div>
      </Section>

      <section className="section-gap bg-white">
        <Container>
          <BridgeBanner title="Wondering About <span class='highlight'>the Cost?</span>" text="Our rate starts from $60 per hour. The pricing guide explains what makes a project bigger or smaller, and how to keep it small." href="/pricing" cta="Read the Pricing Guide" />
        </Container>
      </section>

      <div className="bg-surface">
        <FAQSection title="Choosing a <span class='highlight'>Service</span>" subheading="Quick answers before you write to us." faqs={FAQS} />
      </div>
      <StrategicReviewCTA tone="white"
        headingHtml="Start With What <span class='highlight'>Annoys You Most.</span>"
        subheading="That is usually where the money is being lost. Tell us about it and we will reply within 24 hours."
        primaryButton={{ label: "Discuss Your Project", href: "/contact" }}
        secondaryButton={{ label: "Get Your Estimate", href: "/estimate" }}
      />
      <Footer />
    </main>
  );
}
