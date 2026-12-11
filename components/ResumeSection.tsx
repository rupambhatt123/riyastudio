import {
  Briefcase,
  GraduationCap,
  FolderGit2,
  Award,
  Languages,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';
import { ResumeVariantData } from '@/types/website';

interface ExtendedResumeData extends ResumeVariantData {
  summary?: string;
  contact?: {
    location?: string;
    email?: string;
    phone?: string;
    availability?: string;
  };
  experience?: {
    role: string;
    company: string;
    period: string;
    location?: string;
    highlights?: string[];
  }[];
  projects?: {
    name: string;
    stack?: string;
    description: string;
  }[];
  education: {
    degree: string;
    institution: string;
    period?: string;
    detail: string;
  }[];
  certifications?: string[];
  languages?: string[];
}

interface ResumeSectionProps {
  data: ExtendedResumeData;
}

export default function ResumeSection({ data }: ResumeSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] py-12 sm:py-16">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF007A]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#FF6B00]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Top Profile & Summary Card */}
        <MotionWrapper className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
              <span className="h-px w-6 bg-gradient-to-r from-[#FF007A] to-[#FF6B00]" />
              {data.pretitle}
            </p>
            {data.contact?.availability && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF007A]/25 bg-[#FF007A]/10 px-3 py-1 text-xs font-bold text-[#FF007A]">
                <Sparkles className="h-3.5 w-3.5" />
                {data.contact.availability}
              </span>
            )}
          </div>

          <h2 className="mt-2.5 font-serif text-2xl font-bold text-slate-900 sm:text-4xl">
            {data.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">{data.desc}</p>

          {data.summary && (
            <p className="mt-3 rounded-2xl border border-slate-200/70 bg-[#FAF9F6] p-4 text-sm leading-relaxed text-slate-700">
              {data.summary}
            </p>
          )}

          {/* Contact Strip */}
          {data.contact && (
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-600 sm:text-sm">
              {data.contact.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#FF007A]" />
                  {data.contact.location}
                </span>
              )}
              {data.contact.email && (
                <a
                  href={`mailto:${data.contact.email}`}
                  className="inline-flex items-center gap-1.5 transition hover:text-[#FF007A]"
                >
                  <Mail className="h-4 w-4 text-[#FF6B00]" />
                  {data.contact.email}
                </a>
              )}
              {data.contact.phone && (
                <a
                  href={`tel:${data.contact.phone}`}
                  className="inline-flex items-center gap-1.5 transition hover:text-[#FF007A]"
                >
                  <Phone className="h-4 w-4 text-[#FF007A]" />
                  {data.contact.phone}
                </a>
              )}
            </div>
          )}

          {/* Skills Pills */}
          {data.skills && data.skills.length > 0 && (
            <div className="mt-6 border-t border-slate-200/80 pt-5">
              <h3 className="mb-3 text-xs font-bold tracking-[0.18em] text-slate-500 uppercase">
                Core Skills & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, idx) => (
                  <span
                    key={skill}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      idx % 2 === 0
                        ? 'border-[#FF007A]/25 bg-[#FF007A]/8 text-[#FF007A]'
                        : 'border-[#FF6B00]/25 bg-[#FF6B00]/8 text-[#D95300]'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </MotionWrapper>

        {/* Experience Section */}
        {data.experience && data.experience.length > 0 && (
          <MotionWrapper delay={0.05} className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
              <Briefcase className="h-4 w-4 text-[#FF007A]" />
              Experience
            </h3>
            <div className="space-y-4">
              {data.experience.map((exp) => (
                <div
                  key={exp.role + exp.company}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-[#FF007A]/35"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">{exp.role}</h4>
                      <p className="text-sm font-semibold text-[#FF6B00]">
                        {exp.company}
                        {exp.location ? ` • ${exp.location}` : ''}
                      </p>
                    </div>
                    <span className="rounded-full border border-[#FF007A]/25 bg-[#FF007A]/10 px-3 py-1 text-xs font-bold text-[#FF007A]">
                      {exp.period}
                    </span>
                  </div>

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {exp.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF007A]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </MotionWrapper>
        )}

        {/* Featured Projects Section */}
        {data.projects && data.projects.length > 0 && (
          <MotionWrapper delay={0.08} className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
              <FolderGit2 className="h-4 w-4 text-[#FF007A]" />
              Selected Projects
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {data.projects.map((proj) => (
                <div
                  key={proj.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#FF007A]/35 hover:shadow-md"
                >
                  <div>
                    <h4 className="text-base font-bold text-slate-900">{proj.name}</h4>
                    {proj.stack && (
                      <p className="mt-1 text-xs font-semibold text-[#FF007A]">{proj.stack}</p>
                    )}
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {proj.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </MotionWrapper>
        )}

        {/* Education Section */}
        {data.education && data.education.length > 0 && (
          <MotionWrapper delay={0.1} className="space-y-4">
            <h3 className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
              <GraduationCap className="h-4 w-4 text-[#FF007A]" />
              Education
            </h3>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">{edu.degree}</h4>
                      <p className="text-sm font-semibold text-[#FF6B00]">{edu.institution}</p>
                    </div>
                    {edu.period && (
                      <span className="rounded-full border border-slate-200 bg-[#FAF9F6] px-3 py-1 text-xs font-bold text-slate-700">
                        {edu.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{edu.detail}</p>
                </div>
              ))}
            </div>
          </MotionWrapper>
        )}

        {/* Certifications & Languages */}
        {((data.certifications && data.certifications.length > 0) ||
          (data.languages && data.languages.length > 0)) && (
          <MotionWrapper delay={0.12} className="grid gap-4 sm:grid-cols-2">
            {data.certifications && data.certifications.length > 0 && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
                  <Award className="h-4 w-4 text-[#FF007A]" />
                  Certifications & Focus
                </h3>
                <ul className="mt-3.5 space-y-2">
                  {data.certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF007A]" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {data.languages && data.languages.length > 0 && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#FF6B00] uppercase">
                  <Languages className="h-4 w-4 text-[#FF007A]" />
                  Languages
                </h3>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {data.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-slate-200 bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-semibold text-slate-800"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </MotionWrapper>
        )}
      </div>
    </section>
  );
}