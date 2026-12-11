import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import NowSection from '@/components/NowSection';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function NowPage() {
  const nowData = studio.Now.variants.RiyaStudioNow1;
  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={nowData.pretitle}
        title={nowData.title}
        desc={nowData.desc}
      />
      <NowSection data={nowData} />
    </>
  );
}