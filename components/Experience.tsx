import MotionWrapper from '@/components/MotionWrapper';
import { TimelineVariantData } from '@/types/website';

interface ExperienceProps {
  data: TimelineVariantData;
}

export default function Experience({ data }: ExperienceProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-10 sm:py-14">
      {/* Keyframes for this section (decorative motion only) */}
      <style>{`
        @keyframes ex-draw {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        @keyframes ex-ring {
          0% { transform: scale(1); opacity: 0.55; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes ex-float-a {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(36px, 24px, 0) scale(1.12); }
        }
        @keyframes ex-float-b {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-40px, -20px, 0) scale(1.15); }
        }
        .ex-line { animation: ex-draw 1.8s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .ex-ring { animation: ex-ring 2.8s ease-out infinite; }
        .ex-blob-a { animation: ex-float-a 16s ease-in-out infinite; }
        .ex-blob-b { animation: ex-float-b 20s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .ex-line, .ex-ring, .ex-blob-a, .ex-blob-b { animation: none; }
        }
      `}</style>

      {/* ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="ex-blob-a absolute top-10 -left-20 h-64 w-64 rounded-full bg-[#FF007A]/10 blur-3xl" />
        <div className="ex-blob-b absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionWrapper className="mb-7 max-w-2xl space-y-2">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
            <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
            {data.pretitle}
          </p>
          <h2 className="font-serif text-2xl leading-tight font-bold text-slate-900 sm:text-3xl lg:text-[2rem]">
            {data.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{data.desc}</p>
        </MotionWrapper>

        {/* Timeline */}
        <ol className="relative space-y-4 pl-9">
          {/* the line draws itself from top to bottom */}
          <span
            aria-hidden
            className="ex-line absolute top-3 bottom-3 left-[11px] w-px origin-top bg-gradient-to-b from-[#FF007A] via-[#FF5E00] to-[#FF9E00]"
          />

          {data.items.map((item, idx) => (
            <li key={item.title} className="group relative">
              {/* node */}
              <span
                aria-hidden
                className="absolute top-5 -left-9 flex h-6 w-6 items-center justify-center"
              >
                <span
                  className="ex-ring absolute h-3 w-3 rounded-full bg-[#FF007A]"
                  style={{ animationDelay: `${idx * 0.45}s` }}
                />
                <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-[#FF007A] to-[#FF6B00] ring-4 ring-[#FAF9F6] transition-transform duration-300 group-hover:scale-125 motion-reduce:transition-none" />
              </span>

              <MotionWrapper delay={idx * 0.06}>
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#FF007A]/40 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5">
                  {/* left accent bar grows on hover */}
                  <span
                    aria-hidden
                    className="absolute top-0 left-0 h-full w-1 origin-top scale-y-[0.3] bg-gradient-to-b from-[#FF007A] to-[#FF6B00] transition-transform duration-500 group-hover:scale-y-100 motion-reduce:transition-none"
                  />
                  {/* soft corner glow on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#FF007A]/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div className="relative flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <h3 className="text-base font-bold text-slate-900 sm:text-lg">{item.title}</h3>
                    <span className="rounded-full border border-[#FF007A]/25 bg-[#FF007A]/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#FF007A]">
                      {item.period}
                    </span>
                  </div>
                  <p className="relative mt-0.5 text-[13px] font-semibold text-[#FF6B00]">
                    {item.subtitle}
                  </p>
                  <p className="relative mt-1.5 text-[13px] leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </MotionWrapper>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}