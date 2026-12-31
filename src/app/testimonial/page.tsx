"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Star, ArrowRight, CheckCircle2, ThumbsUp, ExternalLink, ShieldCheck } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { Container, CtaBand, PageHero, SectionHeading } from '@/components/ui';

function GoogleG({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M21.35,11.1H12.18V13.83H18.69C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.2,4.73C15.29,4.73 17.1,6.7 17.1,6.7L19,4.72C19,4.72 16.56,2 12.1,2C6.42,2 2.03,6.8 2.03,12C2.03,17.05 6.16,22 12.25,22C17.6,22 21.5,18.33 21.5,12.91C21.5,11.76 21.35,11.1 21.35,11.1V11.1Z" />
    </svg>
  );
}

function Stars({ count = 5, className = "h-4 w-4" }: { count?: number; className?: string }) {
  return (
    <span className="flex items-center gap-0.5 text-amber-500" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className={`${className} fill-current`} aria-hidden="true" />
      ))}
    </span>
  );
}

export default function Testimonial() {
  const { content } = useSiteContent();
  const { testimonials: tData } = content;
  const [activeCategory, setActiveCategory] = useState('All');
  const [helpfulLiked, setHelpfulLiked] = useState<Record<number, boolean>>({});

  const reviews: any[] = tData?.googleReviews || [];
  const stats: any[] = tData?.stats || [];
  const breakdown: any[] = tData?.ratingBreakdown || [];
  const categories = ['All', 'Funded Trader', 'In-Person Office', 'Beginner to Consistent', 'Live Mentorship'];
  const filteredReviews = activeCategory === 'All' ? reviews : reviews.filter((r: any) => r.category === activeCategory);
  const googleReviewUrl = tData?.googleReviewUrl || "https://www.google.com/search?kgmid=/g/11yj5h11zh&q=BoomingFx";
  const gallery: any[] = (content.media?.gallery as any[]) || [];
  const proofPhotos = gallery.slice(0, 4);

  const toggleHelpful = (id: number) => setHelpfulLiked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Google Verified Reviews"
        title="Student Success & Reviews"
        subtitle={tData?.heroSubtitle}
      >
        <a
          href={googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-lg bg-brand px-6 py-3.5 text-[15px] font-bold text-white shadow-sm transition-all hover:bg-brand-deep hover:shadow-md"
        >
          <GoogleG className="h-5 w-5 text-white" />
          <span>{tData?.googleBtnText || "View 4.9 Star Google Reviews"}</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </PageHero>

      {/* Scorecard */}
      <section className="pt-12 md:pt-16">
        <Container>
          <div className="grid gap-8 rounded-2xl border border-brand-line bg-white p-7 shadow-[0_16px_48px_-24px_rgba(0,42,92,0.35)] md:p-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4 lg:border-r lg:border-brand-line lg:pr-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-line bg-white text-[#4285F4]">
                  <GoogleG className="h-6 w-6" />
                </span>
                <div>
                  <h2 className="text-lg font-bold leading-tight text-slate-900">Google Rating</h2>
                  <p className="text-xs text-slate-500">Verified Business Profile</p>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-4">
                <span className="font-serif text-6xl font-bold leading-none text-brand-deep">{tData?.ratingScore || "4.9"}</span>
                <div>
                  <Stars className="h-5 w-5" />
                  <p className="mt-1 text-xs text-slate-500">Based on {tData?.totalReviews || "30+"} verified reviews</p>
                </div>
              </div>
              <p className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-brand-tint px-3 py-1.5 text-xs font-semibold text-brand">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" /> 100% Authentic Mentee Feedback
              </p>
            </div>

            <div className="space-y-2.5 lg:col-span-4 lg:border-r lg:border-brand-line lg:pr-8" aria-label="Rating breakdown">
              {breakdown.map((row: any) => (
                <div key={row.stars} className="flex items-center gap-3 text-xs">
                  <span className="w-12 font-semibold text-slate-600">{row.stars} Star</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-brand-tint">
                    <div className="h-full rounded-full bg-amber-400" style={{ width: `${row.percentage}%` }} />
                  </div>
                  <span className="w-9 text-right font-bold text-slate-700">{row.percentage}%</span>
                </div>
              ))}
            </div>

            <dl className="grid grid-cols-2 gap-3 lg:col-span-4">
              {stats.map((s: any, idx: number) => (
                <div key={idx} className="rounded-xl border border-brand-line bg-brand-tint p-4 text-center">
                  <dd className="font-serif text-2xl font-bold text-brand-deep">{s.value}</dd>
                  <dt className="mt-1 text-xs font-bold text-slate-800">{s.label}</dt>
                  <p className="text-[11px] text-slate-500">{s.sub}</p>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Reviews */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Reviews"
            title={tData?.title || "Verified Google Reviews"}
            subtitle="Direct experiences from mentees inside our physical Edmonton trading room and global community."
          />

          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter reviews by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                  activeCategory === cat
                    ? 'bg-brand text-white shadow-sm'
                    : 'border border-brand-line bg-white text-slate-600 hover:border-brand/40 hover:text-brand'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredReviews.map((review: any) => (
              <article
                key={review.id}
                className="flex flex-col rounded-2xl border border-brand-line bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-brand/30 hover:shadow-[0_12px_32px_-16px_rgba(0,65,133,0.25)]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white" aria-hidden="true">
                    {review.initials || review.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      {review.profileUrl ? (
                        <a
                          href={review.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="truncate font-bold text-slate-900 hover:text-brand"
                        >
                          {review.name}
                        </a>
                      ) : (
                        <h3 className="truncate font-bold text-slate-900">{review.name}</h3>
                      )}
                      {review.verified && <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" aria-label="Verified Google review" />}
                    </div>
                    <p className="truncate text-xs text-slate-500">{review.role || "Verified Google Reviewer"}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <Stars count={review.rating || 5} />
                  <span className="text-xs text-slate-500">{review.time}</span>
                </div>

                {review.title && (
                  <h4 className="mt-3 font-serif text-lg font-bold leading-snug text-brand-deep">&ldquo;{review.title}&rdquo;</h4>
                )}
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-600">{review.content}</p>

                <div className="mt-6 flex items-center justify-between border-t border-brand-line pt-4 text-xs">
                  <span className="rounded-full bg-brand-tint px-3 py-1 font-semibold text-brand">{review.category || "Mentorship"}</span>
                  <button
                    type="button"
                    onClick={() => toggleHelpful(review.id)}
                    aria-pressed={!!helpfulLiked[review.id]}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition-colors ${
                      helpfulLiked[review.id] ? 'bg-brand-tint font-bold text-brand' : 'text-slate-500 hover:bg-brand-tint hover:text-brand'
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Helpful ({review.helpfulCount + (helpfulLiked[review.id] ? 1 : 0)})</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center">
            <a
              href={googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-bold text-brand underline-offset-4 hover:underline"
            >
              Read all {tData?.totalReviews || "30+"} verified Google reviews on our Google Business Profile
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>
        </Container>
      </section>

      {/* Photos */}
      {proofPhotos.length > 0 && (
        <section className="border-y border-brand-line bg-brand-tint py-16 md:py-24">
          <Container>
            <SectionHeading
              align="center"
              eyebrow="Edmonton Trading Floor"
              title="Real People. Real Office. Real Mentorship."
              subtitle="We operate out of First Edmonton Place in downtown Edmonton. Here is a glimpse into our trading desk and live mentee sessions."
            />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {proofPhotos.map((photo: any, idx: number) => (
                <figure key={idx} className="reveal overflow-hidden rounded-xl border border-brand-line bg-white shadow-sm">
                  <div className="aspect-square overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.image} alt={photo.title} loading="lazy" className="h-full w-full object-cover" />
                  </div>
                  <figcaption className="p-3 text-xs font-semibold text-slate-700">{photo.title}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-8 text-center">
              <Link href="/media" className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline">
                View the full {gallery.length}-photo office gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </Container>
        </section>
      )}

      <CtaBand
        title="Ready to Join the Success Stories?"
        subtitle="Where transparency meets expertise. Get mentorship, signals, and community support to trade with confidence."
        buttonText="Enroll Now!"
        href="/packages"
      />
    </div>
  );
}
