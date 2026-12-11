import Link from 'next/link';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import MotionWrapper from '@/components/MotionWrapper';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export function generateStaticParams() {
  return studio.CaseStudies.variants.RiyaStudioCaseStudies1.caseStudyItems.map((study) => ({
    slug: study.slug,
  }));
}

export default async function CaseStudySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseStudiesData = studio.CaseStudies.variants.RiyaStudioCaseStudies1;
  const config = studio.CaseStudyDetail.variants.RiyaStudioCaseStudyDetail1;

  const study =
    caseStudiesData.caseStudyItems.find((item) => item.slug === slug) ??
    caseStudiesData.caseStudyItems[0];

  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={study.category}
        title={study.title}
        desc={study.summary}
      />

      <section className="relative overflow-x-clip bg-[#FCFBFA] py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF007A]/[0.06] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#FF6B00]/[0.07] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <MotionWrapper className="space-y-6 lg:col-span-8">
            <div className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white p-2.5 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)]">
              <img
                src={study.image}
                alt={study.alt}
                className="aspect-[16/9] w-full rounded-2xl object-cover"
              />
            </div>

            <div className="space-y-3 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] sm:p-8">
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
                <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
                {study.category}
              </p>
              <h2 className="font-serif text-3xl font-bold text-slate-900">{config.heading}</h2>
              <p className="text-base leading-relaxed text-slate-700">{study.summary}</p>
              <p className="text-sm leading-relaxed text-slate-500">{config.overviewExtraNote}</p>
            </div>

            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)]">
              <h3 className="text-lg font-bold text-slate-900">{config.executionHeading}</h3>
              <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700">
                {study.executionSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <Link
              href={config.ctaButton.href}
              className="inline-flex rounded-xl bg-gradient-to-r from-[#FF007A] via-[#FF5E00] to-[#FF6B00] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
            >
              {config.ctaButton.label}
            </Link>
          </MotionWrapper>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <div className="space-y-3 rounded-2xl border border-stone-200/90 bg-white p-6 text-sm shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)]">
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
                {config.metricsHeading}
              </p>
              <div className="flex items-center justify-between gap-2 border-b border-stone-100 py-1.5">
                <span className="text-slate-500">{config.quickHighlightLabels.vehicle}</span>
                <span className="font-semibold text-slate-900">{study.vehicle}</span>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-stone-100 py-1.5">
                <span className="text-slate-500">{config.quickHighlightLabels.category}</span>
                <span className="font-semibold text-[#FF007A]">{study.category}</span>
              </div>
              <div className="flex items-center justify-between gap-2 border-b border-stone-100 py-1.5">
                <span className="text-slate-500">{config.quickHighlightLabels.duration}</span>
                <span className="font-semibold text-slate-900">{study.duration}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-slate-500">{config.quickHighlightLabels.result}</span>
                <span className="font-semibold text-[#E05A00]">{study.gainStat}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)]">
              <h3 className="text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
                {config.sidebarTitle}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {caseStudiesData.caseStudyItems.map((entry) => {
                  const isActive = entry.slug === study.slug;
                  return (
                    <li key={entry.slug}>
                      <Link
                        href={`/case-studies/${entry.slug}`}
                        className={`block rounded-xl px-3.5 py-2 text-sm transition ${
                          isActive
                            ? 'border border-[#FF007A]/20 bg-[#FFF5FA] font-semibold text-[#FF007A]'
                            : 'text-slate-600 hover:bg-[#FAF8F4] hover:text-slate-900'
                        }`}
                      >
                        {entry.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}