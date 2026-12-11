import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import ContactForm from '@/components/ContactForm';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function ContactPage() {
  const contactData = studio.Contact.variants.RiyaStudioContact1;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FCFBFA]">
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={contactData.pretitle}
        title={contactData.title}
        desc={contactData.desc}
      />
      <ContactForm data={contactData as any} />
    </div>
  );
}