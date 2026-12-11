'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';
import { CollectionsVariantData, CollectionItem } from '@/types/website';

interface CollectionsProps {
  data: CollectionsVariantData;
  limit?: number;
}

function CollectionCard({ item }: { item: CollectionItem }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#FF007A]/40 hover:shadow-lg hover:shadow-[#FF007A]/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {/* Image with overlaid chips */}
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#FF6B00] shadow-sm backdrop-blur">
          {item.category}
        </span>
        <span className="absolute top-2.5 right-2.5 rounded-full bg-slate-900/75 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
          {item.price}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base leading-snug font-bold text-slate-900">{item.title}</h3>
        <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
          {item.description}
        </p>
        <Link
          href={item.button.href}
          className="group/cta mt-auto inline-flex items-center gap-1 pt-3 text-xs font-bold text-[#FF007A] transition-colors hover:text-[#FF6B00] focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#FF007A] focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          {item.button.label}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-1 motion-reduce:transition-none" />
        </Link>
      </div>
    </div>
  );
}

export default function Collections({ data, limit }: CollectionsProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [mobileIndex, setMobileIndex] = useState(0);

  const filtered =
    activeCategory === 'All'
      ? data.collectionItems
      : data.collectionItems.filter((item) => item.category === activeCategory);

  const items = typeof limit === 'number' ? filtered.slice(0, limit) : filtered;
  const safeMobileIndex = items.length > 0 ? Math.min(mobileIndex, items.length - 1) : 0;
  const activeMobileItem = items[safeMobileIndex];

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setMobileIndex(0);
  };

  const handlePrev = () => {
    if (items.length === 0) return;
    setMobileIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (items.length === 0) return;
    setMobileIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-10 sm:py-14">
      {/* Soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionWrapper className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl space-y-2">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#FF007A] uppercase">
              <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
              {data.pretitle}
            </p>
            <h2 className="font-serif text-2xl leading-tight font-bold text-slate-900 sm:text-3xl lg:text-[2rem]">
              {data.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">{data.desc}</p>
          </div>
          {data.buttons[0] && (
            <Link
              href={data.buttons[0].href}
              className="group/link inline-flex items-center gap-1.5 text-sm font-bold text-[#FF007A] transition-colors hover:text-[#FF6B00] focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#FF007A] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {data.buttons[0].label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:transition-none" />
            </Link>
          )}
        </MotionWrapper>

        {/* Category filters */}
        <div
          role="group"
          aria-label="Filter collections"
          className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {data.categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => handleCategoryChange(cat)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition duration-300 focus-visible:ring-2 focus-visible:ring-[#FF007A] focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none ${
                  active
                    ? 'bg-gradient-to-r from-[#FF007A] to-[#FF6B00] text-white shadow-md shadow-[#FF007A]/25'
                    : 'border border-slate-200 bg-white/80 text-slate-700 hover:border-[#FF007A]/60 hover:text-[#FF007A]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Mobile View: 1 Card in Front + Left/Right Arrow Slide */}
        {activeMobileItem && (
          <div className="space-y-4 sm:hidden">
            <CollectionCard item={activeMobileItem} />

            {items.length > 1 && (
              <div className="flex items-center justify-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous collection"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-xs transition hover:border-[#FF007A] hover:text-[#FF007A] active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next collection"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-xs transition hover:border-[#FF007A] hover:text-[#FF007A] active:scale-95"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tablet & Desktop Grid */}
        <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <MotionWrapper key={item.slug} delay={idx * 0.05}>
              <CollectionCard item={item} />
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}