'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import rawData from '@/data/websiteData.json';
import { WebsiteData, GalleryVariantData, GalleryItem } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import MotionWrapper from '@/components/MotionWrapper';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

function GalleryCard({
  item,
  index,
  onOpenLightbox,
}: {
  item: GalleryItem;
  index: number;
  onOpenLightbox: (index: number) => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-3.5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-[#FF007A]/35 hover:shadow-md">
      <button
        type="button"
        onClick={() => onOpenLightbox(index)}
        aria-label={`Open ${item.title} in full view`}
        className="aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl bg-[#FAF8F4] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF007A]"
      >
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </button>

      <div className="flex flex-1 flex-col justify-between p-2 pt-3.5">
        <div>
          <span className="inline-block rounded-full border border-[#FF007A]/20 bg-[#FFF5FA] px-2.5 py-0.5 text-[11px] font-bold text-[#FF007A] capitalize">
            {item.category}
          </span>
          <h3 className="mt-2 font-serif text-lg font-bold text-slate-900">{item.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
        </div>
      </div>
    </article>
  );
}

function GallerySection({ data }: { data?: GalleryVariantData }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [mobileIndex, setMobileIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!data) {
    return null;
  }

  const filters = data.filters ?? [{ label: 'All', value: 'all', field: 'all' }];
  const items = data.galleryItems ?? [];

  const filteredItems =
    activeCategory === 'all'
      ? items
      : items.filter((item) => item.category.toLowerCase() === activeCategory.toLowerCase());

  const safeMobileIndex =
    filteredItems.length > 0 ? Math.min(mobileIndex, filteredItems.length - 1) : 0;
  const activeMobileItem = filteredItems[safeMobileIndex];

  const handleSelectCategory = (value: string) => {
    setActiveCategory(value);
    setMobileIndex(0);
    setLightboxIndex(null);
  };

  const handlePrevMobile = () => {
    if (filteredItems.length === 0) return;
    setMobileIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const handleNextMobile = () => {
    if (filteredItems.length === 0) return;
    setMobileIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const handlePrevLightbox = () => {
    if (filteredItems.length === 0 || lightboxIndex === null) return;
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const handleNextLightbox = () => {
    if (filteredItems.length === 0 || lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % filteredItems.length));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrevLightbox();
      if (e.key === 'ArrowRight') handleNextLightbox();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section className="relative overflow-x-clip bg-[#FCFBFA] py-14 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF007A]/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#FF6B00]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="mb-8 max-w-2xl space-y-2">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
            <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
            {data.pretitle}
          </p>
          <h2 className="font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            {data.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{data.desc}</p>
        </MotionWrapper>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const isActive = activeCategory === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => handleSelectCategory(filter.value)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition sm:text-sm ${
                  isActive
                    ? 'bg-gradient-to-r from-[#FF007A] to-[#FF6B00] text-white shadow-sm'
                    : 'border border-stone-200 bg-white text-slate-700 hover:border-[#FF007A]/40 hover:text-[#FF007A]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Mobile View: 1 Card in Front + Arrow Slide Controls */}
        {activeMobileItem && (
          <div className="space-y-4 md:hidden">
            <GalleryCard
              item={activeMobileItem}
              index={safeMobileIndex}
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
            />

            {filteredItems.length > 1 && (
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handlePrevMobile}
                  aria-label="Previous photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-800 shadow-xs transition hover:border-[#FF007A] hover:text-[#FF007A]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <span className="text-xs font-semibold text-slate-600">
                  {safeMobileIndex + 1} / {filteredItems.length}
                </span>

                <button
                  type="button"
                  onClick={handleNextMobile}
                  aria-label="Next photo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-slate-800 shadow-xs transition hover:border-[#FF007A] hover:text-[#FF007A]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tablet & Desktop Grid */}
        <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <MotionWrapper key={`${item.title}-${idx}`} delay={idx * 0.05}>
              <GalleryCard
                item={item}
                index={idx}
                onOpenLightbox={(openIdx) => setLightboxIndex(openIdx)}
              />
            </MotionWrapper>
          ))}
        </div>
      </div>

      {/* Lightbox Modal on Click with Prev / Next Slide */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close enlarged photo"
              className="absolute top-3.5 right-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/80 text-white transition hover:bg-[#FF007A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative bg-slate-950">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="max-h-[72vh] w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevLightbox}
                    aria-label="Previous slide"
                    className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md transition hover:bg-[#FF007A] hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextLightbox}
                    aria-label="Next slide"
                    className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md transition hover:bg-[#FF007A] hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 sm:px-6">
              <div>
                <span className="inline-block rounded-full border border-[#FF007A]/20 bg-[#FFF5FA] px-2.5 py-0.5 text-[11px] font-bold text-[#FF007A] capitalize">
                  {activeLightboxItem.category}
                </span>
                <h3 className="mt-1 font-serif text-lg font-bold text-slate-900 sm:text-xl">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">{activeLightboxItem.body}</p>
              </div>
              <span className="text-xs font-bold text-slate-500">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default function GalleryPage() {
  const galleryData = studio.Gallery?.variants?.RiyaStudioGallery1;

  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        title={galleryData?.title ?? 'Gallery'}
      />
      <GallerySection data={galleryData} />
    </>
  );
}