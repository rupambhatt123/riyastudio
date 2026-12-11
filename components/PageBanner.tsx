import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';
import { PageBannerVariantData } from '@/types/website';

interface PageBannerProps {
  data: PageBannerVariantData & { overlayColor?: string };
  title: string;
  pretitle?: string;
  desc?: string;
  breadcrumb?: { label: string; href?: string }[];
}

export default function PageBanner({
  data,
  title,
  pretitle,
  desc,
  breadcrumb,
}: PageBannerProps) {
  const crumbs =
    breadcrumb && breadcrumb.length > 0
      ? breadcrumb
      : [{ label: 'Home', href: '/' }, { label: title }];

  const displayPretitle = pretitle || data.pretitle;
  const displayDesc = desc || data.desc;

  return (
    <section
      className="relative overflow-x-clip border-b border-slate-200/80 bg-[#FAF9F6] py-14 sm:py-16"
      style={
        data.backgroundImage
          ? {
              backgroundImage: `url(${data.backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: data.overlayColor || 'rgba(14, 19, 36, 0.72)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="max-w-3xl space-y-3">
          {displayPretitle && (
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
              <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
              {displayPretitle}
            </p>
          )}

          <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          {displayDesc && (
            <p className="line-clamp-2 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {displayDesc}
            </p>
          )}

          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 pt-1 text-sm">
            {crumbs.map((item, idx) => {
              const isLast = idx === crumbs.length - 1;
              return (
                <span key={item.label + idx} className="inline-flex items-center gap-1.5">
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="font-medium text-slate-200 transition hover:text-[#FF007A]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="font-semibold text-[#FF6B00]">{item.label}</span>
                  )}
                  {!isLast && <ChevronRight className="h-4 w-4 text-slate-300" />}
                </span>
              );
            })}
          </nav>
        </MotionWrapper>
      </div>
    </section>
  );
}