import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import Testimonials from '@/components/Testimonials';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function TestimonialsPage() {
  const testimonialsData = studio.Testimonials.variants.RiyaStudioTestimonials1;

  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={testimonialsData.pretitle}
        title={testimonialsData.title}
        desc={testimonialsData.desc}
      />
      <Testimonials data={testimonialsData} />
    </>
  );
}