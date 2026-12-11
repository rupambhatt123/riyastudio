import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import FAQSection, { FAQVariantData } from '@/components/FAQSection';

const studio = (rawData as unknown as WebsiteData).RiyaStudio.sections;

export default function FAQPage() {
  const faqData = studio.FAQ.variants.RiyaStudioFAQ1 as unknown as FAQVariantData;

  return (
    <div className="bg-[#FAF9F6] text-slate-900">
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        title={faqData.title}
      />
      <FAQSection data={faqData} />
    </div>
  );
}