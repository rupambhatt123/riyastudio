import Link from 'next/link';
import { Check } from 'lucide-react';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import MotionWrapper from '@/components/MotionWrapper';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export function generateStaticParams() {
  return studio.Collections.variants.RiyaStudioCollections1.collectionItems.map((item) => ({
    slug: item.slug,
  }));
}

export default async function CollectionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collectionsData = studio.Collections.variants.RiyaStudioCollections1;
  const detailConfig = studio.CollectionDetail.variants.RiyaStudioCollectionDetail1;

  const item =
    collectionsData.collectionItems.find((entry) => entry.slug === slug) ??
    collectionsData.collectionItems[0];

  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={item.category}
        title={item.title}
        desc={item.description}
      />

      <section className="relative bg-[#FCFBFA] py-14 overflow-x-clip sm:py-20">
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
                src={item.image}
                alt={item.alt}
                className="aspect-[16/9] w-full rounded-2xl object-cover"
              />
            </div>

            <div className="space-y-3 rounded-3xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] sm:p-8">
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
                <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
                {item.infoTitle}
              </p>
              <h2 className="font-serif text-3xl font-bold text-slate-900">{item.title}</h2>
              <p className="text-base leading-relaxed text-slate-700">{item.body}</p>
              <p className="text-sm leading-relaxed text-slate-500">
                {detailConfig.overviewExtraNote}
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)]">
              <h3 className="text-lg font-bold text-slate-900">
                {detailConfig.benefitsHeadingPrefix} {item.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {item.keyBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <Check className="h-4 w-4 shrink-0 text-[#FF007A]" />
                    <span>{benefit}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Check className="h-4 w-4 shrink-0 text-[#FF6B00]" />
                  <span>{detailConfig.extraChecklistItem}</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-xl bg-gradient-to-r from-[#FF007A] via-[#FF5E00] to-[#FF6B00] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
              >
                {collectionsData.detail.primaryCtaLabel}
              </Link>
              <Link
                href="/collections"
                className="rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-xs transition hover:border-[#FF007A]/40 hover:text-[#FF007A]"
              >
                {collectionsData.detail.secondaryCtaLabel}
              </Link>
            </div>
          </MotionWrapper>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)]">
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
                {detailConfig.helpCard.eyebrow}
              </p>
              <h3 className="mt-2 font-serif text-xl font-bold text-slate-900">
                {detailConfig.helpCard.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {detailConfig.helpCard.subtitle}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex rounded-xl bg-gradient-to-r from-[#FF007A] to-[#FF6B00] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:opacity-95"
              >
                {detailConfig.helpCard.buttonLabel}
              </Link>
            </div>

            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)]">
              <h3 className="text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
                {detailConfig.sidebarTitle}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {collectionsData.collectionItems.map((entry) => {
                  const isActive = entry.slug === item.slug;
                  return (
                    <li key={entry.slug}>
                      <Link
                        href={entry.button.href}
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