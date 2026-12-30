import { Quote, Star } from "lucide-react";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import Herosection from "../components/Herosection";
import { BridgeBanner, CARD, CARD_HOVER, IconBox, LogoStrip, Section } from "../components/sections";
import StrategicReviewCTA from "../components/StrategicReviewCTA";

interface Testimonial {
  id: number;
  badge: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  location: string;
}
const testimonialsData: Testimonial[] = [
  {
    id: 1,
    badge: "Product Engineering",
    quote: "The assessment phase identified technical considerations that would have become expensive later in the project. Having that clarity early helped us make better decisions before development began.",
    author: "David K.",
    role: "Head of Product",
    company: "SaaS Platform",
    location: "Canada",
  },
  {
    id: 2,
    badge: "SEO & Performance Growth",
    quote: "The engagement brought much-needed structure to both SEO and website performance. Priorities became clearer, execution became faster, and the improvements continued well beyond the initial delivery.",
    author: "Sarah M.",
    role: "Growth Strategist",
    company: "Ecommerce Brand",
    location: "UAE",
  },
  {
    id: 3,
    badge: "White-Label Partnership",
    quote: "Working with Devwings felt like extending our own team. Communication remained clear throughout delivery, and projects were completed with the consistency our clients expected.",
    author: "James R.",
    role: "Managing Director",
    company: "Digital Agency",
    location: "United Kingdom",
  },
  {
    id: 4,
    badge: "AI & Automation",
    quote: "Several repetitive internal processes were streamlined through automation, reducing manual effort, and creating more time for higher-value work across the team.",
    author: "Michael T.",
    role: "Operations Director",
    company: "Enterprise Services Company",
    location: "USA",
  },
  {
    id: 5,
    badge: "Digital Experience",
    quote: "The user journey improvements created a much smoother experience for visitors and simplified how users moved through key actions across the platform.",
    author: "Priya S.",
    role: "Marketing Lead",
    company: "Healthcare Organization",
    location: "Australia",
  },
  {
    id: 6,
    badge: "SEO & Performance Growth",
    quote: "The combination of technical improvements and growth-focused recommendations created a stronger foundation for long-term organic visibility.",
    author: "Emily W.",
    role: "Head of Growth",
    company: "Education Platform",
    location: "Singapore",
  },
];

const FAQS = [
  { question: "Do you work with international clients?", answer: "Yes. We work with clients across countries and time zones, with clear communication and agreed meeting times throughout the project." },
  { question: "Can you work alongside our in-house team or agency?", answer: "Yes. We can join as an extension of your team, support your agency as a white-label partner, or take ownership of a complete project." },
  { question: "How do you keep clients updated during a project?", answer: "Every project has agreed milestones, regular progress reviews and a clear point of contact, so you always know what is done and what comes next." },
  { question: "What happens after launch?", answer: "We can continue with maintenance, performance improvements and new features. The level of support is agreed around what your platform needs." },
  { question: "Can I see examples of your work?", answer: "Yes. Our portfolio and case studies show websites and platforms we have designed, built and improved for real clients." },
];

export default function Code() {
  return (
    <>
      <Herosection
        label="Client Testimonials"
        title="What Clients Say About <span class='highlight'>Working With Devwings</span>"
        description="Hear from the founders, business leaders and teams we've partnered with to build digital products, improve existing platforms and support long-term growth."
        primaryButton={{ text: "Explore Client Experiences", slug: "#experiences" }}
      />

      <Section
        id="experiences"
        title="Client <span class='highlight'>Experiences</span>"
        text="Feedback from founders, business teams and agency partners across digital product development, engineering, growth and collaboration."
      >
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonialsData.map((t) => (
            <li key={t.id} className={`flex flex-col p-6 lg:p-7 ${CARD} ${CARD_HOVER}`}>
              <div className="flex items-start justify-between gap-3">
                <IconBox icon={Quote} />
                <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-sm font-semibold text-primary">{t.badge}</span>
              </div>
              <div role="img" aria-label="5 out of 5 stars" className="mt-5 flex gap-1 text-[#e0a100]">
                {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-4 w-4 fill-current" aria-hidden="true" />)}
              </div>
              <blockquote className="mb-6 mt-3 text-body">“{t.quote}”</blockquote>
              <div className="mt-auto flex items-center gap-4 border-t border-gray-200 pt-5">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ink font-display font-bold text-lime-bg">
                  {t.author.split(" ").map((w) => w[0]).join("")}
                </span>
                <div>
                  <h3 className="text-base! font-bold text-ink">{t.author}</h3>
                  <p className="text-sm text-body">{t.role}</p>
                  <p className="text-sm text-muted">{t.company}, {t.location}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <BridgeBanner
            title="Explore the Work <span class='highlight'>Behind the Words.</span>"
            text="Discover the business challenges, engineering decisions and outcomes behind selected Devwings projects."
            href="/case-studies"
            cta="Explore Our Case Studies"
          />
        </div>
      </Section>

      <Section
        tone="soft"
        title="Teams We've <span class='highlight'>Built For</span>"
        text="Clients whose platforms we designed, built or grew. Not all of them appear in the quotes above."
      >
        <LogoStrip title="" />
      </Section>

      <FAQSection
        title="Questions About <span class='highlight'>Working With Us</span>"
        subheading="What new clients usually ask before we begin a project together."
        faqs={FAQS}
      />

      <StrategicReviewCTA
        headingHtml="Looking for a Team <span class='highlight'>You Can Build With?</span>"
        subheading="Whether you need a digital product, a better website or a technology partner for long-term growth, let's talk about what you're planning."
        primaryButton={{ label: "Start a Conversation", href: "/contact" }}
        secondaryButton={{ label: "View Portfolio", href: "/portfolio" }}
      />
      <Footer />
    </>
  );
}
