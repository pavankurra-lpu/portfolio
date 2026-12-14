import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Check } from 'lucide-react';
import {
  EXPERIENCE_ITEM,
  EDUCATION_TIMELINE,
  CERTIFICATIONS,
  SKILLS_GROUPED,
} from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';

export function ExperiencePage() {
  return (
    <PageTransition
      title="Experience & Education — Kurra Pavan"
      description="Experience, B.Tech Computer Science education at Lovely Professional University, certifications, and technical skills of Kurra Pavan."
    >
      <div className="bg-[#F4F2ED] bg-grid-paper bg-grain pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-20">
          {/* Editorial Header */}
          <div className="max-w-4xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
              // Experience &amp; Education
            </span>
            <TextReveal
              text="Academic rigor, certifications, and real-world communication."
              as="h1"
              className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0C0C0E] leading-[1.05]"
            />
          </div>

          {/* Experience Block */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid lg:grid-cols-12 gap-8 border-t border-[#0C0C0E]/12 pt-12"
          >
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                <Briefcase className="w-4 h-4" />
                <span>// Experience</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C0C0E]">
                Industry Exposure
              </h2>
            </div>

            <div className="lg:col-span-8 p-7 sm:p-9 rounded-3xl bg-[#0C0C0E] text-[#F4F2ED] space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-bold">{EXPERIENCE_ITEM.role}</h3>
                  <p className="font-mono text-sm text-[#FF4D29] mt-1">{EXPERIENCE_ITEM.company}</p>
                </div>
                <span className="px-3.5 py-1 rounded-full border border-white/15 font-mono text-xs text-[#A19E96]">
                  {EXPERIENCE_ITEM.period}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#A19E96] leading-relaxed">
                {EXPERIENCE_ITEM.summary}
              </p>
              <ul className="grid sm:grid-cols-2 gap-3">
                {EXPERIENCE_ITEM.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F4F2ED]/90">
                    <Check className="w-4 h-4 text-[#FF4D29] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.section>

          {/* Education & Certifications */}
          <section className="grid lg:grid-cols-12 gap-10 border-t border-[#0C0C0E]/12 pt-12">
            {/* Education */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                <GraduationCap className="w-4 h-4" />
                <span>// Education</span>
              </div>
              <div className="relative pl-6 border-l border-[#0C0C0E]/20 space-y-6">
                {EDUCATION_TIMELINE.map((edu, idx) => (
                  <div key={edu.degree} className="relative">
                    <span
                      className={`absolute -left-[29px] top-2 w-2.5 h-2.5 rounded-full ${
                        idx === 0 ? 'bg-[#FF4D29]' : 'bg-[#0C0C0E]/40'
                      }`}
                    />
                    <div className="p-5 rounded-2xl bg-[#EAE6DE]/80 border border-[#0C0C0E]/10 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#0C0C0E]">
                          {edu.degree}
                        </h3>
                        <span className="font-mono text-xs text-[#FF4D29]">{edu.period}</span>
                      </div>
                      <p className="text-sm font-medium text-[#0C0C0E]/80">{edu.institution}</p>
                      <p className="text-xs text-[#5A5852] leading-relaxed">{edu.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                <Award className="w-4 h-4" />
                <span>// Certifications</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-5 rounded-2xl bg-[#EAE6DE]/80 border border-[#0C0C0E]/10 flex flex-col justify-between gap-4"
                  >
                    <span className="self-start px-2.5 py-0.5 rounded-full bg-[#0C0C0E] text-[#F4F2ED] font-mono text-[10px] uppercase">
                      {cert.tag}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#0C0C0E] leading-snug">
                        {cert.title}
                      </h3>
                      <p className="font-mono text-xs text-[#FF4D29]">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Categorized Skills */}
          <section className="border-t border-[#0C0C0E]/12 pt-12 space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
              // Technical Capabilities
            </span>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {SKILLS_GROUPED.map((group) => (
                <div
                  key={group.category}
                  className="p-5 rounded-2xl bg-[#EAE6DE]/75 border border-[#0C0C0E]/10 space-y-3"
                >
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#5A5852]">
                    {group.category}
                  </h3>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="font-mono text-xs sm:text-sm font-medium text-[#0C0C0E]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
