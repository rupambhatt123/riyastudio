import rawData from '@/data/websiteData.json';
import { WebsiteData } from '@/types/website';
import PageBanner from '@/components/PageBanner';
import MotionWrapper from '@/components/MotionWrapper';

const studio = (rawData as WebsiteData).RiyaStudio.sections;

const fallbackDisclaimer = {
  pretitle: 'LEGAL & EDITORIAL NOTICE',
  title: 'Disclaimer',
  sections: [
    {
      heading: 'General Information Only',
      body: 'All articles, essays, book reflections, design case studies, and visual notes published on RiyaStudio are shared for general informational, creative, and editorial purposes. While care is taken to keep details accurate and thoughtful, nothing on this site should be treated as formal legal, financial, medical, or professional consulting advice.',
    },
    {
      heading: 'Personal Perspectives & Creative Notes',
      body: 'Opinions, reading notes, travel chronicles, and creative experiments on RiyaStudio reflect personal viewpoints and evolving observations at the time of writing. Creative concepts, mockups, and editorial commentary are meant to inspire dialogue and showcase craft rather than serve as strict blueprints for every project or situation.',
    },
    {
      heading: 'Case Studies & Sample Metrics',
      body: 'Any performance figures, workflow outcomes, or illustrative examples shown in portfolio case studies or collections may include representative, curated, or context-specific observations. Real-world results vary depending on audience behavior, product scope, timing, and execution details.',
    },
    {
      heading: 'External Links & Third-Party Platforms',
      body: 'RiyaStudio may link to external websites, books, tools, social profiles, or embedded maps such as Google Maps for convenience and reference. We do not control or guarantee the accuracy, availability, or privacy practices of third-party services, and visiting external links is at your own discretion.',
    },
    {
      heading: 'Updates & Contact',
      body: 'Content, layout details, and policy notes on RiyaStudio may be updated periodically without prior notice as the journal and portfolio grow. If you spot an error, want to ask about a note, or need clarification regarding any published material, please reach out through the Contact page.',
    },
  ],
};

export default function DisclaimerPage() {
  const variants = studio.Legal?.variants as Record<string, typeof fallbackDisclaimer> | undefined;
  const legal = variants?.RiyaStudioDisclaimer1 ?? fallbackDisclaimer;

  return (
    <div className="bg-[#FAF9F6] text-slate-900">
      <PageBanner
        data={studio.PageBanner.variants.RiyaStudioInnerBanner1}
        pretitle={legal.pretitle}
        title={legal.title}
        desc={legal.sections[0]?.body ?? ''}
      />
      <section className="relative overflow-hidden py-14 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl space-y-5 px-4 sm:px-6 lg:px-8">
          {legal.sections.map((sec, idx) => (
            <MotionWrapper key={sec.heading} delay={idx * 0.05}>
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition duration-300 hover:border-[#FF007A]/35 hover:shadow-md hover:shadow-[#FF007A]/5">
                <h2 className="font-serif text-lg font-bold text-slate-900 sm:text-xl">
                  <span className="bg-gradient-to-r from-[#FF007A] to-[#FF6B00] bg-clip-text text-transparent">
                    {sec.heading}
                  </span>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{sec.body}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </section>
    </div>
  );
}