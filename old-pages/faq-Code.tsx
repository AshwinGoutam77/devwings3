"use client";
import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Plus, Minus, Sparkles, Layers, Workflow, Code2, BookOpen, BookCheck, Handshake, CalendarClock, ArrowRight } from "lucide-react";
import Herosection from '../components/Herosection';
import Container from '../components/Container';
import Footer from '../components/Footer';
import StrategicReviewCTA from '../components/StrategicReviewCTA';
import { CustomSelect } from '../components/custom-select';
import Link from 'next/link';
import Heading from '../components/Heading';

// --- TYPES ---
interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQSectionData {
  id: string;
  title: string;
  navLabel: string;
  icon: React.ReactNode;
  items: FAQItem[];
}

interface ResourceCard {
  title: string;
  description: string;
  link: string;
  icon: React.ReactNode;
  ctaText: string;
  image: string;
}

// --- DATA DEFINITION ---
const FAQ_SECTIONS: FAQSectionData[] = [
  {
    id: 'sec-02',
    title: 'About Working With Devwings',
    navLabel: 'About working with Devwings',
    icon: <Handshake className="w-5 h-5" />,
    items: [
      {
        id: 'sec-02-q1',
        question: 'Do you work as an extension of internal teams or only on projects?',
        answer: 'Both. Some organizations engage Devwings as an extension of their engineering, product, marketing, or operations teams, while others rely on us to take ownership of specific products, platforms, or strategic initiatives from planning through delivery.'
      },
      {
        id: 'sec-02-q2',
        question: 'Can you integrate with existing teams and processes?',
        answer: 'Yes. Engagements are designed to fit into existing workflows, tools, and communication structures whenever possible. The goal is to strengthen execution without disrupting systems that are already working effectively.'
      },
      {
        id: 'sec-02-q3',
        question: 'Do you support confidential or white-label engagements?',
        answer: "Yes. Confidential and white-label partnerships are common. Non-disclosure agreements can be signed before discovery discussions begin, and delivery can operate entirely under a client's brand when required."
      },
      {
        id: 'sec-02-q4',
        question: 'Do you work with startups or only established companies?',
        answer: 'Both. Early-stage founders often engage Devwings to validate ideas, build MVPs, or establish scalable technical foundations. Established businesses typically engage us to improve existing platforms, accelerate growth, modernize systems, or implement AI and automation initiatives.'
      },
      {
        id: 'sec-02-q5',
        question: 'Do you work with international clients?',
        answer: 'Yes. Devwings works with clients across India, the USA, the UK, Canada, Australia, the UAE, Germany, Singapore, the Netherlands, Saudi Arabia and Switzerland. Communication and delivery processes are structured to support distributed teams and multiple time zones.'
      },
      {
        id: 'sec-02-q6',
        question: 'Do I need a complete specification before contacting you?',
        answer: 'No. Some clients arrive with detailed requirements, while others begin with a business challenge, opportunity, or early-stage idea. The discovery process helps clarify priorities, scope, risks, and next steps before major investment decisions are made.'
      },
      {
        id: 'sec-02-q7',
        question: 'Why do companies choose Devwings?',
        answer: 'Most clients come to Devwings when growth, complexity, or technical challenges begin exposing limitations in their current systems. The combination of Architecture-First planning, cross-functional expertise, and long-term partnership helps businesses move forward with greater clarity, reduced risk, and stronger long-term outcomes.'
      }
    ]
  },
  {
    id: 'sec-03',
    title: 'Architecture-first Delivery Model',
    navLabel: 'Architecture-first delivery model',
    icon: <Layers className="w-5 h-5" />,
    items: [
      {
        id: 'sec-03-q1',
        question: 'What is the Architecture-First Delivery Model?',
        answer: 'The Architecture-First Delivery Model is a structured approach that validates business goals, user journeys, system architecture, integrations, technical requirements, and operational constraints before execution begins. This reduces risk, improves planning accuracy, and creates stronger foundations for long-term growth.'
      },
      {
        id: 'sec-03-q2',
        question: 'Why is architecture important before development starts?',
        answer: 'Many costly project problems appear long before development begins. Early planning helps identify technical risks, process gaps, integration challenges, and scalability concerns before time and budget are committed.'
      },
      {
        id: 'sec-03-q3',
        question: 'Does Architecture-First delivery increase project timelines?',
        answer: 'No. While time is invested upfront in planning and validation, the approach typically reduces delays, rework, and unexpected costs later in the project. Most teams move faster because priorities, requirements, and success criteria are clear from the beginning.'
      },
      {
        id: 'sec-03-q4',
        question: 'Is Architecture-First only for software development?',
        answer: 'No. The same principles are applied across Product Engineering, Digital Experience, SEO and Performance Growth, AI implementation, automation, and business process improvement initiatives. Understanding systems before execution improves outcomes across every discipline.'
      }
    ]
  },
  {
    id: 'sec-04',
    title: 'Process And Collaboration',
    navLabel: 'Process and collaboration',
    icon: <Workflow className="w-5 h-5" />,
    items: [
      {
        id: 'sec-04-q1',
        question: 'How do engagements begin?',
        answer: 'Engagements begin with an Architecture-First discovery process where goals, requirements, challenges, constraints, and opportunities are reviewed. This creates a shared understanding before recommendations, timelines, or execution plans are developed.'
      },
      {
        id: 'sec-04-q2',
        question: 'Do you offer fixed-scope and ongoing engagements?',
        answer: 'Yes. Fixed-scope engagements are suitable for clearly defined outcomes and delivery milestones. Ongoing engagements are ideal for businesses that require continuous product development, optimization, SEO, AI implementation, automation, or long-term technical support.'
      },
      {
        id: 'sec-04-q3',
        question: 'Can we start small and scale later?',
        answer: 'Yes. Many successful partnerships begin with a focused assessment, MVP, audit, strategy engagement, or improvement initiative. As business needs evolve, the relationship can expand into larger delivery programs.'
      },
      {
        id: 'sec-04-q4',
        question: 'Who works on our project?',
        answer: 'Team composition depends on project requirements. Engagements may include strategists, solution architects, designers, engineers, QA specialists, SEO professionals, AI consultants, and project managers. Roles and responsibilities are defined before execution begins.'
      },
      {
        id: 'sec-04-q5',
        question: 'How do you communicate progress during delivery?',
        answer: 'Progress is communicated through regular updates, milestone reviews, documentation, and collaborative discussions. Reporting structures and communication frequency are aligned with project needs and stakeholder expectations.'
      },
      {
        id: 'sec-04-q6',
        question: 'What happens after delivery?',
        answer: 'Every engagement includes documentation, knowledge transfer, and a structured handoff process. Ongoing support, maintenance, optimization, and growth initiatives are available when continued collaboration creates value.'
      },
      {
        id: 'sec-04-q7',
        question: 'What happens if the engagement is not a good fit?',
        answer: 'Not every project is the right match. If requirements fall outside our expertise, delivery model, or capacity, honest feedback is provided and alternative recommendations are shared whenever possible.'
      }
    ]
  },
  {
    id: 'sec-05',
    title: 'Timelines And Investment',
    navLabel: 'Timelines and investment',
    icon: <CalendarClock className="w-5 h-5" />,
    items: [
      {
        id: 'sec-05-q1',
        question: 'What are typical project timelines?',
        answer: 'Timelines vary based on scope, complexity, integrations, and stakeholder involvement. Discovery and planning often take one to three weeks, while many product development engagements range from six to sixteen weeks. Larger transformation initiatives may require longer timelines.'
      },
      {
        id: 'sec-05-q2',
        question: 'How are project costs determined?',
        answer: 'Investment is based on project scope, complexity, technical requirements, integrations, delivery model, and business objectives. Clear estimates are provided after requirements have been reviewed and validated.'
      },
      {
        id: 'sec-05-q3',
        question: 'Can you provide a custom estimate before we begin?',
        answer: 'Yes. After understanding your goals and requirements, a custom estimate and recommended delivery approach can be prepared. This helps ensure expectations are aligned before any commitment is made.'
      }
    ]
  },
  {
    id: 'sec-06',
    title: 'Technical Scope',
    navLabel: 'Technical scope',
    icon: <Code2 className="w-5 h-5" />,
    items: [
      {
        id: 'sec-06-q1',
        question: 'What technologies do you work with?',
        answer: 'Projects are built using technologies that best support long-term business goals rather than short-term trends. Depending on requirements, engagements may involve modern web platforms, ecommerce systems, mobile applications, cloud infrastructure, AI services, automation tools, and custom integrations.'
      },
      {
        id: 'sec-06-q2',
        question: 'Can you improve existing platforms instead of rebuilding them?',
        answer: 'Yes. Existing systems are assessed to determine what should be retained, optimized, modernized, or replaced. Many platforms contain valuable components that can continue delivering value without requiring a complete rebuild.'
      },
      {
        id: 'sec-06-q3',
        question: 'Do you handle migrations and redesigns?',
        answer: 'Yes. Platform migrations, redesigns, modernization initiatives, and re-platforming projects are regularly supported. Planning focuses on minimizing disruption while protecting performance, functionality, and business continuity.'
      },
      {
        id: 'sec-06-q4',
        question: 'Can you work with platforms built by another agency or internal team?',
        answer: 'Yes. Existing codebases, systems, documentation, and infrastructure can be reviewed, improved, and scaled regardless of who originally built them.'
      },
      {
        id: 'sec-06-q5',
        question: 'Can you help validate a product idea before development?',
        answer: 'Yes. Discovery workshops, technical planning, architecture reviews, market validation, and MVP planning can help reduce risk before significant investment is made.'
      }
    ]
  },
  {
    id: 'sec-07',
    title: 'AI, Growth And Performance',
    navLabel: 'AI, growth and performance',
    icon: <Sparkles className="w-5 h-5" />,
    items: [
      {
        id: 'sec-07-q1',
        question: 'How do you use AI in projects?',
        answer: 'AI is used to automate repetitive work, improve decision-making, streamline operations, enhance customer experiences, and uncover insights that would otherwise require significant manual effort. Every implementation starts with a business problem rather than a technology trend.'
      },
      {
        id: 'sec-07-q2',
        question: 'Can AI be added to existing systems?',
        answer: 'Yes. Many organizations benefit from integrating AI into existing products, websites, workflows, and business operations without rebuilding their entire technology stack.'
      },
      {
        id: 'sec-07-q3',
        question: 'How do you decide whether AI is the right solution?',
        answer: 'Every opportunity is evaluated based on business goals, available data, operational requirements, complexity, and expected return on investment. AI is recommended only when it creates meaningful value.'
      },
      {
        id: 'sec-07-q4',
        question: 'Do you provide services beyond development?',
        answer: 'Yes. Engagements can include Digital Experience strategy, website optimization, SEO, conversion improvement, AI implementation, automation, performance growth initiatives, and long-term product support depending on business objectives.'
      },
      {
        id: 'sec-07-q5',
        question: 'How long does SEO take to show results?',
        answer: 'Technical improvements can often be identified and implemented within the first few weeks. Meaningful organic growth generally develops over several months as content, authority, and search visibility strengthen over time.'
      },
      {
        id: 'sec-07-q6',
        question: 'Do you provide SEO audits and growth strategies?',
        answer: 'Yes. Technical SEO, content strategy, performance optimization, conversion improvement, search visibility, and long-term organic growth planning can all be included depending on business objectives.'
      },
      {
        id: 'sec-07-q7',
        question: 'Do you focus only on rankings?',
        answer: 'No. Sustainable growth is measured through visibility, qualified traffic, conversions, engagement, lead quality, operational efficiency, and business outcomes rather than rankings alone.'
      },
      {
        id: 'sec-07-q8',
        question: 'How do you measure project success?',
        answer: 'Success looks different for every organization. Depending on the engagement, it may mean launching faster, improving platform performance, increasing qualified leads, reducing manual work, improving conversion rates, strengthening customer experiences, or creating a stronger foundation for future growth.'
      }
    ]
  }
];

const RESOURCE_CARDS: ResourceCard[] = [
  {
    title: 'How We Work',
    description: 'Understand our architecture-first approach to planning, collaboration, and delivery.',
    link: '/process',
    icon: <Layers className="w-5 h-5 text-primary" />,
    ctaText: 'Explore Our Process',
    image: '/images/expolore-process.webp',
  },
  {
    title: 'Our Services',
    description: 'Explore our engineering, design and digital growth capabilities.',
    link: '/product-engineering',
    icon: <Code2 className="w-5 h-5 text-primary" />,
    ctaText: 'Explore Services',
    image: '/images/expolore-services.webp',
  },
  {
    title: 'Case Studies',
    description: 'See how we’ve helped businesses solve challenges and build digital products.',
    link: '/case-studies',
    icon: <BookCheck className="w-5 h-5 text-primary" />,
    ctaText: 'View Case Studies',
    image: '/images/expolore-case-study.webp',
  },
  {
    title: 'Insights & Articles',
    description: 'Practical perspectives on technology, product development, and AI.',
    link: '/blog',
    icon: <BookOpen className="w-5 h-5 text-primary" />,
    ctaText: 'Read Insights',
    image: '/images/expolore-articles.webp',
  }
];

const SECTION_SELECT_OPTIONS = [
  { label: 'All Sections', value: 'all' },
  ...FAQ_SECTIONS.map((sec) => ({
    label: sec.title,
    value: sec.id,
  })),
];

const pluralize = (n: number) => `${n} ${n === 1 ? 'question' : 'questions'}`;

export default function DevwingsFAQ() {
  const [searchQuery, setSearchQuery] = useState('');

  // Only ONE section is shown at a time. The first section is active by default.
  // 'all' is an opt-in choice from the dropdown.
  const [activeSectionId, setActiveSectionId] = useState<string>(FAQ_SECTIONS[0].id);

  // Only one answer open at a time; first question of the active section opens by default.
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_SECTIONS[0].items[0].id);

  const toggleFaq = (faqId: string) => setOpenFaqId((prev) => (prev === faqId ? null : faqId));

  const isSearching = searchQuery.trim().length > 0;

  const visibleSections = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return FAQ_SECTIONS
      // While searching, look through every section; otherwise show only the active one.
      .filter((s) => query || activeSectionId === 'all' || s.id === activeSectionId)
      .map((section) => {
        const items = query
          ? section.items.filter(
            (i) =>
              i.question.toLowerCase().includes(query) ||
              i.answer.toLowerCase().includes(query)
          )
          : section.items;
        return items.length ? { ...section, items } : null;
      })
      .filter(Boolean) as FAQSectionData[];
  }, [searchQuery, activeSectionId]);

  const contentRef = useRef<HTMLDivElement>(null);

  const selectSection = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setSearchQuery('');
    const target = FAQ_SECTIONS.find((s) => s.id === sectionId);
    setOpenFaqId(target ? target.items[0]?.id ?? null : null);

    // Wait for the new section to render, then bring its top into view
    requestAnimationFrame(() => {
      const el = contentRef.current;
      if (!el) return;
      // Only scroll if the top of the FAQ area is already above/under the fixed header
      if (el.getBoundingClientRect().top < 100) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  return (
    <section>
      <Herosection
        IswhiteBb
        label="FAQ"
        title={
          <>
            Frequently Asked <span className="highlight">Questions</span>
          </>
        }
        description={
          <>
            Clear answers to the most common questions about working with Devwings,
            our <br className="xl:block hidden" /> process, technology, and
            engagement.
          </>
        }
        image="/images/faq-hero.webp"
        mobileImage="/images/faq-mobile-hero.webp"
        primaryButton={{
          text: "Book a Strategy Call",
          slug: "/contact",
        }}
        isTrustBar={false}
      />
      <div className="bg-white" ref={contentRef}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 section-gap">
            {/* Sidebar */}
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-28 h-fit space-y-3">
              <div className="px-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                Browse Sections
              </div>

              <nav className="space-y-2">
                {FAQ_SECTIONS.map((sec) => {
                  const isActive = activeSectionId === sec.id && !isSearching;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => selectSection(sec.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border border-l-4 p-3 text-left shadow-xs transition-all ${isActive
                        ? 'border-primary/30 border-l-primary bg-primary/10 text-slate-900 font-semibold'
                        : 'border-slate-200 border-l-slate-200 bg-white text-slate-700 hover:bg-hover hover:text-ink'
                        }`}
                    >
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-md ${isActive ? 'bg-primary/10 text-primary' : 'bg-primary/10 text-primary'
                          }`}
                      >
                        {sec.icon}
                      </span>
                      <span className="flex-1 self-center text-[15px] leading-snug">{sec.navLabel}</span>
                      {/* question count */}
                      <span
                        className={`grid h-7 min-w-7 shrink-0 place-items-center rounded-md px-1.5 text-xs font-semibold ${isActive ? 'bg-primary/15 text-primary' : 'bg-slate-100 text-slate-600'
                          }`}
                        aria-label={pluralize(sec.items.length)}
                      >
                        {sec.items.length}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Main */}
            <main className="lg:col-span-8 xl:col-span-9 space-y-5">
              {/* Search + section select */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-700" />
                  <input
                    type="text"
                    placeholder="Search questions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-[46px] w-full rounded-xl border border-gray-300 bg-white py-0 pl-11 pr-11 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-gray-500 focus:border-primary focus:ring-[3px] focus:ring-primary/15"
                    aria-label="Search questions"
                  />
                  {searchQuery && (
                    <button type="button" onClick={() => setSearchQuery('')} aria-label="Clear search" className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted hover:bg-hover hover:text-ink">
                      <X className="h-[18px] w-[18px]" />
                    </button>
                  )}
                </div>

                <div className="min-w-0 sm:w-64">
                  <CustomSelect
                    name="faqSection"
                    value={activeSectionId}
                    onValueChange={(value) => selectSection(value)}
                    options={SECTION_SELECT_OPTIONS}
                    triggerClassName="h-[46px] rounded-xl text-[15px]"
                  />
                </div>
              </div>

              {/* Section card(s) */}
              {visibleSections.length > 0 ? (
                visibleSections.map((section) => (
                  <motion.section
                    key={section.id}
                    id={section.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
                  >
                    {/* Card header */}
                    <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
                      <div className="flex items-center gap-4">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                          {section.icon}
                        </span>
                        <h3 className="card-title">{section.title}</h3>
                      </div>
                      <span className="shrink-0 text-sm text-slate-500">
                        {pluralize(section.items.length)}
                      </span>
                    </div>

                    {/* Questions */}
                    <div>
                      {section.items.map((item) => {
                        const isOpen = isSearching || openFaqId === item.id;
                        return (
                          <div
                            key={item.id}
                            className={`border-b border-l-4 border-slate-100 last:border-b-0 transition-colors ${isOpen ? 'border-l-primary bg-primary/10' : 'border-l-transparent'
                              }`}
                          >
                            <button
                              type="button"
                              onClick={() => toggleFaq(item.id)}
                              aria-expanded={isOpen}
                              className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-6 text-left transition-colors sm:px-6 ${isOpen ? '' : 'hover:bg-hover/50'
                                }`}
                            >
                              <span className={`pr-2 text-base ${isOpen ? 'text-lg font-semibold' : 'font-medium'}`}>
                                {item.question}
                              </span>
                              {isOpen ? (
                                <Minus className="h-5 w-5 shrink-0 text-primary" />
                              ) : (
                                <Plus className="h-5 w-5 shrink-0 text-slate-400" />
                              )}
                            </button>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                                  className="overflow-hidden"
                                >
                                  <p className="px-5 pb-5 leading-relaxed text-body sm:px-6">
                                    {item.answer}
                                  </p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </motion.section>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-2xl border border-slate-200 bg-white p-12 text-center"
                >
                  <p className="text-sm font-medium">
                    No matching questions found for &ldquo;{searchQuery}&rdquo;.
                  </p>
                </motion.div>
              )}
            </main>
          </div>
        </Container>

        <section className='bg-surface section-gap'>
          <Container>
            <section id="sec-08">
              <Heading heading=' Explore More from Devwings' subheading=' Go beyond the FAQs and learn more about how we approach digital product development.' centerHeading={false} />


              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {RESOURCE_CARDS.map((card) => (
                  <Link
                    href={card.link}
                    key={card.title}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_10px_30px_-18px_rgba(16,36,26,0.25)] transition-shadow duration-200 hover:shadow-[0_18px_40px_-18px_rgba(16,36,26,0.35)]"
                  >
                    <div className="h-50 overflow-hidden bg-slate-100">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary [&_svg]:h-[22px] [&_svg]:w-[22px] [&_svg]:text-primary">
                          {card.icon}
                        </span>
                        <h3 className="card-title !mb-0">{card.title}</h3>
                      </div>
                      <p className="card-description">{card.description}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-3 font-semibold text-primary">
                        {card.ctaText}
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </Container>
        </section>
      </div>

      <StrategicReviewCTA
        headingHtml=" Let's talk about what you're building,  <br class='xl:block hidden'>improving, or solving."
        sublineHtml=''
        subheading=' Whether you have a defined requirement or are still shaping the idea, we can discuss your goals, challenges, and the right way forward.'
        primaryButton={{
          href: '/contact',
          label: 'Book a Strategy Call',
        }}
        secondaryButton={{
          href: '/case-studies',
          label: 'View Case Studies',
        }}
        footerHtml={` <p>No sales pitch. No obligation.</p>`}
      />
      <Footer />
    </section>
  );
}