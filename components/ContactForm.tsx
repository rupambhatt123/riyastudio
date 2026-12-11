'use client';

import { useState, FormEvent } from 'react';
import { MapPin, Phone, Mail, CheckCircle2, Send } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';

export interface ContactVariantData {
  pretitle: string;
  title: string;
  desc: string;
  office: {
    title: string;
    address: string;
  };
  call: {
    title: string;
    phone: string;
  };
  email: {
    title: string;
    email: string;
  };
  formHeadingStart: string;
  formHeadingHighlight: string;
  form: {
    firstNamePlaceholder: string;
    lastNamePlaceholder: string;
    emailPlaceholder: string;
    servicePlaceholder: string;
    messagePlaceholder: string;
    submitLabel: string;
    successTitle: string;
    successMessage: string;
  };
  mapLocation?: {
    label: string;
    embedUrl: string;
  };
}

interface ContactFormProps {
  data: ContactVariantData;
}

export default function ContactForm({ data }: ContactFormProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative overflow-x-clip bg-[#FCFBFA] py-10 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF007A]/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#FF6B00]/[0.07] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionWrapper className="mb-8 max-w-2xl space-y-2 sm:mb-10">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
            <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
            {data.pretitle}
          </p>
          <h2 className="font-serif text-2xl font-bold text-slate-900 sm:text-4xl">
            {data.title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">{data.desc}</p>
        </MotionWrapper>

        <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Left Info Cards + Map */}
          <MotionWrapper className="space-y-4 sm:space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] sm:p-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF5FA] text-[#FF007A]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    {data.office.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed font-medium text-slate-800">
                    {data.office.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] sm:p-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF8F2] text-[#FF6B00]">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    {data.call.title}
                  </h3>
                  <a
                    href={`tel:${data.call.phone}`}
                    className="mt-1 block text-sm font-semibold text-slate-800 transition hover:text-[#FF007A]"
                  >
                    {data.call.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] sm:p-5">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF5FA] text-[#FF007A]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    {data.email.title}
                  </h3>
                  <a
                    href={`mailto:${data.email.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-slate-800 transition hover:text-[#FF007A]"
                  >
                    {data.email.email}
                  </a>
                </div>
              </div>
            </div>

            {data.mapLocation?.embedUrl && (
              <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-2 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)]">
                <iframe
                  src={data.mapLocation.embedUrl}
                  title={data.mapLocation.label || 'Location Map'}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-48 w-full rounded-xl border-0 sm:h-56"
                />
              </div>
            )}
          </MotionWrapper>

          {/* Right Message Form Card */}
          <MotionWrapper
            delay={0.06}
            className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-[0_2px_14px_-4px_rgba(15,23,42,0.05)] sm:rounded-3xl sm:p-8 lg:col-span-7"
          >
            <h3 className="font-serif text-xl font-bold text-slate-900 sm:text-2xl">
              {data.formHeadingStart}{' '}
              <span className="text-[#FF007A]">{data.formHeadingHighlight}</span>
            </h3>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#FF007A]/20 bg-[#FFF5FA] p-6 text-slate-800">
                <div className="flex items-center gap-2.5 text-[#FF007A]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <h4 className="text-base font-bold">{data.form.successTitle}</h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {data.form.successMessage}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFirstName('');
                    setLastName('');
                    setEmail('');
                    setTopic('');
                    setMessage('');
                  }}
                  className="mt-4 inline-flex rounded-xl bg-gradient-to-r from-[#FF007A] to-[#FF6B00] px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-95"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={data.form.firstNamePlaceholder}
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF007A] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={data.form.lastNamePlaceholder}
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF007A] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.form.emailPlaceholder}
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF007A] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder={data.form.servicePlaceholder}
                    className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF007A] focus:bg-white focus:outline-none"
                  />
                </div>

                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={data.form.messagePlaceholder}
                  className="w-full rounded-xl border border-stone-200 bg-[#FAF8F4] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#FF007A] focus:bg-white focus:outline-none"
                />

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF007A] via-[#FF5E00] to-[#FF6B00] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>{data.form.submitLabel}</span>
                </button>
              </form>
            )}
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}