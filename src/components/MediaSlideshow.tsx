"use client";
import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Maximize2, 
  X, 
  Sparkles,
  MapPin,
  Calendar,
  Users
} from 'lucide-react';

export interface GalleryPhoto {
  id?: number | string;
  image: string;
  title: string;
  caption?: string;
  category?: string;
  location?: string;
}

interface MediaSlideshowProps {
  photos: GalleryPhoto[];
  autoPlayInterval?: number;
  showThumbnails?: boolean;
}

export default function MediaSlideshow({ 
  photos = [], 
  autoPlayInterval = 4500,
  showThumbnails = true 
}: MediaSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Filter photos if categories are present
  const filteredPhotos = activeFilter === 'All' 
    ? photos 
    : photos.filter(p => p.category === activeFilter);

  const total = filteredPhotos.length > 0 ? filteredPhotos.length : photos.length;
  const currentPhoto = (filteredPhotos.length > 0 ? filteredPhotos : photos)[currentIndex % total] || photos[0];

  // Auto-play logic
  useEffect(() => {
    if (isPlaying && total > 1 && !lightboxOpen) {
      timerRef.current = setInterval(() => {
        setCurrentIndex(prev => (prev + 1) % total);
      }, autoPlayInterval);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, total, autoPlayInterval, lightboxOpen]);

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % total);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, total]);

  if (!photos || photos.length === 0) {
    return null;
  }

  return (
    <div className="relative w-full">
      {/* Main slideshow */}
      <div
        className="group relative h-[380px] w-full overflow-hidden rounded-3xl border border-brand-line bg-brand-ink shadow-[0_24px_60px_-28px_rgba(0,42,92,0.5)] sm:h-[480px] md:h-[580px] lg:h-[640px]"
        onMouseEnter={() => setIsPlaying(false)}
        onMouseLeave={() => setIsPlaying(true)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={currentPhoto?.image}
          src={currentPhoto?.image}
          alt={currentPhoto?.title || 'BoomingFX media'}
          className="slide-fade h-full w-full object-cover object-center"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/95 via-brand-ink/25 to-transparent" />

        {/* Top controls */}
        <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between sm:left-6 sm:right-6 sm:top-6">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-brand-ink/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live In-Office Media</span>
            </div>
            {currentPhoto?.location && (
              <div className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-brand-ink/70 px-3 py-1.5 text-xs text-white backdrop-blur-md sm:inline-flex">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>{currentPhoto.location}</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-brand-ink/70 text-white backdrop-blur-md transition-colors hover:bg-brand"
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
            </button>
            <button
              onClick={() => setLightboxOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-brand-ink/70 text-white backdrop-blur-md transition-colors hover:bg-brand"
              aria-label="View full screen"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Previous and next */}
        <button
          onClick={handlePrev}
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-brand-ink/60 text-white backdrop-blur-md transition-colors hover:bg-brand sm:left-5 sm:h-12 sm:w-12"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-brand-ink/60 text-white backdrop-blur-md transition-colors hover:bg-brand sm:right-5 sm:h-12 sm:w-12"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Caption and progress */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
                Photo {String(currentIndex + 1).padStart(2, '0')} of {String(total).padStart(2, '0')}
              </p>
              <h3 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
                {currentPhoto?.title}
              </h3>
              {currentPhoto?.caption && (
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-blue-50/90 sm:text-base">
                  {currentPhoto.caption}
                </p>
              )}
            </div>

            <div className="hidden shrink-0 items-center gap-1.5 md:flex">
              {Array.from({ length: Math.min(total, 15) }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? 'w-7 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          {isPlaying && (
            <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/20">
              <div
                key={currentIndex}
                className="slide-progress h-full bg-white"
                style={{ animationDuration: `${autoPlayInterval}ms` }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Thumbnails */}
      {showThumbnails && (
        <div className="hide-scrollbar mt-5 flex items-center gap-3 overflow-x-auto px-1 pb-3 pt-1">
          {photos.map((photo, idx) => {
            const isSelected = idx === currentIndex;
            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Show photo ${idx + 1}: ${photo.title}`}
                aria-current={isSelected}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all duration-300 sm:h-[72px] sm:w-28 ${
                  isSelected
                    ? 'border-brand opacity-100 ring-2 ring-brand/30'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            );
          })}
        </div>
      )}

      {/* Full screen viewer */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-ink/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6 sm:top-6"
            aria-label="Close viewer"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-brand sm:left-6"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-brand sm:right-6"
            aria-label="Next photo"
          >
            <ChevronRight className="h-7 w-7" />
          </button>

          <div className="flex max-h-[88vh] max-w-6xl flex-col items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={currentPhoto?.image}
              alt={currentPhoto?.title}
              className="max-h-[72vh] max-w-full rounded-xl border border-white/20 object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <h4 className="font-serif text-xl font-bold text-white">{currentPhoto?.title}</h4>
              <p className="mt-1 text-sm text-blue-100">{currentPhoto?.caption || "BoomingFX Trading Mentorship Program"}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
