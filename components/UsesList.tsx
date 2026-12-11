'use client';

import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';
import { UsesVariantData } from '@/types/website';

export interface UsesItemWithImage {
  name: string;
  detail: string;
  image?: string;
  alt?: string;
}

export interface ExtendedUsesVariantData extends Omit<UsesVariantData, 'items'> {
  items: UsesItemWithImage[];
}

interface UsesListProps {
  data: ExtendedUsesVariantData;
}

function UseCardImage({ src, alt, title }: { src?: string; alt?: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-[#FAF9F6] text-slate-400">
        <ImageIcon className="h-6 w-6 text-[#FF007A]/60" />
        <span className="text-[11px] font-medium text-slate-500">Image: {title}</span>
      </div>
    );
  }

  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-[#FAF9F6]">
      <img
        src={src}
        alt={alt || title}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

export default function UsesList({ data }: UsesListProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-12 sm:py-16">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, idx) => (
            <MotionWrapper key={item.name} delay={idx * 0.06}>
              <div className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#FF007A]/40 hover:shadow-md">
                <UseCardImage src={item.image} alt={item.alt} title={item.name} />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#FF007A]/25 bg-[#FF007A]/10 px-2.5 py-0.5 text-[11px] font-extrabold text-[#FF007A]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-slate-900">{item.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}