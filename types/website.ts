export interface NavLinkItem {
  label: string;
  href: string;
}

export interface HeaderMenuItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  children?: NavLinkItem[];
}

export interface TopbarVariantData {
  badge?: string;
  text: string | string[];
  phone?: string;
  email?: string;
  hours?: string;
  location?: string;
  socialLinks?: NavLinkItem[];
  buttons: NavLinkItem[];
}

export interface HeaderVariantData {
  logo: string;
  highlightWord: string;
  tagline?: string;
  logoImage?: string;
  menu: HeaderMenuItem[];
  sosButton: NavLinkItem;
  buttons: NavLinkItem[];
}

export interface FooterVariantData {
  logo: string;
  highlightWord: string;
  tagline?: string;
  desc: string;
  location: string;
  phone: string;
  email: string;
  socialLinks: NavLinkItem[];
  quickLinks: NavLinkItem[];
  legalLinks: NavLinkItem[];
  copyright: string;
  poweredBy?: NavLinkItem;
}

export interface HeroSlide {
  pretitle?: string;
  titleStart: string;
  titleHighlight: string;
  titleEnd: string;
  description: string;
  backgroundImage: string;
}

export interface BannerVariantData {
  pretitle?: string;
  title: string;
  desc: string;
  backgroundImageTitle?: string;
  slides: HeroSlide[];
  buttons: NavLinkItem[];
}

export interface PageBannerVariantData {
  pretitle?: string;
  title?: string;
  desc?: string;
  backgroundImage?: string;
  overlayColor?: string;
}

export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutVariantData {
  pretitle: string;
  title: string;
  desc: string;
  image?: string;
  alt?: string;
  sideImage?: string;
  sideImageTitle?: string;
  experienceYears?: string;
  experienceLabel?: string;
  highlights: string[];
  stats: AboutStat[];
  buttons: NavLinkItem[];
}

export interface WhyChooseUsItem {
  title: string;
  description?: string;
  desc?: string;
  icon?: string;
  metric?: string;
  stat?: string;
}

export interface WhyChooseUsVariantData {
  pretitle: string;
  title: string;
  desc: string;
  items?: WhyChooseUsItem[];
  whyChooseUsItems: WhyChooseUsItem[];
}

export interface CollectionItem {
  slug: string;
  title: string;
  category: string;
  price: string;
  description: string;
  image: string;
  alt: string;
  infoTitle?: string;
  body?: string;
  keyBenefits: string[];
  button: NavLinkItem;
}

export interface CollectionsVariantData {
  pretitle: string;
  title: string;
  desc: string;
  categories: string[];
  buttons: NavLinkItem[];
  collectionItems: CollectionItem[];
  detail: Record<string, any>;
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  category: string;
  gainStat: string;
  summary: string;
  vehicle: string;
  duration: string;
  image: string;
  alt: string;
  challenge?: string;
  solution?: string;
  outcomes?: string[];
  executionSteps: string[];
}

export interface CaseStudiesVariantData {
  pretitle: string;
  title: string;
  desc: string;
  buttons: NavLinkItem[];
  caseStudyItems: CaseStudyItem[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote?: string;
  review?: string;
  avatar?: string;
  image?: string;
  alt?: string;
  rating?: number;
}

export interface TestimonialsVariantData {
  pretitle: string;
  title: string;
  desc: string;
  items: TestimonialItem[];
}

export interface BlogPostItem {
  slug: string;
  href?: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  alt: string;
  content: string[];
  keyTakeaways?: string[];
  tags?: string[];
}

export interface BlogVariantData {
  pretitle: string;
  title: string;
  desc: string;
  buttons?: NavLinkItem[];
  posts?: BlogPostItem[];
  blogItems: BlogPostItem[];
}

export interface NewsletterVariantData {
  pretitle: string;
  title: string;
  desc: string;
  placeholder?: string;
  buttonLabel?: string;
  note?: string;
  privacyNote?: string;
}

export interface ContactVariantData {
  pretitle: string;
  title: string;
  desc: string;
  email?: string | { title: string; email: string };
  phone?: string;
  location?: string;
  hours?: string;
  office?: {
    title: string;
    address: string;
  };
  call?: {
    title: string;
    phone: string;
  };
  emailInfo?: {
    title: string;
    email: string;
  };
  formHeadingStart?: string;
  formHeadingHighlight?: string;
  form?: Record<string, any>;
  mapLocation?: {
    label?: string;
    embedUrl?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

export interface LegalSectionItem {
  heading: string;
  body: string;
}

export interface LegalVariantData {
  pretitle: string;
  title: string;
  sections: LegalSectionItem[];
}

export interface TimelineItem {
  period?: string;
  title: string;
  subtitle?: string;
  detail?: string;
}

export interface TimelineVariantData {
  pretitle: string;
  title: string;
  desc: string;
  items: TimelineItem[];
}

export interface BookshelfItem {
  title: string;
  author: string;
  category?: string;
  note?: string;
  rating?: string;
  period?: string;
  subtitle?: string;
  detail?: string;
}

export interface BookshelfVariantData {
  pretitle: string;
  title: string;
  desc: string;
  items: BookshelfItem[];
}

export interface GalleryItem {
  title?: string;
  category: string;
  image: string;
  alt?: string;
  caption?: string;
  body?: string;
}

export interface GalleryFilterOption {
  label: string;
  value: string;
  field?: string;
}
export interface GalleryVariantData {
  pretitle?: string;
  title: string;
  desc?: string;
  filters?: GalleryFilterOption[];
  items?: GalleryItem[];
  galleryItems?: GalleryItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQVariantData {
  pretitle?: string;
  title: string;
  desc?: string;
  items?: FAQItem[];
  faqs?: FAQItem[];
}

export interface NowVariantData {
  pretitle?: string;
  title: string;
  desc?: string;
  items: any[];
  [key: string]: any;
}

export interface ResumeEducationItem {
  degree: string;
  institution: string;
  period?: string;
  detail: string;
}

export interface ResumeVariantData {
  pretitle?: string;
  title: string;
  desc?: string;
  skills?: any[];
  education: ResumeEducationItem[];
  experience?: any[];
  [key: string]: any;
}
export interface UsesVariantData {
  pretitle?: string;
  title: string;
  desc?: string;
  items: any[];
  [key: string]: any;
}

export interface WebsiteSections {
  Topbar: { variants: Record<string, TopbarVariantData> };
  Header: { variants: Record<string, HeaderVariantData> };
  Footer: { variants: Record<string, FooterVariantData> };
  Banner: { variants: Record<string, BannerVariantData> };
  PageBanner: { variants: Record<string, PageBannerVariantData> };
  About: { variants: Record<string, AboutVariantData> };
  WhyChooseUs: { variants: Record<string, WhyChooseUsVariantData> };
  Collections: { variants: Record<string, CollectionsVariantData> };
  CaseStudies: { variants: Record<string, CaseStudiesVariantData> };
  Testimonials: { variants: Record<string, TestimonialsVariantData> };
  Blog: { variants: Record<string, BlogVariantData> };
  Newsletter: { variants: Record<string, NewsletterVariantData> };
  Contact: { variants: Record<string, ContactVariantData> };
  Legal: { variants: Record<string, LegalVariantData> };
  Timeline: { variants: Record<string, TimelineVariantData> };
  Bookshelf: { variants: Record<string, BookshelfVariantData> };
  Gallery: { variants: Record<string, GalleryVariantData> };
  FAQ: { variants: Record<string, FAQVariantData> };
  Now: { variants: Record<string, NowVariantData> };
  Resume: { variants: Record<string, ResumeVariantData> };
  Uses: { variants: Record<string, UsesVariantData> };
  BlogDetail: { variants: Record<string, any> };
  CaseStudyDetail: { variants: Record<string, any> };
  CollectionDetail: { variants: Record<string, any> };
  [key: string]: { variants: Record<string, any> };
}

export interface CommonData {
  siteName: string;
  phone: string;
  email: string;
  address: string;
  socialLinks: Record<string, string>;
}

export interface WebsiteData {
  common: CommonData;
  RiyaStudio: {
    templateComponents?: Record<string, any>;
    sections: WebsiteSections;
  };
}