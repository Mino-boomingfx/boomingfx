"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Users, BookOpen, Eye, Zap, Infinity as InfinityIcon, Star, ArrowRight, MapPin } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import TradingViewTicker from '@/components/TradingViewTicker';
import defaultContent from '@/data/siteContent.json';
import { ButtonLink, Card, Container, CtaBand, Eyebrow, SectionHeading } from '@/components/ui';

const cardIcons = [Users, BookOpen, Eye, Zap, InfinityIcon];

function Stars({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={`${className} fill-current`} />
      ))}
    </span>
  );
}

export default function Home() {
  const { content } = useSiteContent();
  const hero = content.home?.hero || content.hero || defaultContent.home.hero;
  const bento = content.home?.bento || defaultContent.home.bento;
  const cta = content.home?.cta || defaultContent.home.cta;
  const bentoCards = bento?.cards || defaultContent.home.bento.cards;
  const gallery: any[] = (content.media?.gallery as any[]) || [];
  const reviews: any[] = (content.testimonials?.googleReviews as any[]) || [];
  const featuredPhotos = [gallery[0], gallery[14], gallery[6]].filter(Boolean);
  const featuredReviews = [reviews[0], reviews[1], reviews[8]].filter(Boolean);
  const reviewsLink = hero.googleReviewsLink || "https://www.google.com/search?kgmid=/g/11yj5h11zh&q=BoomingFx";

  return (
    <div className="bg-white">
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-tint to-white">
        <div className="bg-blueprint absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
        <Container className="relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Eyebrow>{hero.badge}</Eyebrow>
            <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-brand-deep text-balance sm:text-5xl lg:text-[3.6rem]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 md:text-xl">{hero.subtitle}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href={hero.ctaLink || "/packages"}>{hero.ctaBtn || hero.ctaText || "Start Learning Today"}</ButtonLink>
              <ButtonLink href="/our-team" variant="secondary" arrow={false}>Meet the Team</ButtonLink>
            </div>
            <a
              href={reviewsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-full border border-brand-line bg-white px-5 py-2.5 text-sm shadow-sm transition-all hover:border-brand/40 hover:shadow-md"
            >
              <Stars />
              <span className="font-bold text-slate-900">{hero.googleReviewsBadge || "4.9 Star Rated on Google"}</span>
              <span className="text-xs font-semibold text-brand">View all reviews</span>
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-brand-line bg-brand-tint shadow-[0_24px_60px_-24px_rgba(0,42,92,0.45)]">
                <Image
                  src="/edmonton-building.jpg"
                  alt="First Edmonton Place, the downtown Edmonton office building of BoomingFX"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[38%_30%]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/90 to-transparent p-6 pt-20">
                  <p className="flex items-center gap-2 text-sm font-semibold text-white">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {content.general.officeAddress}
                  </p>
                </div>
              </div>
              <div className="absolute -left-4 -top-5 hidden rounded-2xl border border-brand-line bg-white p-3 shadow-lg sm:block">
                <Image src="/boomingfx_logo.png" alt="" width={550} height={550} className="h-16 w-16 object-contain" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===================== LIVE MARKET TICKER ===================== */}
      <TradingViewTicker />

      {/* ===================== ADVANTAGE ===================== */}
      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow={bento?.badge || "The BoomingFX Advantage"}
            title={bento?.title || "Not just another trading course."}
            subtitle={bento?.subtitle}
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {bentoCards.map((card: any, idx: number) => {
              const Icon = cardIcons[idx % cardIcons.length];
              const featured = idx === 0;
              return (
                <Card
                  key={idx}
                  className={`reveal p-8 md:p-9 ${featured ? "md:col-span-2 !border-brand-deep !bg-brand-deep" : ""}`}
                >
                  <div
                    className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${
                      featured ? "bg-white/10 text-white" : "bg-brand-tint text-brand"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className={`font-serif text-2xl font-bold leading-snug ${featured ? "text-white" : "text-brand-deep"}`}>
                    {card.title}
                  </h3>
                  <p className={`mt-3 leading-relaxed ${featured ? "max-w-xl text-lg text-blue-100" : "text-slate-600"}`}>
                    {card.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ===================== OFFICE PHOTOS ===================== */}
      {featuredPhotos.length > 0 && (
        <section className="border-y border-brand-line bg-brand-tint py-20 md:py-28">
          <Container>
            <SectionHeading
              eyebrow="Inside the Office"
              title={content.media?.slideshowHeading || "Downtown Edmonton Mentorship & Office Life"}
              subtitle={content.media?.slideshowSubtext}
            />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {featuredPhotos.map((photo: any, idx: number) => (
                <figure key={idx} className="reveal overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={photo.image}
                      alt={photo.title}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand">{photo.location}</p>
                    <p className="mt-1 font-serif text-lg font-bold text-brand-deep">{photo.title}</p>
                    {photo.caption && <p className="mt-1 line-clamp-2 text-sm text-slate-600">{photo.caption}</p>}
                  </figcaption>
                </figure>
              ))}
            </div>
            <Link href="/media" className="mt-10 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline">
              View the full gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Container>
        </section>
      )}

      {/* ===================== REVIEWS ===================== */}
      {featuredReviews.length > 0 && (
        <section className="py-20 md:py-28">
          <Container>
            <SectionHeading
              eyebrow="Member Reviews"
              title="What members say on Google"
              subtitle="Real reviews from members, shown as they were written."
            />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {featuredReviews.map((r: any) => (
                <Card key={r.id} className="reveal flex flex-col p-7">
                  <Stars />
                  <h3 className="mt-4 font-serif text-lg font-bold leading-snug text-brand-deep">&ldquo;{r.title}&rdquo;</h3>
                  <p className="mt-3 line-clamp-6 flex-1 text-[15px] leading-relaxed text-slate-600">{r.content}</p>
                  <p className="mt-5 border-t border-brand-line pt-4 text-sm font-bold text-slate-900">
                    {r.name} <span className="ml-1 font-normal text-slate-500">{r.time}</span>
                  </p>
                </Card>
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink href="/testimonial" variant="secondary">Read all reviews</ButtonLink>
            </div>
          </Container>
        </section>
      )}

      {/* ===================== CTA ===================== */}
      <CtaBand
        title={cta?.title || "Ready to transform your trading?"}
        subtitle={cta?.subtitle}
        buttonText={cta?.btnText || "Join The Community"}
        href={cta?.btnLink || "/packages"}
      />
    </div>
  );
}
