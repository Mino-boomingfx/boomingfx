"use client";
import React from 'react';
import { AlertTriangle, Scale, BookOpen, TrendingDown, FileText, AlertCircle } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { Container, PageHero } from '@/components/ui';
import LegalSection from '@/components/LegalSection';

const highlights = [
  { icon: BookOpen, title: 'Educational Only', text: 'All content, ideas, and analytics are provided exclusively for informational purposes.' },
  { icon: AlertTriangle, title: 'High Capital Risk', text: 'Financial trading carries risk. Only trade with capital you can comfortably afford to lose.' },
  { icon: Scale, title: 'Not Financial Advice', text: 'BoomingFX is not an investment advisor or registered broker-dealer.' },
];

export default function Disclaimer() {
  const { content } = useSiteContent();
  const { disclaimer } = content;

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={`Effective Date: ${disclaimer?.effectiveDate || "August 2025"}`}
        title="Platform Disclaimer"
        subtitle="Important legal notice regarding our educational scope, trading risks, and market analytics services."
      >
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-brand-line bg-white p-5 text-left shadow-sm">
              <Icon className="h-5 w-5 text-brand" aria-hidden="true" />
              <h3 className="mt-3 text-sm font-bold text-slate-900">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="py-14 md:py-20">
        <Container narrow className="space-y-6">
          <LegalSection label="Notice 01" title="General Information & Educational Purpose" icon={<FileText className="h-6 w-6" aria-hidden="true" />}>
            <p>{disclaimer?.p1}</p>
          </LegalSection>

          <LegalSection
            label="Notice 02"
            title="Trading Risks & Leverage Disclosure"
            icon={<TrendingDown className="h-6 w-6" aria-hidden="true" />}
            note={
              <p className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-slate-900">Warning:</strong> Never trade with money you cannot afford to lose. Past performance does not guarantee future results.
                </span>
              </p>
            }
          >
            <p>{disclaimer?.p2}</p>
          </LegalSection>

          <LegalSection label="Notice 03" title="Past Performance & Results" icon={<Scale className="h-6 w-6" aria-hidden="true" />}>
            <p>{disclaimer?.p3}</p>
          </LegalSection>
        </Container>
      </section>
    </div>
  );
}
