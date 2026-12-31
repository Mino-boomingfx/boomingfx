"use client";
import React from 'react';
import { Users, BookOpen, ShieldCheck, Building2, Sparkles, LineChart } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { Card, Container, CtaBand, PageHero } from '@/components/ui';

const icons = [Users, ShieldCheck, LineChart, Building2, BookOpen, Sparkles];

export default function WhyBoomingFX() {
  const { content } = useSiteContent();
  const { whyBoomingFx } = content;
  const advantages = whyBoomingFx?.advantages || [];

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={whyBoomingFx?.badge || "The Difference"}
        title={whyBoomingFx?.title || "Why BoomingFX?"}
        subtitle={whyBoomingFx?.subtitle}
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="reveal mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{whyBoomingFx?.sectionSub || "Not just numbers and charts"}</p>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-brand-deep text-balance md:text-4xl">
              {whyBoomingFx?.headline || "Find a place where you truly belong."}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((adv: any, idx: number) => {
              const Icon = icons[idx % icons.length];
              return (
                <Card key={idx} className="reveal p-8">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-bold leading-snug text-brand-deep">{adv.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-600">{adv.description}</p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBand
        title={whyBoomingFx?.cta?.title || "Experience the BoomingFX Difference"}
        subtitle={whyBoomingFx?.cta?.subtitle}
        buttonText={whyBoomingFx?.cta?.btnText || "Get Started Now"}
        href={whyBoomingFx?.cta?.btnLink || "/packages"}
      />
    </div>
  );
}
