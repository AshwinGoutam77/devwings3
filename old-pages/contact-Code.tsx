import Link from "next/link";
import { ChevronRight, ClipboardList, Clock, MailCheck, MailOpen, MapPin, MessageCircle, MessagesSquare, Phone, Route, type LucideIcon } from "lucide-react";
import Container from "../components/Container";
import FAQSection from "../components/FAQSection";
import Footer from "../components/Footer";
import Heading from "../components/Heading";
import JsonLd from "../components/JsonLd";
import { CARD, IconBox, Section, Timeline } from "../components/sections";
import { ActionButton } from "../components/ui/Button";
import ProfessionalServiceSchema from "@/utils/ProfessionalServiceSchema";
import { generateFAQSchema, generateGraphSchema } from "@/utils/schema.utils";
import ContactForm from "./ContactForm";
import ContactHero from "./ContactHero";

const WAYS: { icon: LucideIcon; label: string; value: string; href: string; external?: boolean }[] = [
  { icon: MailOpen, label: "Email us", value: "info@devwings.com", href: "mailto:info@devwings.com" },
  { icon: Phone, label: "Call us", value: "+91 861 941 0788", href: "tel:+918619410788" },
  { icon: MessageCircle, label: "Chat on WhatsApp", value: "Start a conversation", href: "https://wa.me/918619410788", external: true },
  { icon: MapPin, label: "Visit our office", value: "366 Nemi Nagar, 200 Feet Bypass Road, Behind Sanskar Hotel, Jaipur, Rajasthan 302021, India", href: "https://www.google.com/maps/search/?api=1&query=366+Nemi+Nagar%2C+200+Feet+Bypass+Road%2C+Jaipur+302021", external: true },
];

const FAQS = [
  { question: "Do I need a detailed project brief before contacting Devwings?", answer: "No. A short overview of your idea, business challenge or requirements is enough to get started. We'll help you explore the details during our initial conversation." },
  { question: "Can you work with our existing platform or development team?", answer: "Yes. We can collaborate with internal teams, improve existing platforms or take ownership of defined project requirements. The right engagement depends on your current setup, requirements and goals." },
  { question: "What if we're not sure what we need yet?", answer: "That's completely fine. Tell us about the problem you're trying to solve or what you'd like to achieve. We'll help you explore the possible approaches." },
  { question: "How quickly can I expect a response?", answer: "We aim to respond within one business day. Enquiries received outside our working hours are reviewed on the next working day. You can also reach us directly by phone or WhatsApp." },
  { question: "Is the first conversation free?", answer: "Yes. The initial conversation is an opportunity to understand your requirements, discuss possibilities and determine whether we're the right fit." },
  { question: "Do you work with businesses outside India?", answer: "Yes. Devwings works with businesses and teams internationally, using remote collaboration, clear communication and planned delivery processes to support projects across locations." },
];

export default function Code() {
  return (
    <main>
      <JsonLd data={generateGraphSchema([generateFAQSchema(FAQS)])} />
      <ProfessionalServiceSchema />
      <ContactHero
        label="Contact Devwings"
        title={<>Let&apos;s Talk About What <span className="highlight">You&apos;re Building.</span></>}
        description="Have a product in mind, an existing platform to improve, or a business challenge to solve? Tell us what you're working on, and we'll help you identify the right way forward."
      />

      <section id="start" className="section-gap scroll-mt-20 bg-white">
        <Container>
          <div className="max-w-3xl">
            <Heading
              centerHeading={false}
              heading="Start the <span class='highlight'>Conversation</span>"
              subheading="Tell us a little about what you're planning, what you'd like to improve, or where you need help. You don't need a complete project brief to get started."
            />
          </div>
          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="lg:sticky lg:top-28"><ContactForm /></div>

            <div className={`p-6 sm:p-7 ${CARD}`}>
              <h3 className="card-title">Get in Touch Directly</h3>
              <p className="card-description mb-3">Prefer another way to reach us? Choose whichever works best for you.</p>
              <ul>
                {WAYS.map((w) => (
                  <li key={w.label} className="border-b border-gray-200 py-1.5">
                    <a href={w.href} {...(w.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group -mx-3 flex items-center gap-4 rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-hero">
                      <IconBox icon={w.icon} className="transition-colors duration-200 group-hover:bg-primary group-hover:text-white" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-muted">{w.label}</span>
                        <span className="block font-semibold leading-snug text-ink transition-colors group-hover:text-primary">{w.value}</span>
                      </span>
                      <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-200 group-hover:translate-x-1">
                        <ChevronRight className="h-4 w-4" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-5 h-44 overflow-hidden rounded-xl bg-surface">
                <iframe
                  src="https://maps.google.com/maps?q=366+Nemi+Nagar,+200+Feet+Bypass+Road,+Jaipur+302021&z=16&output=embed"
                  title="Devwings office on Google Maps"
                  className="block h-full w-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-5 flex items-center gap-4">
                <IconBox icon={Clock} />
                <div>
                  <p className="text-sm text-muted">Working hours</p>
                  <p className="font-semibold leading-snug text-ink">Monday to Friday, 09:30 AM – 6:30 PM (IST)</p>
                </div>
              </div>
              <p className="mt-5 border-t border-gray-200 pt-4 text-[15px] text-body">
                Looking for career opportunities? <Link href="/careers" className="font-semibold text-primary underline underline-offset-4">Explore Careers</Link>
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-5 rounded-2xl bg-hero p-6 md:flex-row md:items-center md:justify-between sm:px-8">
            <div className="flex items-center gap-4">
              <IconBox icon={ClipboardList} className="bg-white!" />
              <div>
                <h3 className="card-title mb-0!">Already Have a Defined Project?</h3>
                <p className="card-description">Share your requirements, scope and timeline for a more detailed project assessment.</p>
              </div>
            </div>
            <ActionButton slug="/estimate" className="w-fit shrink-0">Request a Project Assessment</ActionButton>
          </div>
        </Container>
      </section>

      <Section
        tone="soft"
        title="Here's What <span class='highlight'>Happens Next</span>"
        text="A straightforward process to understand your requirements and identify the right direction."
      >
        <Timeline
          items={[
            { icon: MailCheck, title: "We Review Your Enquiry", text: "Our team reviews your message to understand what you're looking to build, improve or solve." },
            { icon: MessagesSquare, title: "We Start a Conversation", text: "We get in touch to understand your goals, requirements and priorities." },
            { icon: Route, title: "We Define the Next Steps", text: "Together, we identify a suitable approach and the best way forward." },
          ]}
        />
      </Section>

      <FAQSection
        title="Frequently Asked <span class='highlight'>Questions</span>"
        subheading="A few things you might want to know before starting a conversation with Devwings."
        faqs={FAQS}
      />
      <Footer />
    </main>
  );
}
