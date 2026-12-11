import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import Newsletter from '@/components/Newsletter';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function SubscribePage() {
  const newsletterData = studio.Newsletter.variants.RiyaStudioNewsletter1;

  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={newsletterData.pretitle}
        title={newsletterData.title}
        desc={newsletterData.desc}
      />
      <Newsletter data={newsletterData} />
    </>
  );
}