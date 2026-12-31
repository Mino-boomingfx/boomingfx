"use client";
import React from 'react';
import { CheckCircle2, Shield, TrendingUp, Building2, Zap } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { ButtonLink, Card, Container, CtaBand, PageHero, SectionHeading } from '@/components/ui';

const pillarIcons = [Building2, TrendingUp, Shield];
const planEyebrows: Record<string, string> = {
  monthly: 'Flexible Plan',
  'semi-annual': '6-Month Commitment',
  annual: 'Ultimate Mentorship',
};

export default function Packages() {
  const { content } = useSiteContent();
  const { packages } = content;
  const plans = packages.plans || [];
  const pillars = packages.pillars || [];

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={packages.badge}
        title={packages.overviewTitle}
        subtitle={packages.overviewText}
      />

      {/* Pillars */}
      <section className="py-14 md:py-20">
        <Container>
          <SectionHeading eyebrow="The Framework" title={packages.overviewSubtitle} />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {pillars.map((pillar: any, idx: number) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <Card key={idx} className="reveal p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-tint text-brand">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-deep">{pillar.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{pillar.description}</p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Plans */}
      <section className="border-y border-brand-line bg-brand-tint py-16 md:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Mentorship Plans"
            title="Choose the plan that fits your commitment"
          />
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {plans.map((plan: any, index: number) => {
              const featured = plan.id === 'annual' || index === 2;
              return (
                <div
                  key={plan.id}
                  className={`reveal relative flex flex-col rounded-2xl border bg-white p-8 transition-all duration-300 hover:-translate-y-1 ${
                    featured
                      ? 'border-brand shadow-[0_24px_60px_-24px_rgba(0,65,133,0.45)] ring-1 ring-brand lg:-my-3 lg:py-11'
                      : 'border-brand-line shadow-sm hover:shadow-lg'
                  }`}
                >
                  {plan.badge && (
                    <span
                      className={`absolute right-6 top-0 -translate-y-1/2 rounded-full px-4 py-1.5 text-xs font-bold ${
                        featured ? 'bg-brand text-white' : 'border border-brand-line bg-white text-brand'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                    {planEyebrows[plan.id] || 'Mentorship'}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-brand-deep">{plan.name}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{plan.tagline}</p>

                  <div className="mt-6 border-b border-brand-line pb-6">
                    <p className="flex items-baseline gap-2">
                      <span className="font-serif text-5xl font-bold text-brand-deep">{plan.price}</span>
                      <span className="text-base text-slate-500">{plan.period}</span>
                    </p>
                    <p className="mt-2 text-sm font-semibold text-brand">{plan.billing}</p>
                  </div>

                  <h3 className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">What is included</h3>
                  <ul className="mt-4 flex-1 space-y-3.5 text-[15px] text-slate-700">
                    {plan.features.map((feat: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <ButtonLink
                    href={plan.stripeUrl}
                    external
                    variant={featured ? 'primary' : 'secondary'}
                    className="mt-8 w-full"
                  >
                    Enroll Now
                  </ButtonLink>
                </div>
              );
            })}
          </div>

          <div className="reveal mx-auto mt-14 max-w-4xl rounded-2xl border border-brand-line bg-white p-7 text-center shadow-sm">
            <h3 className="flex items-center justify-center gap-2 font-serif text-lg font-bold text-brand-deep">
              <Zap className="h-4 w-4 text-brand" aria-hidden="true" />
              Transparent Global Pricing
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{packages.currencyNote}</p>
          </div>
        </Container>
      </section>

      <CtaBand
        title={packages.cta?.title || 'Ready to Join the Mentorship?'}
        subtitle={packages.cta?.subtitle}
        buttonText={packages.cta?.btnText || 'Get Started Today'}
        href={plans[0]?.stripeUrl || 'https://buy.stripe.com/bJefZhgqlc8acQ357Y6Zy00'}
        external
      />
    </div>
  );
}
