// src/components/Newsletter.tsx
'use client';

import { useState, FormEvent } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';
import { NewsletterVariantData } from '@/types/website';

interface NewsletterProps {
  data: NewsletterVariantData;
}

export default function Newsletter({ data }: NewsletterProps) {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail('');
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-10 sm:py-14">
      {/* Keyframes for this section (decorative motion only) */}
      <style>{`
        @keyframes nl-border {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }
        @keyframes nl-float-a {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(30px, 20px, 0) scale(1.15); }
        }
        @keyframes nl-float-b {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-34px, -18px, 0) scale(1.12); }
        }
        @keyframes nl-ring {
          0% { transform: scale(1); opacity: 0.45; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        @keyframes nl-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes nl-pop {
          0% { transform: scale(0.4); opacity: 0; }
          60% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); }
        }
        .nl-border { animation: nl-border 9s linear infinite; }
        .nl-blob-a { animation: nl-float-a 12s ease-in-out infinite; }
        .nl-blob-b { animation: nl-float-b 15s ease-in-out infinite; }
        .nl-ring { animation: nl-ring 2.6s ease-out infinite; }
        .nl-bob { animation: nl-bob 3.2s ease-in-out infinite; }
        .nl-pop { animation: nl-pop 0.5s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .nl-border, .nl-blob-a, .nl-blob-b, .nl-ring, .nl-bob, .nl-pop { animation: none; }
        }
      `}</style>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          {/* animated gradient border */}
          <div className="nl-border rounded-3xl bg-[linear-gradient(110deg,#FF007A,#FF6B00,#7B2CBF,#FF007A)] bg-[length:300%_100%] p-px shadow-lg shadow-[#FF007A]/10">
            <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-gradient-to-br from-white via-[#FFF7FA] to-[#FFF4EC] p-6 sm:p-8">
              {/* floating blobs */}
              <div
                aria-hidden
                className="nl-blob-a pointer-events-none absolute -top-16 -left-12 h-48 w-48 rounded-full bg-[#FF007A]/15 blur-3xl"
              />
              <div
                aria-hidden
                className="nl-blob-b pointer-events-none absolute -right-12 -bottom-16 h-52 w-52 rounded-full bg-[#FF6B00]/15 blur-3xl"
              />

              <div className="relative grid items-center gap-5 md:grid-cols-2 md:gap-8">
                {/* Text */}
                <div className="flex items-start gap-3.5">
                  <span className="relative mt-0.5 shrink-0">
                    <span
                      aria-hidden
                      className="nl-ring absolute inset-0 rounded-2xl bg-[#FF007A]"
                    />
                    <span className="nl-bob relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF007A] to-[#FF6B00] text-white shadow-md shadow-[#FF007A]/30">
                      <Mail className="h-5 w-5" />
                    </span>
                  </span>
                  <div className="space-y-1.5">
                    <p className="text-xs font-bold tracking-[0.18em] text-[#FF007A] uppercase">
                      {data.pretitle}
                    </p>
                    <h2 className="font-serif text-xl leading-tight font-bold text-slate-900 sm:text-2xl">
                      {data.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600">{data.desc}</p>
                  </div>
                </div>

                {/* Form */}
                <div>
                  <form
                    onSubmit={onSubmit}
                    className="flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs transition duration-300 focus-within:border-[#FF007A]/60 focus-within:shadow-md focus-within:shadow-[#FF007A]/10 focus-within:ring-4 focus-within:ring-[#FF007A]/10"
                  >
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (done) setDone(false);
                      }}
                      placeholder={data.placeholder}
                      className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    />
                    <button
                      type="submit"
                      className="group/btn relative inline-flex shrink-0 items-center gap-1.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#FF007A] to-[#FF6B00] px-4 py-2 text-sm font-bold text-white shadow-md shadow-[#FF007A]/25 transition duration-300 hover:shadow-lg hover:shadow-[#FF007A]/35 focus-visible:ring-2 focus-visible:ring-[#FF007A] focus-visible:ring-offset-2 focus-visible:outline-none active:scale-[0.97] motion-reduce:transition-none"
                    >
                      {/* shimmer sweep on hover */}
                      <span
                        aria-hidden
                        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full motion-reduce:hidden"
                      />
                      <span className="relative">{data.buttonLabel}</span>
                      <Send className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 motion-reduce:transition-none" />
                    </button>
                  </form>

                  <p
                    aria-live="polite"
                    className={`mt-2.5 flex items-center gap-1.5 px-1 text-xs ${
                      done ? 'font-semibold text-emerald-600' : 'text-slate-500'
                    }`}
                  >
                    {done && <CheckCircle2 className="nl-pop h-4 w-4 shrink-0" />}
                    {done ? 'Subscribed to studio notes.' : data.privacyNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}