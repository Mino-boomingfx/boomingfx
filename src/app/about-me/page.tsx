"use client";
import React from 'react';
import Image from 'next/image';
import { TrendingUp } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { Container, CtaBand, Eyebrow, PageHero } from '@/components/ui';

export default function AboutMe() {
  const { content } = useSiteContent();
  const { aboutMe } = content;
  const cards = aboutMe?.cards || [];

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={aboutMe?.badge || "The Story Behind BoomingFX"}
        title="Meet the Founder"
      />

      <section className="py-16 md:py-24">
        <Container className="grid items-start gap-14 lg:grid-cols-12">
          {/* Story */}
          <div className="lg:col-span-8">
            <Eyebrow>I Am {aboutMe?.founderName || "Minochel Barthelemy"}</Eyebrow>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-brand-deep text-balance md:text-5xl">
              {aboutMe?.headline || "From working in a lab to building Edmonton's largest trading community."}
            </h2>

            <ol className="relative mt-12 space-y-10 border-l-2 border-brand-line pl-8 md:pl-10">
              {cards.map((card: any, idx: number) => (
                <li key={idx} className="reveal relative">
                  <span
                    className="absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-brand bg-white md:-left-[49px]"
                    aria-hidden="true"
                  >
                    <span className="h-2 w-2 rounded-full bg-brand" />
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-brand-deep">{card.title}</h3>
                  <p className="mt-3 whitespace-pre-line text-lg leading-relaxed text-slate-600">{card.text}</p>
                </li>
              ))}
            </ol>

            <div className="reveal mt-14 rounded-2xl border border-brand-line bg-brand-tint p-8 md:p-10">
              <h3 className="font-serif text-2xl font-bold text-brand-deep">{aboutMe?.realityTitle || "The Reality"}</h3>
              <p className="mt-3 text-lg leading-relaxed text-slate-700">
                {aboutMe?.realityText}
              </p>
              <blockquote className="mt-6 border-l-4 border-brand pl-5">
                <p className="font-serif text-xl font-semibold italic leading-snug text-brand md:text-2xl">
                  {aboutMe?.quote}
                </p>
              </blockquote>
            </div>
          </div>

          {/* Portrait */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-brand-line bg-white shadow-[0_24px_60px_-28px_rgba(0,42,92,0.45)]">
              <div className="relative aspect-[4/5] bg-brand-tint">
                <Image
                  src={aboutMe?.founderImage || "/Minochel Barthelemy.jpeg"}
                  alt={`${aboutMe?.founderName || "Minochel Barthelemy"}, ${aboutMe?.founderRole || "Founder"} of BoomingFX`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="border-t-2 border-brand p-6">
                <h3 className="font-serif text-2xl font-bold text-brand-deep">{aboutMe?.founderName || "Minochel Barthelemy"}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-brand">{aboutMe?.founderRole || "Founder & Full-Time Trader"}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-brand-line bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <TrendingUp className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-bold leading-tight text-slate-900">Full-Time Mentorship</p>
                <p className="mt-0.5 text-sm text-slate-500">Trading since 2020. Full time since 2023.</p>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <CtaBand
        title={aboutMe?.cta?.title || "Trade Smarter. Grow Faster."}
        subtitle={aboutMe?.cta?.subtitle}
        buttonText={aboutMe?.cta?.btnText || "Join the Community"}
        href={aboutMe?.cta?.btnLink || "/packages"}
      />
    </div>
  );
}
