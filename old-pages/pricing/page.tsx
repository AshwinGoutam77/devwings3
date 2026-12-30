import type { Metadata } from "next";
import { ArrowUpRight, Boxes, CalendarRange, ClipboardCheck, Clock3, Database, FileText, Layers, ListChecks, Plug, ReceiptText, Scissors, Target, Users } from "lucide-react";
import Container from "@/app/components/Container";
import FAQSection from "@/app/components/FAQSection";
import Footer from "@/app/components/Footer";
import InlineCTA from "@/app/components/InlineCTA";
import JsonLd from "@/app/components/JsonLd";
import ServicesHero from "@/app/components/ServicesHero";
import StrategicReviewCTA from "@/app/components/StrategicReviewCTA";
import { CARD, CARD_HOVER, CardGrid, CheckList, CompareTable, IconBox, Section } from "@/app/components/sections";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";
import { pageMeta } from "@/utils/pageMeta";

export const metadata: Metadata = pageMeta(
  "/pricing",
  "Web & Software Development Pricing Guide | Devwings",
  "Devwings works from $60 per hour. See what makes a project cost more or less, compare fixed scope, hourly and ongoing work, and learn how to read any quote.",
);

const HOURS: [string, string, number][] = [
  ["20 hours", "$1,200", 12],
  ["80 hours", "$4,800", 30],
  ["200 hours", "$12,000", 58],
  ["400 hours", "$24,000", 100],
];

const MODELS = [
  { icon: Target, title: "Fixed scope", lead: "You know what you want.", text: "We agree on a written list of what will be delivered, then on the price. Anything new is estimated as a change.", points: ["Websites and redesigns", "A first version with a firm feature list", "Audits and migrations"], note: "Weak spot: changing your mind means paperwork." },
  { icon: Clock3, title: "Hourly", lead: "You will learn as you go.", text: "You pay for the time used, from $60 per hour. Priorities can move from week to week, and we can agree on a limit.", points: ["Project recovery", "Software with open questions", "Improvements to a live product"], note: "Weak spot: somebody on your side must watch priorities." },
  { icon: CalendarRange, title: "Ongoing", lead: "The work does not end.", text: "An agreed amount of time every month for care, growth or new features, with people who already know your system.", points: ["Maintenance and support", "SEO and content", "Extra hands for your team"], note: "Weak spot: poor value if you have little to do." },
];

const FAQS = [
  { question: "Why do you say “from” $60 per hour?", answer: "Because it is a starting rate. The final rate depends on the skills your project needs and how the work is set up. You see it in writing before you decide." },
  { question: "Can you give a price after one call?", answer: "A rough range, sometimes. A real estimate needs the page list, the main features and the systems involved. If somebody gives you an exact price without asking questions, ask what they have assumed." },
  { question: "What costs come on top of your work?", answer: "Things you pay to other companies: domain, hosting, paid plugins, app store accounts, stock photos, SMS or AI usage. We list the ones we expect in the estimate." },
  { question: "What happens if a project takes longer than estimated?", answer: "With a fixed scope, the agreed list has an agreed price, and new requests are estimated separately. With hourly work, we tell you when a task is growing, so you can continue, cut it or stop." },
  { question: "How do payments work?", answer: "The schedule is agreed before we start and written in the proposal. Larger projects are easier for both sides when they are paid in stages." },
  { question: "Can we start with something small?", answer: "Yes. A review, a prototype or one repair is a good way to see how we work before you trust us with more." },
];

export default function PricingPage() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <ServicesHero
        eyebrow="Pricing Guide"
        visual={
          <div className={`mx-auto w-full max-w-[480px] p-6 text-left sm:p-8 ${CARD}`}>
            <p className="text-muted">Starting rate</p>
            <p className="mt-1 font-display text-5xl font-extrabold tracking-tight text-ink sm:text-6xl">$60 <span className="text-xl font-bold text-primary">per hour</span></p>
            <ul className="mt-7 space-y-4" aria-label="Cost at the starting rate">
              {HOURS.map(([h, cost, w]) => (
                <li key={h}>
                  <div className="mb-1.5 flex justify-between text-[15px]"><span className="text-body">{h}</span><span className="font-bold text-ink">{cost}</span></div>
                  <div aria-hidden="true" className="h-2.5 rounded-full bg-primary/10"><div className="h-full rounded-full bg-primary" style={{ width: `${w}%` }} /></div>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-gray-200 pt-4 text-sm text-muted">Simple maths at the starting rate, in US dollars. These are not packages or quotes.</p>
          </div>
        }
        titleMain="What Will It Cost?"
        titleHighlight="Let's Work It Out."
        description="We charge from $60 per hour. The harder question is how many hours, so this page shows what adds them, what removes them and how to compare our quote with anyone else's."
        primaryCtaText="Request an Estimate"
        primaryCtaHref="/estimate"
        bgColorClass="bg-hero"
      />

      <Section title="What Makes the <span class='highlight'>Number Go Up</span>" text="Two websites with ten pages each can differ a lot in price. These are the usual reasons.">
        <CardGrid
          items={[
            { icon: Users, title: "Types of user", text: "A visitor, a customer and an administrator each need their own screens, rules and testing." },
            { icon: Plug, title: "Other systems", text: "Every connection to a CRM, payment or stock tool has its own limits and its own surprises." },
            { icon: Database, title: "Old data", text: "Moving clean records is quick. Moving ten years of duplicates and missing fields is a project in itself." },
            { icon: FileText, title: "Missing content", text: "If copy and photos do not exist, somebody has to make them. That is time as well." },
            { icon: Layers, title: "Custom design", text: "A good theme is quicker. Unique layouts and motion cost more, and some brands need them." },
            { icon: ListChecks, title: "Slow decisions", text: "Five people giving feedback at different times can cost more than a new feature." },
          ]}
        />
      </Section>

      <Section id="ways-to-work" tone="soft" title="Three Ways to <span class='highlight'>Work Together.</span>" text="No model is better than the others. The right one depends on how much you already know.">
        <ul className="grid gap-5 lg:grid-cols-3">
          {MODELS.map((m) => (
            <li key={m.title} className={`flex flex-col p-6 lg:p-7 ${CARD} ${CARD_HOVER}`}>
              <div className="mb-4 flex items-center gap-4"><IconBox icon={m.icon} /><h3 className="card-title mb-0!">{m.title}</h3></div>
              <p className="font-display text-xl font-bold text-ink">{m.lead}</p>
              <p className="card-description mt-2!">{m.text}</p>
              <CheckList items={m.points} className="mt-5" />
              <div className="mt-auto pt-6"><p className="border-t border-gray-200 pt-4 text-[15px] text-body">{m.note}</p></div>
            </li>
          ))}
        </ul>
        <InlineCTA className="mt-8" icon={ArrowUpRight} title="Still open?" text="Begin with a small fixed review and choose after it. You can change the model when the work changes." label="Ask Which Fits" />
      </Section>

      <Section title="Pay for Less. <span class='highlight'>Here Is How.</span>" text="We would rather do a smaller project well. These four habits lower the bill more than any discount.">
        <CardGrid
          cols={2}
          row
          items={[
            { icon: Scissors, title: "Cut the list before you send it", text: "Mark each feature as “needed on day one” or “later”. The second list is usually longer." },
            { icon: FileText, title: "Get your content ready early", text: "Text, photos, prices and logins collected at the start save many small delays." },
            { icon: Users, title: "Name one decision maker", text: "Collect opinions inside your company, then send one answer." },
            { icon: Boxes, title: "Use what already exists", text: "Payments, email and bookings have good ready tools. Pay for custom work only where you are different." },
          ]}
        />
      </Section>

      <Section tone="soft" title="How to Read <span class='highlight'>Any Quote</span>" text="Including ours. A low number can simply mean that something is missing.">
        <div className="mx-auto max-w-5xl">
          <CompareTable
            caption="Questions to ask about a development quote"
            head={["Ask this", "A clear answer sounds like", "Be careful if you hear"]}
            rows={[
              ["What is not included?", "A written list: content, hosting, licences, support.", "“Everything is included.”"],
              ["What happens when we change something?", "A small estimate first, then your approval.", "“We will see when it comes up.”"],
              ["Who tests it, and on what?", "Named devices, browsers and the main user tasks.", "“You can test it at the end.”"],
              ["Who owns the code and accounts?", "You do after payment, and it is in the contract.", "“We keep it all safe for you.”"],
              ["What will it cost after launch?", "Hosting, licences and care, with rough amounts.", "“Nothing. Websites run by themselves.”"],
            ]}
          />
        </div>
      </Section>

      <section className="section-gap bg-white">
        <Container>
          <div className="grid items-center gap-8 rounded-2xl bg-ink p-7 text-white sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
            <div>
              <h2 className="text-[clamp(1.7rem,2.6vw,2.4rem)]! font-bold text-white!">What Your Estimate <span className="text-lime-bg">Will Show</span></h2>
              <p className="mt-3 text-white/90">You should be able to hand it to a colleague who missed the call, and they should understand it.</p>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {([[ListChecks, "The work, part by part"], [ReceiptText, "The rate and the expected hours"], [ClipboardCheck, "What we assumed and left out"], [CalendarRange, "The order of work and your tasks"]] as const).map(([Icon, t]) => (
                <li key={t} className="flex items-center gap-4 rounded-xl bg-white/10 p-4"><IconBox icon={Icon} dark /><span className="font-semibold">{t}</span></li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <div className="bg-surface">
        <FAQSection title="Money Questions, <span class='highlight'>Answered</span>" subheading="Ask anything that is missing here. Nobody at Devwings minds talking about cost." faqs={FAQS} />
      </div>
      <StrategicReviewCTA tone="white"
        headingHtml="Have a Budget <span class='highlight'>in Mind?</span>"
        subheading="Tell us what it is. We will say what it can buy, what it cannot, and what we would do first."
        primaryButton={{ label: "Request an Estimate", href: "/estimate" }}
        secondaryButton={{ label: "Talk to Us", href: "/contact" }}
      />
      <Footer />
    </main>
  );
}
