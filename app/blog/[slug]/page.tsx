import Link from 'next/link';
import { CheckCircle2, Calendar, Clock, ArrowLeft, BookOpen } from 'lucide-react';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import MotionWrapper from '@/components/MotionWrapper';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export function generateStaticParams() {
  return studio.Blog.variants.RiyaStudioBlog1.blogItems.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blogData = studio.Blog.variants.RiyaStudioBlog1;
  const config = studio.BlogDetail.variants.RiyaStudioBlogDetail1;

  const post =
    blogData.blogItems.find((entry) => entry.slug === slug) ?? blogData.blogItems[0];

  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={post.category}
        title={post.title}
        desc={post.excerpt}
      />

      <article className="relative overflow-x-clip bg-[#FCFBFA] py-12 sm:py-16 lg:py-20">
        {/* Soft Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF007A]/[0.06] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#FF6B00]/[0.07] blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Main Article Column */}
          <MotionWrapper className="space-y-6 sm:space-y-8 lg:col-span-8">
            {/* Top Meta Strip */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:gap-3">
              <span className="rounded-full border border-[#FF007A]/20 bg-[#FFF5FA] px-3.5 py-1 font-bold text-[#FF007A]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200/90 bg-white px-3 py-1 font-medium text-slate-600 shadow-2xs">
                <Calendar className="h-3.5 w-3.5 text-[#FF6B00]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200/90 bg-white px-3 py-1 font-medium text-slate-600 shadow-2xs">
                <Clock className="h-3.5 w-3.5 text-[#FF007A]" />
                {post.readTime}
              </span>
            </div>

            {/* Cover Image Card */}
            <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-2 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)] sm:rounded-3xl sm:p-2.5">
              <img
                src={post.image}
                alt={post.alt}
                className="aspect-[16/10] w-full rounded-xl object-cover sm:aspect-[16/9] sm:rounded-2xl"
              />
            </div>

            {/* Editorial Content Card */}
            <div className="space-y-5 rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] sm:rounded-3xl sm:p-8">
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
                <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
                {post.category}
              </p>

              <h2 className="font-serif text-2xl leading-snug font-bold text-slate-900 sm:text-3xl lg:text-4xl">
                {post.title}
              </h2>

              <p className="rounded-2xl border border-stone-200/70 bg-[#FAF8F4] p-4 text-sm leading-relaxed font-medium text-slate-700 sm:text-base">
                {post.excerpt}
              </p>

              <div className="space-y-4 pt-1 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                {post.content.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            {/* Key Takeaways Card */}
            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)]">
              <h3 className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
                <BookOpen className="h-4 w-4 text-[#FF007A]" />
                Key Takeaways
              </h3>
              <ul className="mt-4 space-y-2.5">
                {post.keyTakeaways?.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF007A]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Author Note */}
            <div className="rounded-2xl border border-stone-200/80 bg-[#FAF8F4] px-5 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {config.authorBio}
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/blog"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-2xs transition hover:border-[#FF007A]/40 hover:text-[#FF007A] sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4" />
                {config.backButtonText}
              </Link>
              <Link
                href={config.ctaButton.href}
                className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#FF007A] via-[#FF5E00] to-[#FF6B00] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95 sm:w-auto"
              >
                {config.ctaButton.label}
              </Link>
            </div>
          </MotionWrapper>

          {/* Sticky Right Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <div className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)]">
              <p className="text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
                More From Journal
              </p>
              <ul className="mt-4 space-y-2">
                {blogData.blogItems.map((entry) => {
                  const isActive = entry.slug === post.slug;
                  return (
                    <li key={entry.slug}>
                      <Link
                        href={entry.href || `/blog/${entry.slug}`}
                        className={`block rounded-xl px-3.5 py-2.5 text-sm transition ${
                          isActive
                            ? 'border border-[#FF007A]/20 bg-[#FFF5FA] font-semibold text-[#FF007A]'
                            : 'text-slate-600 hover:bg-[#FAF8F4] hover:text-slate-900'
                        }`}
                      >
                        <span className="block">{entry.title}</span>
                        <span className="mt-0.5 block text-[11px] font-medium text-slate-400">
                          {entry.category} • {entry.readTime}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}