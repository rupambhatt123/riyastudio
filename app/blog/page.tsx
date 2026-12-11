import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import Blog from '@/components/Blog';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function BlogPage() {
  const blogData = studio.Blog.variants.RiyaStudioBlog1;

  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={blogData.pretitle}
        title={blogData.title}
        desc={blogData.desc}
      />
      <Blog data={blogData} />
    </>
  );
}