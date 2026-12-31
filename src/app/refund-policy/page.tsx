"use client";
import React from 'react';
import { FileText, Lock, Calendar, AlertCircle, XCircle, RefreshCw, ShieldCheck, Headphones } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { Container, PageHero } from '@/components/ui';
import LegalSection from '@/components/LegalSection';

const highlights = [
  { icon: XCircle, title: 'Non-Refundable', text: 'Instant delivery of proprietary digital tools and signals makes all payments final.' },
  { icon: RefreshCw, title: 'Cancel Anytime', text: 'Retain full control over billing. Cancel anytime before your next cycle renewal.' },
  { icon: ShieldCheck, title: 'Clear Terms', text: 'Every payment and cancellation term is stated plainly so you know what to expect before you enroll.' },
  { icon: Headphones, title: 'Dedicated Support', text: 'Questions or billing assistance? Our support desk is ready to help at support@boomingfx.org.' },
];

export default function RefundPolicy() {
  const { content } = useSiteContent();
  const { refundPolicy } = content;

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={refundPolicy?.badge || "Official Policy, Transparent Terms"}
        title="Refund & Cancellation Policy"
        subtitle="At BoomingFX, we prioritize transparency, clarity, and professionalism in all our interactions with members."
      >
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          <p className="flex items-center gap-2 text-sm font-semibold text-slate-500">
            <Calendar className="h-4 w-4" aria-hidden="true" /> Effective: {refundPolicy?.effectiveDate || "August 2025"}
          </p>

          <LegalSection
            label="Section 01"
            title="Digital Delivery & Non-Refundable Policy"
            icon={<FileText className="h-6 w-6" aria-hidden="true" />}
            note={
              <p className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-slate-900">Please Note:</strong> All payments are processed automatically. Please ensure you intend to subscribe before completing checkout.
                </span>
              </p>
            }
          >
            <p>{refundPolicy?.p1}</p>
            <p>{refundPolicy?.p2}</p>
          </LegalSection>

          <LegalSection label="Section 02" title="Cancellation Terms & Access Period" icon={<RefreshCw className="h-6 w-6" aria-hidden="true" />}>
            <p>{refundPolicy?.p3}</p>
            <p>{refundPolicy?.p4}</p>
          </LegalSection>

          <LegalSection label="Section 03" title="Questions & Account Inquiries" icon={<Lock className="h-6 w-6" aria-hidden="true" />}>
            <p>{refundPolicy?.p5}</p>
          </LegalSection>
        </Container>
      </section>
    </div>
  );
}
