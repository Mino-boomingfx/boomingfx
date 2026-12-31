"use client";
import React from 'react';
import Image from 'next/image';
import { useSiteContent } from '@/context/ContentContext';
import { Container, CtaBand, PageHero } from '@/components/ui';

export default function OurTeam() {
  const { content } = useSiteContent();
  const { ourTeam } = content;
  const team = ourTeam?.members || [];

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={ourTeam?.badge || "BoomingFX Experts"}
        title={ourTeam?.title || "Meet the Team"}
        subtitle={ourTeam?.subtitle || "Our team consists of full-time funded traders and analysts dedicated to guiding you through technical precision and strict risk control."}
      />

      <section className="py-16 md:py-24">
        <Container>
          <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {team.map((member, index) => (
              <li
                key={member.name}
                className="reveal group w-[calc(50%-0.5rem)] overflow-hidden rounded-2xl sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)] border border-brand-line bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_16px_40px_-16px_rgba(0,65,133,0.3)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-brand-tint">
                  <Image
                    src={member.image}
                    alt={member.alt || `${member.name}, ${member.role} at BoomingFX`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    priority={index < 4}
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t-2 border-brand p-3 sm:p-5">
                  <h2 className="font-serif text-base font-bold leading-snug text-brand-deep sm:text-xl">{member.name}</h2>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.1em] text-brand sm:text-xs sm:tracking-[0.14em]">{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title={ourTeam?.cta?.title || "Ready to Trade With the Pros?"}
        subtitle={ourTeam?.cta?.subtitle || "Where transparency meets expertise. Get mentorship, signals, and community support to trade with confidence."}
        buttonText={ourTeam?.cta?.btnText || "Enroll Now"}
        href={ourTeam?.cta?.btnLink || "/packages"}
      />
    </div>
  );
}
