import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import Experience from '@/components/Experience';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function TimelinePage() {
  const timelineData = studio.Timeline.variants.RiyaStudioTimeline1;
  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={timelineData.pretitle}
        title={timelineData.title}
        desc={timelineData.desc}
      />
      <Experience data={timelineData} />
    </>
  );
}