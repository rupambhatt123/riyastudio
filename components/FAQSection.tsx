'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Mail, Phone, HelpCircle } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQVariantData {
  pretitle: string;
  title: string;
  desc: string;
  sideImage?: string;
  sideImageTitle?: string;
  supportCard?: {
    title: string;
    subtitle: string;
    phone?: string;
    email?: string;
  };
  items: FAQItem[];
}

interface FAQSectionProps {
  data: FAQVariantData;
}

export default function FAQSection({ data }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [imgFailed, setImgFailed] = useState(false);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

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
        <MotionWrapper className="mb-10 max-w-2xl space-y-2">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
            <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
            {data.pretitle}
          </p>
          <h2 className="font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            {data.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{data.desc}</p>
        </MotionWrapper>

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Accordion Questions */}
          <div className="space-y-3.5 lg:col-span-7">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <MotionWrapper key={item.question} delay={idx * 0.04}>
                  <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] transition hover:border-[#FF007A]/35">
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#FAF8F4]/70 sm:px-6"
                    >
                      <span className="text-sm font-bold text-slate-900 sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#FF007A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="border-t border-stone-100 px-5 pt-3 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6">
                        {item.answer}
                      </div>
                    )}
                  </div>
                </MotionWrapper>
              );
            })}
          </div>

          {/* Right Side Image + Support Card */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            {data.sideImage && !imgFailed && (
              <div className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-2.5 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)]">
                <img
                  src={data.sideImage}
                  alt={data.sideImageTitle || data.title}
                  onError={() => setImgFailed(true)}
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
            )}

            {data.supportCard && (
              <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF5FA] text-[#FF007A]">
                  <HelpCircle className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-xl font-bold text-slate-900">
                  {data.supportCard.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {data.supportCard.subtitle}
                </p>

                <div className="mt-4 space-y-2 text-xs font-medium text-slate-700 sm:text-sm">
                  {data.supportCard.email && (
                    <a
                      href={`mailto:${data.supportCard.email}`}
                      className="flex items-center gap-2 transition hover:text-[#FF007A]"
                    >
                      <Mail className="h-4 w-4 text-[#FF6B00]" />
                      <span>{data.supportCard.email}</span>
                    </a>
                  )}
                  {data.supportCard.phone && (
                    <a
                      href={`tel:${data.supportCard.phone}`}
                      className="flex items-center gap-2 transition hover:text-[#FF007A]"
                    >
                      <Phone className="h-4 w-4 text-[#FF007A]" />
                      <span>{data.supportCard.phone}</span>
                    </a>
                  )}
                </div>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex rounded-xl bg-gradient-to-r from-[#FF007A] via-[#FF5E00] to-[#FF6B00] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
                >
                  Go to Contact
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}