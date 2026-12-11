'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { HeaderVariantData } from '@/types/website';

interface NavBarProps {
  data: HeaderVariantData & { logoImage?: string };
}

export default function NavBar({ data }: NavBarProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpenMenu, setMobileOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const brandPrefix = data.logo.endsWith(data.highlightWord)
    ? data.logo.slice(0, data.logo.length - data.highlightWord.length)
    : data.logo;

  const hasLogoImage = Boolean(data.logoImage) && !imgError;

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0D19]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => {
            setOpenMenu(null);
            setMobileOpenMenu(null);
            setMobileOpen(false);
          }}
          className="group flex shrink-0 items-center gap-3"
        >
          {hasLogoImage ? (
            <img
              src={data.logoImage}
              alt={data.logo || 'Logo'}
              onError={() => setImgError(true)}
              className="h-12 w-auto max-w-[190px] rounded-xl object-contain transition duration-300 group-hover:scale-105 sm:h-14 sm:max-w-[220px] lg:h-16"
            />
          ) : (
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF007A] via-[#FF5E00] to-[#FF9E00] p-[2px] sm:h-14 sm:w-14">
              <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#0B0D19] text-xl font-black text-white">
                R
              </span>
            </span>
          )}

          {!hasLogoImage && (
            <div className="leading-tight whitespace-nowrap">
              <span className="block text-lg font-extrabold tracking-tight text-white sm:text-xl">
                {brandPrefix}
                <span className="bg-gradient-to-r from-[#FF007A] to-[#FF6B00] bg-clip-text text-transparent">
                  {data.highlightWord}
                </span>
              </span>
              <span className="hidden text-[10px] font-bold tracking-[0.16em] text-slate-400 uppercase xl:block">
                {data.tagline}
              </span>
            </div>
          )}
        </Link>

        {/* Desktop Links */}
        <nav
          ref={navRef}
          aria-label="Main Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {data.menu.map((item) => {
            const hasSubmenu = Boolean(item.hasDropdown && item.children && item.children.length > 0);
            const isOpen = openMenu === item.label;

            if (!hasSubmenu) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpenMenu(null)}
                  className="rounded-lg px-2.5 py-2 text-[13px] font-semibold whitespace-nowrap text-slate-200 transition hover:bg-white/10 hover:text-[#FF007A]"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative flex items-center"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpenMenu(null)}
                  className="rounded-l-lg py-2 pr-1 pl-2.5 text-[13px] font-semibold whitespace-nowrap text-slate-200 transition hover:bg-white/10 hover:text-[#FF007A]"
                >
                  {item.label}
                </Link>

                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={`Toggle ${item.label} submenu`}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setOpenMenu((prev) => (prev === item.label ? null : item.label));
                  }}
                  className="rounded-r-lg py-2 pr-2 pl-1 text-slate-200 transition hover:bg-white/10 hover:text-[#FF007A]"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#FF007A]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && item.children && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 z-50 pt-1.5"
                    >
                      <div className="w-60 rounded-2xl border border-white/15 bg-[#12162C] p-2 shadow-2xl shadow-black/60">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setOpenMenu(null)}
                            className="block rounded-xl px-3.5 py-2 text-sm font-medium whitespace-nowrap text-slate-200 transition hover:bg-[#FF007A]/15 hover:text-[#FF007A]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Link
            href={data.sosButton.href}
            onClick={() => setOpenMenu(null)}
            className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold tracking-wider whitespace-nowrap text-slate-100 uppercase transition hover:border-[#FF007A] hover:text-[#FF007A]"
          >
            {data.sosButton.label}
          </Link>
          {data.buttons.map((btn) => (
            <Link
              key={btn.href}
              href={btn.href}
              onClick={() => setOpenMenu(null)}
              className="rounded-full bg-gradient-to-r from-[#FF007A] via-[#FF5E00] to-[#FF6B00] px-4 py-2 text-xs font-bold tracking-wide whitespace-nowrap text-white shadow-sm transition hover:opacity-95"
            >
              {btn.label}
            </Link>
          ))}
        </div>

        {/* Mobile / Tablet Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0B0D19] lg:hidden"
          >
            <div className="space-y-1.5 px-4 py-4">
              {data.menu.map((item) => {
                const hasSubmenu = Boolean(item.hasDropdown && item.children && item.children.length > 0);
                const isSubOpen = mobileOpenMenu === item.label;

                if (!hasSubmenu) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => {
                        setMobileOpenMenu(null);
                        setMobileOpen(false);
                      }}
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-white hover:bg-white/10"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center justify-between rounded-lg pr-1 hover:bg-white/10">
                      <Link
                        href={item.href}
                        onClick={() => {
                          setMobileOpenMenu(null);
                          setMobileOpen(false);
                        }}
                        className="flex-1 px-3 py-2 text-sm font-semibold text-white"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-expanded={isSubOpen}
                        aria-label={`Toggle ${item.label} dropdown`}
                        onClick={() =>
                          setMobileOpenMenu((prev) => (prev === item.label ? null : item.label))
                        }
                        className="rounded-lg p-2 text-slate-300 hover:text-[#FF007A]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isSubOpen ? 'rotate-180 text-[#FF007A]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isSubOpen && item.children && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="ml-3 space-y-1 overflow-hidden border-l border-[#FF007A]/40 pl-3"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => {
                                setMobileOpenMenu(null);
                                setMobileOpen(false);
                              }}
                              className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-[#FF007A]"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="flex flex-wrap gap-2 pt-2">
                <Link
                  href={data.sosButton.href}
                  onClick={() => {
                    setMobileOpenMenu(null);
                    setMobileOpen(false);
                  }}
                  className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-bold whitespace-nowrap text-slate-100"
                >
                  {data.sosButton.label}
                </Link>
                {data.buttons.map((btn) => (
                  <Link
                    key={btn.href}
                    href={btn.href}
                    onClick={() => {
                      setMobileOpenMenu(null);
                      setMobileOpen(false);
                    }}
                    className="rounded-full bg-gradient-to-r from-[#FF007A] to-[#FF6B00] px-4 py-2 text-xs font-bold whitespace-nowrap text-white"
                  >
                    {btn.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
