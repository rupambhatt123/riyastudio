import Link from 'next/link';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { FooterVariantData } from '@/types/website';

interface FooterProps {
  data: FooterVariantData & {
    poweredBy?: {
      label: string;
      href: string;
    };
  };
}

const linkBase =
  'inline-block bg-gradient-to-r from-[#FF007A] to-[#00F0FF] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 text-sm text-slate-300 transition-all duration-300 hover:translate-x-0.5 hover:bg-[length:100%_1px] hover:text-white focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#00F0FF] focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-x-0';

function getSocialIcon(label: string) {
  const key = label.toLowerCase();

  if (key.includes('insta')) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 shrink-0 text-[#FF007A]"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  if (key.includes('linked')) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 shrink-0 text-[#00F0FF]"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }

  if (key.includes('yout')) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 shrink-0 text-[#FF6B00]"
      >
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </svg>
    );
  }

  if (key.includes('pint')) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-3.5 w-3.5 shrink-0 text-[#FF007A]"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M8 20l4-9" />
        <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
      </svg>
    );
  }

  return <Globe className="h-3.5 w-3.5 shrink-0 text-[#00F0FF]" />;
}

export default function Footer({ data }: FooterProps) {
  const telHref = `tel:${data.phone.replace(/[^\d+]/g, '')}`;
  const poweredByLabel = data.poweredBy?.label || 'Powered by Lestow';
  const poweredByHref = data.poweredBy?.href || 'https://lestow.com';

  return (
    <footer className="relative overflow-hidden bg-[#070913]">
      <style>{`
        @keyframes ft-flow {
          0% { background-position: 0% 50%; }
          100% { background-position: 300% 50%; }
        }
        @keyframes ft-float-a {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(40px, 20px, 0) scale(1.15); }
        }
        @keyframes ft-float-b {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-40px, -16px, 0) scale(1.12); }
        }
        .ft-flow { animation: ft-flow 8s linear infinite; }
        .ft-blob-a { animation: ft-float-a 16s ease-in-out infinite; }
        .ft-blob-b { animation: ft-float-b 20s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .ft-flow, .ft-blob-a, .ft-blob-b { animation: none; }
        }
      `}</style>

      {/* Flowing gradient top edge */}
      <div
        aria-hidden
        className="ft-flow absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,#FF007A,#7B2CBF,#00F0FF,#FF6B00,#FF007A)] bg-[length:300%_100%]"
      />

      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="ft-blob-a absolute -top-24 -left-16 h-64 w-64 rounded-full bg-[#FF007A]/12 blur-3xl" />
        <div className="ft-blob-b absolute -right-16 -bottom-10 h-44 w-44 rounded-full bg-[#00F0FF]/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.07] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary */}
          <div className="space-y-4 lg:col-span-5">
            <Link
              href="/"
              className="group inline-flex items-center focus-visible:rounded-xl focus-visible:ring-2 focus-visible:ring-[#00F0FF] focus-visible:outline-none"
            >
              <img
                src="/logo.png"
                alt={`${data.logo} logo`}
                className="h-16 w-auto max-w-[220px] rounded-xl object-contain transition-transform duration-300 group-hover:scale-105 sm:h-20 motion-reduce:transition-none"
              />
            </Link>

            <p className="max-w-md text-xs leading-relaxed text-slate-300 sm:text-[13px]">
              {data.desc}
            </p>

            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF6B00]" />
                <span>{data.location}</span>
              </li>
              <li className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4">
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#FF007A]" />
                  <span>{data.phone}</span>
                </a>
                <a
                  href={`mailto:${data.email}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#00F0FF]" />
                  <span>{data.email}</span>
                </a>
              </li>
            </ul>

            {/* Social Media Hyperlinks with Icons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {data.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 capitalize backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#FF007A]/70 hover:bg-[#FF007A]/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#00F0FF] focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  {getSocialIcon(social.label)}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 lg:col-span-4">
            <h3 className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#00F0FF] uppercase">
              <span className="h-px w-5 bg-[#00F0FF]/60" />
              Explore
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {data.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkBase}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#FF6B00] uppercase">
              <span className="h-px w-5 bg-[#FF6B00]/60" />
              Notes &amp; Policies
            </h3>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-1 sm:gap-1.5">
              {data.legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkBase}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2.5 border-t border-white/10 pt-4 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>{data.copyright}</p>
          <a
            href={poweredByHref}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-slate-300 underline-offset-4 transition hover:text-[#00F0FF] hover:underline"
          >
            {poweredByLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}