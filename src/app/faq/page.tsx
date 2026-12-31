"use client";
import React, { useState, useMemo } from 'react';
import { ChevronDown, HelpCircle, Search, Mail, MapPin, CheckCircle2, TrendingUp, ShieldCheck, BookOpen, Layers } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { Container, CtaBand, PageHero } from '@/components/ui';

const tabs = [
  { id: 'all', label: 'All Questions', count: 11, icon: BookOpen },
  { id: 'basics', label: 'Basics & Markets', count: 4, icon: TrendingUp },
  { id: 'strategy', label: 'Strategy & Analysis', count: 4, icon: Layers },
  { id: 'risk', label: 'Risk & Signals', count: 3, icon: ShieldCheck },
];

export default function FAQ() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const { content } = useSiteContent();
  const faqData = content.faqs;
  const rawItems = faqData?.items || [];

  const categorizedItems = useMemo(() => {
    return rawItems.map((item: any, idx: number) => {
      const category = idx <= 3 ? 'basics' : idx <= 7 ? 'strategy' : 'risk';
      return { ...item, category, originalIndex: idx };
    });
  }, [rawItems]);

  const filteredItems = useMemo(() => {
    return categorizedItems.filter((item: any) => {
      const matchesTab = activeTab === 'all' || item.category === activeTab;
      if (!searchQuery.trim()) return matchesTab;
      const q = searchQuery.toLowerCase();
      return matchesTab && (item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q));
    });
  }, [categorizedItems, activeTab, searchQuery]);

  const toggleIndex = (origIdx: number) =>
    setOpenIndices((prev) => (prev.includes(origIdx) ? prev.filter((i) => i !== origIdx) : [...prev, origIdx]));
  const expandAll = () => setOpenIndices(categorizedItems.map((_: any, idx: number) => idx));
  const collapseAll = () => setOpenIndices([]);

  const supportEmail = faqData?.supportEmail || content.general.supportEmail;

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Official Knowledge Base"
        title={faqData?.title || "BoomingFX: Beginner's Trading FAQ"}
        subtitle="Welcome to BoomingFX! We understand that starting your trading journey can feel overwhelming. Here are clear, jargon-free answers to empower you to trade with confidence and disciplined risk."
      />

      <section className="py-14 md:py-20">
        <Container narrow>
          {/* Search */}
          <div className="relative">
            <label htmlFor="faq-search" className="sr-only">Search the FAQ</label>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="faq-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search the FAQ"
              className="w-full rounded-xl border border-brand-line bg-white py-4 pl-12 pr-24 text-base text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/10"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-brand-tint px-3 py-1.5 text-xs font-bold text-brand hover:bg-brand-line"
              >
                Clear
              </button>
            )}
          </div>

          {/* Tabs */}
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter questions by topic">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition-colors ${
                    isActive ? 'bg-brand text-white shadow-sm' : 'border border-brand-line bg-white text-slate-600 hover:border-brand/40 hover:text-brand'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[11px] ${isActive ? 'bg-white/20' : 'bg-brand-tint text-brand'}`}>{tab.count}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
            <p>
              Showing <strong className="font-bold text-brand">{filteredItems.length}</strong> matching questions
            </p>
            <div className="flex gap-4">
              <button type="button" onClick={expandAll} className="font-semibold hover:text-brand hover:underline">Expand all</button>
              <button type="button" onClick={collapseAll} className="font-semibold hover:text-brand hover:underline">Collapse all</button>
            </div>
          </div>

          {/* Accordion */}
          <div className="mt-8 flex flex-col gap-3">
            {filteredItems.map((faq: any) => {
              const isOpen = openIndices.includes(faq.originalIndex);
              const panelId = `faq-panel-${faq.originalIndex}`;
              return (
                <div
                  key={faq.id || faq.originalIndex}
                  className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                    isOpen ? 'border-brand/40 shadow-[0_12px_32px_-18px_rgba(0,65,133,0.35)]' : 'border-brand-line hover:border-brand/30'
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleIndex(faq.originalIndex)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left md:p-6"
                    >
                      <span className="flex items-start gap-4">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                            isOpen ? 'bg-brand text-white' : 'bg-brand-tint text-brand'
                          }`}
                        >
                          {String(faq.id || faq.originalIndex + 1).padStart(2, '0')}
                        </span>
                        <span className="pt-1 text-base font-bold leading-snug text-slate-900 md:text-lg">{faq.question}</span>
                      </span>
                      <ChevronDown
                        className={`mt-1.5 h-5 w-5 shrink-0 text-brand transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-4 border-t border-brand-line px-5 pb-6 pt-5 text-[15px] leading-relaxed text-slate-700 md:pl-[76px] md:pr-8">
                        {faq.answer.split('\n\n').map((paragraph: string, pIdx: number) => {
                          if (paragraph.includes('•')) {
                            const lines = paragraph.split('\n');
                            const intro = lines[0].includes('•') ? null : lines[0];
                            const bullets = lines.filter((l: string) => l.includes('•'));
                            return (
                              <div key={pIdx} className="space-y-3">
                                {intro && <p className="font-semibold text-slate-900">{intro}</p>}
                                <ul className="space-y-2">
                                  {bullets.map((bullet: string, bIdx: number) => (
                                    <li key={bIdx} className="flex items-start gap-3 rounded-lg bg-brand-tint p-3">
                                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                                      <span>{bullet.replace('•', '').trim()}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          }
                          return <p key={pIdx}>{paragraph}</p>;
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredItems.length === 0 && (
              <div className="rounded-2xl border border-brand-line bg-brand-tint p-10 text-center">
                <HelpCircle className="mx-auto h-10 w-10 text-brand/50" aria-hidden="true" />
                <p className="mt-3 text-lg font-bold text-slate-900">No matching questions found</p>
                <p className="mt-1 text-sm text-slate-600">Try a different keyword or view all categories.</p>
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setActiveTab('all'); }}
                  className="mt-5 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-deep"
                >
                  Reset search and filters
                </button>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Closing support box */}
      <section className="pb-16 md:pb-20">
        <Container narrow>
          <div className="reveal rounded-2xl border border-brand-line bg-brand-tint p-8 md:p-10">
            <h2 className="font-serif text-2xl font-bold text-brand-deep md:text-3xl">At BoomingFX, You&apos;re Never Alone.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-700">We offer live mentorship, daily Telegram signal analysis, and a physical office in downtown Edmonton you can visit for in-person 1-on-1 coaching. We are here to guide your journey from day one.</p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-4 rounded-xl border border-brand-line bg-white p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Email Support</p>
                  <a href={`mailto:${supportEmail}`} className="break-all font-bold text-brand hover:underline">{supportEmail}</a>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl border border-brand-line bg-white p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Downtown Edmonton Office</p>
                  <p className="font-semibold text-slate-900">{content.general.officeAddress}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ready to Start Your Trading Journey?"
        subtitle="Where transparency meets expertise. Get mentorship, signals, and community support to trade with confidence."
        buttonText="Enroll Now!"
        href="/packages"
      />
    </div>
  );
}
