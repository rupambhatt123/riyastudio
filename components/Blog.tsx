'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';
import { BlogVariantData } from '@/types/website';

interface BlogProps {
  data: BlogVariantData;
  limit?: number;
}

type BlogCardItem = {
  slug: string;
  href?: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  alt: string;
};

function BlogPostCard({ post }: { post: BlogCardItem }) {
  const postHref = post.href || `/journal/${post.slug}`;

  return (
    <Link
      href={postHref}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#FF007A]/40 hover:shadow-lg hover:shadow-[#FF007A]/10 focus-visible:ring-2 focus-visible:ring-[#FF007A] focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {/* Image with category chip */}
      <div className="relative overflow-hidden">
        <img
          src={post.image}
          alt={post.alt}
          loading="lazy"
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#FF007A] shadow-sm backdrop-blur">
          {post.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-medium text-slate-500">{post.date}</p>
        <h3 className="mt-1 text-base leading-snug font-bold text-slate-900 transition-colors duration-300 group-hover:text-[#FF007A]">
          {post.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#FF007A] opacity-0 transition duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none" />
        </div>
      </div>
    </Link>
  );
}

export default function Blog({ data, limit }: BlogProps) {
  const [mobileIndex, setMobileIndex] = useState(0);

const blogData = data as BlogVariantData & { blogItems?: BlogCardItem[]; posts?: BlogCardItem[] };
const rawItems = blogData.blogItems ?? blogData.posts ?? [];  const posts = typeof limit === 'number' ? rawItems.slice(0, limit) : rawItems;
  const safeIndex = posts.length > 0 ? Math.min(mobileIndex, posts.length - 1) : 0;
  const activePost = posts[safeIndex];
  const primaryButton = data.buttons?.[0];

  const handlePrev = () => {
    if (posts.length === 0) return;
    setMobileIndex((prev) => (prev - 1 + posts.length) % posts.length);
  };

  const handleNext = () => {
    if (posts.length === 0) return;
    setMobileIndex((prev) => (prev + 1) % posts.length);
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-10 sm:py-14">
      {/* Soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <MotionWrapper className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl space-y-2">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#FF6B00] uppercase">
              <span className="h-px w-6 bg-gradient-to-r from-[#FF6B00] to-[#FF007A]" />
              {data.pretitle}
            </p>
            <h2 className="font-serif text-2xl leading-tight font-bold text-slate-900 sm:text-3xl lg:text-[2rem]">
              {data.title}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">{data.desc}</p>
          </div>
          {primaryButton && (
            <Link
              href={primaryButton.href}
              className="group/link inline-flex items-center gap-1.5 text-sm font-bold text-[#FF007A] transition-colors hover:text-[#FF6B00] focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#FF007A] focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              {primaryButton.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1 motion-reduce:transition-none" />
            </Link>
          )}
        </MotionWrapper>

        {/* Mobile View: 1 Card in Front + Left/Right Arrow Slide */}
        {activePost && (
          <div className="space-y-4 sm:hidden">
            <BlogPostCard post={activePost} />

            {posts.length > 1 && (
              <div className="flex items-center justify-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous journal post"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-xs transition hover:border-[#FF007A] hover:text-[#FF007A] active:scale-95"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next journal post"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-xs transition hover:border-[#FF007A] hover:text-[#FF007A] active:scale-95"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tablet & Desktop Grid */}
        <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {posts.map((post, idx) => (
            <MotionWrapper key={post.slug} delay={idx * 0.06}>
              <BlogPostCard post={post} />
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}

