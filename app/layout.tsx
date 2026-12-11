import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Playfair_Display } from 'next/font/google';
import './globals.css';
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import BackgroundAnimation from '@/components/BackgroundAnimation';
import TopBar from '@/components/TopBar';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-serif',
});

const websiteData = rawData as unknown as WebsiteData & { common?: { siteName?: string } };const studio = websiteData.RiyaStudio;
const topbarData = studio.sections.Topbar.variants.RiyaStudioTopbar1;
const headerData = studio.sections.Header.variants.RiyaStudioHeader1;
const footerData = studio.sections.Footer.variants.RiyaStudioFooter1;
const siteName = websiteData.common?.siteName || headerData.logo || 'RiyaStudio';

export const metadata: Metadata = {
  title: `${siteName}${headerData.tagline ? ` — ${headerData.tagline}` : ''}`,
  description: studio.sections.Banner.variants.RiyaStudioBanner1.desc,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} overflow-x-clip text-[15px] sm:text-[16px]`}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-[#FAF9F6] font-sans text-slate-800 antialiased selection:bg-[#FF007A]/20 selection:text-[#FF007A]">
        <BackgroundAnimation />
        <TopBar data={topbarData} />
        <NavBar data={{ ...headerData, logoImage: headerData.logoImage || '/logo.png' }} />
        <main className="min-h-[70vh] flex-1">{children}</main>
        <Footer data={footerData} />
      </body>
    </html>
  );
}