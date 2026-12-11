'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BannerVariantData } from '@/types/website';

interface HeroProps {
  data: BannerVariantData;
}

export default function Hero({ data }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const slidesCount = data.slides?.length ?? 0;

  useEffect(() => {
    if (slidesCount <= 1) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slidesCount);
    }, 4500);
    return () => clearInterval(interval);
  }, [slidesCount]);

  const currentSlide = data.slides?.[activeSlide] ?? data.slides?.[0];

  return (
    <section
      style={{ overflowAnchor: 'none' }}
      className="relative flex min-h-[540px] w-full items-end overflow-x-clip bg-[#FAF8F3] sm:min-h-[600px] lg:h-[calc(100vh-104px)] lg:min-h-[560px] lg:items-center"
    >
      {/* Phone / Tablet Background Image with Smooth Readability Scrim */}
      {slidesCount > 0 && (
        <div className="pointer-events-none absolute inset-0 lg:hidden">
          {data.slides.map((slide, idx) => (
            <img
              key={`mobile-bg-${slide.backgroundImage}-${idx}`}
              src={slide.backgroundImage}
              alt={slide.titleStart || data.backgroundImageTitle}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-in-out ${
                activeSlide === idx ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {/* Smooth light gradient so photo stays visible on top & text stays crisp below */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#FAF8F3]/15 via-[#FAF8F3]/65 to-[#FAF8F3]/95"
          />
        </div>
      )}

      {/* Desktop Right Image with Only Subtle Left-Edge Feather */}
      {slidesCount > 0 && (
        <div className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[68%]">
          {data.slides.map((slide, idx) => (
            <img
              key={`desktop-bg-${slide.backgroundImage}-${idx}`}
              src={slide.backgroundImage}
              alt={slide.titleStart || data.backgroundImageTitle}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-in-out ${
                activeSlide === idx ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}

          {/* Thin soft feather only along the left edge */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#FAF8F3] via-[#FAF8F3]/65 to-transparent"
          />
        </div>
      )}

      {/* Content Column */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-9 sm:px-6 sm:pt-32 sm:pb-12 lg:py-12 lg:px-8">
        <div className="max-w-xl space-y-4 sm:space-y-6">
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="text-3xl leading-[1.12] font-extrabold tracking-tight text-[#0E1324] sm:text-5xl lg:text-[3.65rem]"
          >
            {currentSlide ? (
              <>
                <span>{currentSlide.titleStart} </span>
                <span className="bg-gradient-to-r from-[#FF007A] via-[#FF4D4D] to-[#FF7A00] bg-clip-text text-transparent">
                  {currentSlide.titleHighlight}
                </span>
                <br />
                <span>{currentSlide.titleEnd}</span>
              </>
            ) : (
              data.title
            )}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="max-w-md text-sm leading-relaxed font-semibold text-slate-800 sm:text-lg sm:font-medium sm:text-slate-700"
          >
            {currentSlide ? currentSlide.description : data.desc}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            {data.buttons?.[0] && (
              <Link
                href={data.buttons[0].href}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF007A] via-[#FF4D4D] to-[#FF7A00] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF007A]/25 transition duration-300 hover:scale-[1.02] sm:w-auto"
              >
                <span>{data.buttons[0].label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {data.buttons?.[1] && (
              <Link
                href={data.buttons[1].href}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/95 px-6 py-3.5 text-sm font-bold text-slate-900 shadow-xs transition duration-300 hover:border-[#FF007A] sm:w-auto"
              >
                <span>{data.buttons[1].label}</span>
              </Link>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}