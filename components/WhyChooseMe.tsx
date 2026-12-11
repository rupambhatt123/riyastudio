import MotionWrapper from '@/components/MotionWrapper';
import { WhyChooseUsVariantData } from '@/types/website';

interface WhyChooseMeProps {
  data: WhyChooseUsVariantData;
}

const cardStyles = [
  {
    card: 'border-[#FF007A]/20 hover:border-[#FF007A]/60 hover:shadow-[#FF007A]/15',
    bar: 'from-[#FF007A] to-[#FF6B00]',
    chip: 'from-[#FF007A] to-[#FF6B00]',
  },
  {
    card: 'border-[#FF6B00]/20 hover:border-[#FF6B00]/60 hover:shadow-[#FF6B00]/15',
    bar: 'from-[#FF6B00] to-[#FFB000]',
    chip: 'from-[#FF6B00] to-[#FF007A]',
  },
  {
    card: 'border-[#7B2CBF]/20 hover:border-[#7B2CBF]/60 hover:shadow-[#7B2CBF]/15',
    bar: 'from-[#7B2CBF] to-[#FF007A]',
    chip: 'from-[#7B2CBF] to-[#FF007A]',
  },
  {
    card: 'border-slate-200 hover:border-slate-400 hover:shadow-slate-400/15',
    bar: 'from-slate-500 to-slate-300',
    chip: 'from-slate-700 to-slate-500',
  },
];

export default function WhyChooseMe({ data }: WhyChooseMeProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-10 sm:py-14">
      {/* Animated background (decorative only) */}
      <style>{`
        @keyframes wcm-float-a {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(40px, 30px, 0) scale(1.12); }
        }
        @keyframes wcm-float-b {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-50px, -24px, 0) scale(1.1); }
        }
        @keyframes wcm-float-c {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(24px, -36px, 0) scale(1.15); }
        }
        .wcm-blob-a { animation: wcm-float-a 14s ease-in-out infinite; }
        .wcm-blob-b { animation: wcm-float-b 18s ease-in-out infinite; }
        .wcm-blob-c { animation: wcm-float-c 16s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .wcm-blob-a, .wcm-blob-b, .wcm-blob-c { animation: none; }
        }
      `}</style>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="wcm-blob-a absolute -top-20 -left-16 h-72 w-72 rounded-full bg-[#FF007A]/12 blur-3xl" />
        <div className="wcm-blob-b absolute top-1/3 -right-20 h-80 w-80 rounded-full bg-[#FF6B00]/12 blur-3xl" />
        <div className="wcm-blob-c absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#7B2CBF]/10 blur-3xl" />
        {/* faint dot grid, fades out toward the bottom */}
        <div
          className="absolute inset-0 opacity-[0.35] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
          style={{
            backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="mb-7 max-w-2xl space-y-2">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#FF007A] uppercase">
            <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
            {data.pretitle}
          </p>
          <h2 className="font-serif text-2xl leading-tight font-bold text-slate-900 sm:text-3xl lg:text-[2rem]">
            {data.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">{data.desc}</p>
        </MotionWrapper>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.whyChooseUsItems.map((item, idx) => {
            const style = cardStyles[idx % cardStyles.length];
            return (
              <MotionWrapper key={item.title} delay={idx * 0.06}>
                <div
                  className={`group relative h-full overflow-hidden rounded-2xl border bg-white/80 p-4 shadow-xs backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5 ${style.card}`}
                >
                  {/* top accent bar grows on hover */}
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-0.5 origin-left scale-x-[0.2] bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none ${style.bar}`}
                  />
                  <span
                    className={`inline-flex rounded-lg bg-gradient-to-r px-2.5 py-1 text-xs font-extrabold text-white shadow-sm ${style.chip}`}
                  >
                    {item.stat}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </MotionWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}