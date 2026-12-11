'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { TopbarVariantData } from '@/types/website';

interface TopBarProps {
  data: TopbarVariantData;
}

export default function TopBar({ data }: TopBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="border-b border-slate-200/80 bg-[#F5F2EB]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-gradient-to-r from-[#FF007A] via-[#FF5E00] to-[#FF6B00] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
            STUDIO
          </span>
          <p className="font-medium text-slate-700">{data.text[0]}</p>
          <span className="hidden text-slate-400 md:inline">•</span>
          <span className="hidden text-slate-500 md:inline">{data.hours}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden text-slate-500 sm:inline">{data.email}</span>
          {data.buttons.map((btn) => (
            <Link
              key={btn.href}
              href={btn.href}
              className="font-bold text-[#FF007A] transition hover:text-[#FF6B00]"
            >
              {btn.label} →
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
}