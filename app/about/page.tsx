import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import About from '@/components/About';
import WhyChooseMe from '@/components/WhyChooseMe';
import Testimonials from '@/components/Testimonials';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function AboutPage() {
  const aboutData = studio.About.variants.RiyaStudioAbout1;
  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={aboutData.pretitle}
        title={aboutData.title}
        desc={aboutData.desc}
      />
      <About data={aboutData} />
<WhyChooseMe data={studio.WhyChooseUs.variants.RiyaStudioWhyChooseUs1} />      <Testimonials data={studio.Testimonials.variants.RiyaStudioTestimonials1} />
    </>
  );
}