import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import UsesList from '@/components/UsesList';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function UsesPage() {
  const usesData = studio.Uses.variants.RiyaStudioUses1;
  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={usesData.pretitle}
        title={usesData.title}
        desc={usesData.desc}
      />
      <UsesList data={usesData} />
    </>
  );
}