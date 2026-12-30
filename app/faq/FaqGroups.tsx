"use client";
import React, { useState, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { Handshake, KeyRound, Layers, LifeBuoy, Minus, Plus, Receipt, Search, Workflow, X } from 'lucide-react';
import Container from '../components/Container';
import { CustomSelect } from '../components/custom-select';
import { rich } from '@/utils/rich';

interface FAQItem { id: string; question: string; answer: string }
interface FAQSectionData { id: string; title: string; navLabel: string; icon: React.ReactNode; items: FAQItem[] }

const ICONS = [Handshake, Receipt, Workflow, KeyRound, LifeBuoy, Layers];

const pluralize = (n: number) => `${n} ${n === 1 ? 'question' : 'questions'}`;

/** All questions in six groups, with search. The words come from content/final/faq.json. */
export default function FaqGroups({ groups, bg }: { groups: { title: string; faqs: { question: string; answer: string }[] }[]; bg: string }) {
  const FAQ_SECTIONS: FAQSectionData[] = useMemo(() => groups.map((g, i) => {
    const Icon = ICONS[i % ICONS.length];
    return { id: `group-${i}`, title: g.title, navLabel: g.title, icon: <Icon className="h-5 w-5" aria-hidden="true" />, items: g.faqs.map((f, k) => ({ id: `group-${i}-${k}`, ...f })) };
  }), [groups]);
  const SECTION_SELECT_OPTIONS = [{ label: "All Sections", value: "all" }, ...FAQ_SECTIONS.map((s) => ({ label: s.title, value: s.id }))];
  const [searchQuery, setSearchQuery] = useState('');

  // All groups are shown first; the list at the left shows one group at a time.
  const [activeSectionId, setActiveSectionId] = useState<string>('all');

  // Only one answer open at a time; first question of the active section opens by default.
  const [openFaqId, setOpenFaqId] = useState<string | null>('group-0-0');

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
  }, [searchQuery, activeSectionId, FAQ_SECTIONS]);

  const contentRef = useRef<HTMLElement>(null);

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
      <section className={`${bg} scroll-mt-20`} ref={contentRef}>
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
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-primary/10 text-primary"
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
                        <h2 className="card-title mb-0! text-xl!">{section.title}</h2>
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
                                <Plus className="h-5 w-5 shrink-0 text-primary" />
                              )}
                            </button>

                            <div
                              inert={!isOpen}
                              className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                            >
                              <div className="overflow-hidden">
                                <p className="px-5 pb-5 leading-relaxed text-body sm:px-6">{rich(item.answer)}</p>
                              </div>
                            </div>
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
      </section>
  );
}
