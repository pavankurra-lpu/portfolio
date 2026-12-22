import { Link } from 'react-router-dom';
import { FileText, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO, SKILLS_GROUPED, EDUCATION_TIMELINE } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';

export function AboutPage() {
  return (
    <PageTransition
      title="About — Kurra Pavan"
      description="Learn about Kurra Pavan's Computer Science background at Lovely Professional University, technical skills, and approach to software development."
    >
      <div className="bg-[#07080A] text-[#F4F5F7] pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="max-w-4xl space-y-4">
            <TextReveal
              text="Designing and building practical software with clarity and purpose"
              as="h1"
              className="font-display text-4xl sm:text-6xl font-bold leading-[1.08]"
            />
          </div>

          <div className="grid lg:grid-cols-12 gap-10 border-t border-white/8 pt-12">
            <div className="lg:col-span-4 space-y-5">
              <p className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                Turning ideas into working digital applications
              </p>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full bg-[#F2643D] hover:bg-white text-[#07080A] text-xs font-semibold transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume (PDF)</span>
              </a>
            </div>

            <div className="lg:col-span-8 space-y-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
              <p>
                I&apos;m <strong className="text-white font-medium">Kurra Pavan</strong>, a B.Tech
                Computer Science and Engineering student at{' '}
                <strong className="text-white font-medium">
                  Lovely Professional University (2023–2027)
                </strong>
                . My focus lies in software development, interactive web interfaces, and exploring
                how technology simplifies real-world workflows.
              </p>
              <p>
                Alongside client work for{' '}
                <strong className="text-white font-medium">MAHI Sarees and Dresses</strong>, I&apos;ve
                built applications spanning highway operations simulations, centralized hospital
                outpatient portals, digital business websites, and internal HR dashboard prototypes.
              </p>
              <p>
                My goal is to contribute to engineering teams where strong frontend craft, clean
                architecture, and continuous learning drive meaningful user experiences.
              </p>
            </div>
          </div>

          <div className="space-y-8 border-t border-white/8 pt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl sm:text-4xl font-bold">Skills &amp; Tools</h2>
              <Link
                to="/work"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2643D] hover:text-white transition-colors"
              >
                <span>See them in action</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILLS_GROUPED.map((group) => (
                <div
                  key={group.category}
                  className="p-6 rounded-2xl bg-[#0F1116] border border-white/8 space-y-4"
                >
                  <h3 className="font-display text-base font-semibold text-white">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-lg bg-[#161922] border border-white/6 text-xs text-[#D1D5DB]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8 border-t border-white/8 pt-12">
            <h2 className="font-display text-2xl sm:text-4xl font-bold">Education</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {EDUCATION_TIMELINE.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-6 rounded-2xl bg-[#0F1116] border border-white/8 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-[#F2643D]">{edu.period}</span>
                    <h3 className="font-display text-lg font-bold leading-snug text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-[#D1D5DB]">{edu.institution}</p>
                  </div>
                  <p className="text-xs text-[#9CA3AF] leading-relaxed pt-3 border-t border-white/6">
                    {edu.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
