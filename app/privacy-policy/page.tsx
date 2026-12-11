import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import MotionWrapper from '@/components/MotionWrapper';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function PrivacyPolicyPage() {
  const legal = studio.Legal.variants.RiyaStudioPrivacyPolicy1;

  return (
    <div className="bg-[#FAF9F6] text-slate-900">
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={legal.pretitle}
        title={legal.title}
        desc={legal.sections[0]?.body ?? ''}
      />
      <section className="relative overflow-hidden py-14 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          {legal.sections.map((sec, idx) => (
            <MotionWrapper key={sec.heading} delay={idx * 0.05}>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition duration-300 hover:border-[#FF007A]/35 hover:shadow-md hover:shadow-[#FF007A]/5">
                <h2 className="font-serif text-lg font-bold text-slate-900 sm:text-xl">
                  <span className="bg-gradient-to-r from-[#FF007A] to-[#FF6B00] bg-clip-text text-transparent">
                    {sec.heading}
                  </span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{sec.body}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </section>
    </div>
  );
}