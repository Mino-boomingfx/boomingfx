"use client";
import React, { useEffect, useState } from 'react';
import { MapPin, ZoomIn, X } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import defaultContent from '@/data/siteContent.json';
import MediaSlideshow from '@/components/MediaSlideshow';
import { Container, CtaBand, PageHero, SectionHeading } from '@/components/ui';

export default function Media() {
  const { content } = useSiteContent();
  const mediaData = content.media || defaultContent.media;
  const galleryPhotos = mediaData?.gallery || (defaultContent.media as any).gallery || [];
  const cityChapters = mediaData?.items || defaultContent.media.items;
  const cta = mediaData?.cta || defaultContent.media.cta;
  const [selectedPhoto, setSelectedPhoto] = useState<any | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedPhoto]);

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={mediaData?.badge || "Global Community"}
        title={mediaData?.title || "Media & Event Gallery"}
        subtitle={mediaData?.subtitle || "Connecting traders across North America with daily physical office sessions, workshops, and community events in downtown Edmonton."}
      />

      {/* Slideshow */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Interactive Slideshow"
            title={mediaData?.slideshowHeading || "Downtown Edmonton Mentorship & Office Life"}
            subtitle={mediaData?.slideshowSubtext || "Explore real moments from our physical trading office, live chart breakdown sessions, and community events."}
          />
          <MediaSlideshow photos={galleryPhotos} autoPlayInterval={4500} showThumbnails={true} />
        </Container>
      </section>

      {/* Photo archive */}
      <section className="border-y border-brand-line bg-brand-tint py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Photo Archive"
            title={`Complete Photo Archive (${galleryPhotos.length} Photos)`}
            subtitle="Select any photo to view it larger."
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {galleryPhotos.map((photo: any, index: number) => (
              <button
                type="button"
                key={photo.id || index}
                onClick={() => setSelectedPhoto(photo)}
                className="reveal group overflow-hidden rounded-2xl border border-brand-line bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_16px_40px_-16px_rgba(0,65,133,0.3)]"
                aria-label={`View larger: ${photo.title}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-tint">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand opacity-0 shadow transition-opacity group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand">{photo.location || "Edmonton HQ"}</p>
                  <h3 className="mt-1 line-clamp-1 text-sm font-bold text-slate-900">{(photo.title || '').trim()}</h3>
                  {photo.caption && (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{photo.caption.trim()}</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Community chapters */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Community Chapters"
            title="Regional Chapters & Expansion"
            subtitle="From our flagship headquarters in Edmonton to workshops across Calgary, Montreal, and Toronto."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {cityChapters.map((item: any, index: number) => (
              <figure
                key={index}
                className="reveal group overflow-hidden rounded-2xl border border-brand-line bg-white shadow-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-brand-tint">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-6">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
                    <MapPin className="h-4 w-4" aria-hidden="true" /> Community Chapter
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-brand-deep">{item.title}</h3>
                  <p className="mt-1 text-slate-600">{item.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Photo viewer */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-ink/90 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setSelectedPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white p-4 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.title}
              className="max-h-[60vh] w-full rounded-xl bg-brand-tint object-contain"
            />
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand">{selectedPhoto.location || "Edmonton HQ"}</p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-brand-deep">{(selectedPhoto.title || '').trim()}</h3>
                {selectedPhoto.caption && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{selectedPhoto.caption.trim()}</p>
                )}
              </div>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="flex shrink-0 items-center gap-1.5 rounded-lg border border-brand-line px-4 py-2 text-sm font-bold text-brand transition-colors hover:bg-brand-tint"
              >
                <X className="h-4 w-4" aria-hidden="true" /> Close
              </button>
            </div>
          </div>
        </div>
      )}

      <CtaBand
        title={cta?.title || "Be Part of Our Next Chapter."}
        subtitle={cta?.subtitle}
        buttonText={cta?.btnText || "Enroll Now!"}
        href={cta?.btnLink || "/packages"}
      />
    </div>
  );
}
