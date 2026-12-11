'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';
import { CaseStudiesVariantData, CaseStudyItem } from '@/types/website';

interface CaseStudiesProps {
  data: CaseStudiesVariantData;
  limit?: number;
}

function CaseStudyCard({ study }: { study: CaseStudyItem }) {
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#FF007A]/40 hover:shadow-lg hover:shadow-[#FF007A]/10 focus-visible:ring-2 focus-visible:ring-[#FF007A] focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* Image with overlaid chips */}
      <div className="relative overflow-hidden">
        <img
          src={study.image}
          alt={study.alt}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#7B2CBF] shadow-sm backdrop-blur">
          {study.category}
        </span>
        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#FF007A] to-[#FF6B00] px-2.5 py-0.5 text-[11px] font-bold text-white shadow-md">
          <TrendingUp className="h-3 w-3" />
          {study.gainStat}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base leading-snug font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#FF007A]">
          {study.title}
        </h3>
        <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-slate-600">
          {study.summary}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
          <p className="text-slate-500">
            {study.vehicle} • {study.duration}
          </p>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#FF007A] opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none" />
        </div>
      </div>
    </Link>
  );
}

export default function CaseStudies({ data, limit }: CaseStudiesProps) {
  const [mobileIndex, setMobileIndex] = useState(0);

  const items =
    typeof limit === 'number' ? data.caseStudyItems.slice(0, limit) : data.caseStudyItems;
  const safeMobileIndex = items.length > 0 ? Math.min(mobileIndex, items.length - 1) : 0;
  const activeMobileStudy = items[safeMobileIndex];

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
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[#7B2CBF]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionWrapper className="mb-6 flex flex-wrap items-end justify-between gap-3">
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

        {/* Mobile View: 1 Card in Front + Left/Right Arrow Slide */}
        {activeMobileStudy && (
          <div className="space-y-4 sm:hidden">
            <CaseStudyCard study={activeMobileStudy} />

            {items.length > 1 && (
              <div className="flex items-center justify-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous case study"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-xs transition hover:border-[#FF007A] hover:text-[#FF007A] active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next case study"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-xs transition hover:border-[#FF007A] hover:text-[#FF007A] active:scale-95"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tablet & Desktop Grid */}
        <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {items.map((study, idx) => (
            <MotionWrapper key={study.slug} delay={idx * 0.06}>
              <CaseStudyCard study={study} />
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
