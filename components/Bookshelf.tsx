import MotionWrapper from '@/components/MotionWrapper';
import { TimelineVariantData } from '@/types/website';

interface ExperienceProps {
  data: TimelineVariantData;
}

export default function Experience({ data }: ExperienceProps) {
  return (
    <section className="relative overflow-hidden bg-[#FCFBFA] py-12 sm:py-16">
      <style>{`
        @keyframes ex-draw {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        @keyframes ex-ring {
          0% { transform: scale(1); opacity: 0.45; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes ex-float-a {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(28px, 18px, 0) scale(1.08); }
        }
        @keyframes ex-float-b {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-32px, -16px, 0) scale(1.1); }
        }
        .ex-line { animation: ex-draw 1.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .ex-ring { animation: ex-ring 2.8s ease-out infinite; }
        .ex-blob-a { animation: ex-float-a 16s ease-in-out infinite; }
        .ex-blob-b { animation: ex-float-b 20s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .ex-line, .ex-ring, .ex-blob-a, .ex-blob-b { animation: none; }
        }
      `}</style>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="ex-blob-a absolute top-8 -left-24 h-72 w-72 rounded-full bg-[#FF007A]/[0.06] blur-3xl" />
        <div className="ex-blob-b absolute -right-24 bottom-8 h-80 w-80 rounded-full bg-[#FF6B00]/[0.07] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="mb-8 max-w-2xl space-y-2">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
            <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
            {data.pretitle}
          </p>
          <h2 className="font-serif text-2xl leading-tight font-bold text-slate-900 sm:text-3xl lg:text-[2.1rem]">
            {data.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">{data.desc}</p>
        </MotionWrapper>

        <ol className="relative space-y-5 pl-9">
          <span
            aria-hidden="true"
            className="ex-line absolute top-3 bottom-3 left-[11px] w-px origin-top bg-gradient-to-b from-[#FF007A]/70 via-[#FF6B00]/60 to-amber-300"
          />

          {data.items.map((item, idx) => (
            <li key={item.title} className="group relative">
              <span
                aria-hidden="true"
                className="absolute top-5 -left-9 flex h-6 w-6 items-center justify-center"
              >
                <span
                  className="ex-ring absolute h-3 w-3 rounded-full bg-[#FF007A]/70"
                  style={{ animationDelay: `${idx * 0.45}s` }}
                />
                <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-[#FF007A] to-[#FF6B00] ring-4 ring-[#FCFBFA] transition-transform duration-300 group-hover:scale-125 motion-reduce:transition-none" />
              </span>

              <MotionWrapper delay={idx * 0.06}>
                <div className="relative overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-[#FF007A]/35 hover:shadow-[0_12px_28px_-10px_rgba(255,0,122,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-full w-1 origin-top scale-y-[0.25] bg-gradient-to-b from-[#FF007A] to-[#FF6B00] transition-transform duration-500 group-hover:scale-y-100 motion-reduce:transition-none"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                    <h3 className="text-base font-bold text-slate-900 sm:text-lg">{item.title}</h3>
                    <span className="rounded-full border border-[#FF007A]/20 bg-[#FFF5FA] px-3 py-0.5 text-[11px] font-bold tracking-wide text-[#FF007A]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] font-semibold text-[#E05A00]">{item.subtitle}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-600 sm:text-sm">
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