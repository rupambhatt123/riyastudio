import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';
import { AboutVariantData } from '@/types/website';

interface AboutProps {
  data: AboutVariantData;
}

export default function About({ data }: AboutProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-10 sm:py-14">
      {/* soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Image */}
          <MotionWrapper className="lg:col-span-5">
            <div className="group relative mx-auto max-w-md lg:max-w-none">
              {/* offset accent frame */}
              <div
                aria-hidden
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-3xl border border-[#FF007A]/30 transition-transform duration-500 group-hover:translate-x-3.5 group-hover:translate-y-3.5 motion-reduce:transition-none"
              />
              <div className="relative overflow-hidden rounded-3xl bg-white p-2 shadow-lg shadow-slate-900/5 ring-1 ring-slate-200/70">
                <img
                  src={data.sideImage}
                  alt={data.sideImageTitle}
                  loading="lazy"
                  className="aspect-[5/4] w-full rounded-2xl object-cover object-top origin-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>

              {/* experience badge */}
              <div className="absolute -bottom-3 left-4 flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-2.5 shadow-md shadow-slate-900/10 ring-1 ring-slate-200/70 backdrop-blur sm:left-6">
                <span className="bg-gradient-to-r from-[#FF007A] to-[#FF6B00] bg-clip-text text-2xl leading-none font-extrabold text-transparent">
                  {data.experienceYears}
                </span>
                <span className="max-w-[7rem] text-[11px] leading-tight font-medium text-slate-600">
                  {data.experienceLabel}
                </span>
              </div>
            </div>
          </MotionWrapper>

          {/* Content */}
          <MotionWrapper delay={0.1} className="space-y-4 lg:col-span-7">
            <div className="space-y-2">
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
                <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
                {data.pretitle}
              </p>
              <h2 className="font-serif text-2xl leading-tight font-bold text-slate-900 sm:text-3xl lg:text-[2rem]">
                {data.title}
              </h2>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {data.desc}
            </p>

            <ul className="grid gap-x-5 gap-y-2 sm:grid-cols-2">
              {data.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF007A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* stats strip */}
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-slate-200/70 ring-1 ring-slate-200/70 sm:grid-cols-4">
              {data.stats.map((st) => (
                <div
                  key={st.label}
                  className="bg-white px-3.5 py-2.5 transition-colors duration-300 hover:bg-[#FF007A]/[0.04]"
                >
                  <p className="text-base font-extrabold text-slate-900 sm:text-lg">{st.value}</p>
                  <p className="text-[11px] text-slate-500">{st.label}</p>
                </div>
              ))}
            </div>

            {/* buttons: first is primary, rest are secondary */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {data.buttons.map((btn, i) => (
                <Link
                  key={btn.href}
                  href={btn.href}
                  className={
                    i === 0
                      ? 'group/btn inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF007A] to-[#FF4D4D] px-4.5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#FF007A]/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#FF007A]/30 focus-visible:ring-2 focus-visible:ring-[#FF007A] focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0'
                      : 'group/btn inline-flex items-center gap-1.5 rounded-xl border border-[#FF007A]/35 bg-white/60 px-4.5 py-2.5 text-sm font-bold text-[#FF007A] transition duration-300 hover:bg-[#FF007A] hover:text-white focus-visible:ring-2 focus-visible:ring-[#FF007A] focus-visible:ring-offset-2 focus-visible:outline-none'
                  }
                >
                  {btn.label}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1 motion-reduce:transition-none" />
                </Link>
              ))}
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}