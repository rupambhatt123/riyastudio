// src/components/Testimonials.tsx
import { Quote } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';
import { TestimonialsVariantData } from '@/types/website';

interface TestimonialsProps {
  data: TestimonialsVariantData;
}

export default function Testimonials({ data }: TestimonialsProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-10 sm:py-14">
      {/* soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionWrapper className="mb-6 max-w-2xl space-y-2">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
            <span className="h-px w-6 bg-gradient-to-r from-[#FF6B00] to-[#FF007A]" />
            {data.pretitle}
          </p>
          <h2 className="font-serif text-2xl leading-tight font-bold text-slate-900 sm:text-3xl lg:text-[2rem]">
            {data.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{data.desc}</p>
        </MotionWrapper>

        {/* Testimonials */}
        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {data.items.map((item, idx) => (
            <MotionWrapper key={item.name} delay={idx * 0.07}>
              <blockquote className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white/85 p-5 shadow-xs backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#FF007A]/40 hover:bg-white hover:shadow-lg hover:shadow-[#FF007A]/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                {/* accent bar on the left, grows taller on hover */}
                <span
                  aria-hidden
                  className="absolute top-5 left-0 h-8 w-1 origin-top rounded-r-full bg-gradient-to-b from-[#FF007A] to-[#FF6B00] transition-transform duration-500 group-hover:scale-y-[1.8] motion-reduce:transition-none"
                />
                {/* decorative quote mark */}
                <Quote
                  aria-hidden
                  className="absolute top-4 right-4 h-8 w-8 rotate-180 text-[#FF007A]/10 transition-colors duration-300 group-hover:text-[#FF007A]/20"
                />

                <p className="relative font-serif text-[15px] leading-relaxed text-slate-800 sm:text-base">
                  “{item.review}”
                </p>

                <footer className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-3.5">
                  <span className="rounded-full bg-gradient-to-br from-[#FF007A] to-[#FF6B00] p-0.5">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-9 w-9 rounded-full border-2 border-white object-cover"
                    />
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                    <p className="mt-0.5 text-xs font-medium text-[#FF007A]">{item.role}</p>
                  </div>
                </footer>
              </blockquote>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}