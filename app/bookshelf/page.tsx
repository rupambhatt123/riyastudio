import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import Bookshelf from '@/components/Bookshelf';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

export default function BookshelfPage() {
  const booksData = studio.Bookshelf.variants.RiyaStudioBookshelf1;
  return (
    <>
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={booksData.pretitle}
        title={booksData.title}
        desc={booksData.desc}
      />
      <Bookshelf data={booksData} />
    </>
  );
}