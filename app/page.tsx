import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import Hero from '@/components/Hero';
import About from '@/components/About';
import WhyChooseMe from '@/components/WhyChooseMe';
import Collections from '@/components/Collections';
import CaseStudies from '@/components/CaseStudies';
import Blog from '@/components/Blog';
import Testimonials from '@/components/Testimonials';
import Newsletter from '@/components/Newsletter';

const websiteData = rawData as unknown as WebsiteData;
const studio = websiteData.RiyaStudio.sections;

export default function HomePage() {
  return (
    <div className="w-full overflow-x-clip bg-[#FAF9F6] text-slate-900">
      <Hero data={studio.Banner.variants.RiyaStudioBanner1} />
      <About data={studio.About.variants.RiyaStudioAbout1} />
      <WhyChooseMe data={studio.WhyChooseUs.variants.RiyaStudioWhyChooseUs1} />
      <Collections data={studio.Collections.variants.RiyaStudioCollections1} limit={4} />
      <CaseStudies data={studio.CaseStudies.variants.RiyaStudioCaseStudies1} limit={3} />
      <Blog data={studio.Blog.variants.RiyaStudioBlog1} limit={3} />
      <Testimonials data={studio.Testimonials.variants.RiyaStudioTestimonials1} />
      <Newsletter data={studio.Newsletter.variants.RiyaStudioNewsletter1} />
    </div>
  );
}

