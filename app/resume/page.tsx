// src/app/resume/page.tsx
import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import ResumeSection from '@/components/ResumeSection';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function ResumePage() {
  const resumeData = studio.Resume.variants.RiyaStudioResume1;
  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={resumeData.pretitle}
        title={resumeData.title}
        desc={resumeData.desc}
      />
      <ResumeSection data={resumeData} />
    </>
  );
}