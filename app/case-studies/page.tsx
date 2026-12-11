import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import CaseStudies from '@/components/CaseStudies';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function CaseStudiesPage() {
  const caseStudiesData = studio.CaseStudies.variants.RiyaStudioCaseStudies1;

  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={caseStudiesData.pretitle}
        title={caseStudiesData.title}
        desc={caseStudiesData.desc}
      />
      <CaseStudies data={caseStudiesData} />
    </>
  );
}