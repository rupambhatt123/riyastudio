import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import Collections from '@/components/Collections';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function CollectionsPage() {
  const collectionsData = studio.Collections.variants.RiyaStudioCollections1;

  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={collectionsData.pretitle}
        title={collectionsData.title}
        desc={collectionsData.desc}
      />
      <Collections data={collectionsData} />
    </>
  );
}