import MotionWrapper from '@/components/MotionWrapper';
import { NowVariantData } from '@/types/website';

interface NowSectionProps {
  data: NowVariantData;
}

export default function NowSection({ data }: NowSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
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

        <div className="grid gap-6 md:grid-cols-2">
          {data.items.map((item, idx) => (
            <MotionWrapper key={item.title} delay={idx * 0.06}>
              <div className="h-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#FF007A]/40 hover:shadow-md">
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${
                    idx % 2 === 0
                      ? 'border-[#FF007A]/25 bg-[#FF007A]/10 text-[#FF007A]'
                      : 'border-[#FF6B00]/25 bg-[#FF6B00]/10 text-[#D95300]'
                  }`}
                >
                  {item.status}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}