import { Link } from 'react-router-dom';
import { FileText, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO, ALL_SKILLS, EDUCATION_TIMELINE } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';

export function AboutPage() {
  const rowOne = ALL_SKILLS.slice(0, 11);
  const rowTwo = ALL_SKILLS.slice(11);

  return (
    <PageTransition
      title="About — Kurra Pavan"
      description="Learn about Kurra Pavan's Computer Science background at Lovely Professional University, technical skills, and approach to software development."
    >
      <div className="bg-[#F4F2ED] pt-32 pb-24 px-4 sm:px-8 overflow-hidden">
        <div className="mx-auto max-w-6xl space-y-20">
          {/* Editorial Header */}
          <div className="max-w-4xl space-y-5">
            <TextReveal
              text="Designing and building practical software with clarity and purpose"
              as="h1"
              className="font-display text-4xl sm:text-6xl font-extrabold text-[#111113] leading-[1.06]"
            />
          </div>

          {/* Personal Story & LPU Background */}
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-5">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#111113] leading-snug">
                Turning ideas into working digital applications
              </p>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111113] hover:bg-[#FF4D29] text-[#F4F2ED] text-xs font-semibold transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume</span>
              </a>
            </div>

            <div className="lg:col-span-8 space-y-5 text-base sm:text-lg text-[#585650] leading-relaxed">
              <p>
                I&apos;m <strong className="text-[#111113]">Kurra Pavan</strong>, a B.Tech Computer
                Science and Engineering student at{' '}
                <strong className="text-[#111113]">Lovely Professional University (2023–2027)</strong>
                . My focus lies in software development, interactive web interfaces, and exploring
                how technology can simplify real-world workflows.
              </p>
              <p>
                Alongside client work for <strong className="text-[#111113]">MAHI Sarees and Dresses</strong>,
                I&apos;ve built applications spanning highway operations simulations, centralized
                hospital outpatient portals, digital business websites, and internal HR dashboard
                prototypes.
              </p>
              <p>
                I approach every build with curiosity and attention to detail—prioritizing clean
                code structure, responsive layouts, and genuine usability over unnecessary
                complexity.
              </p>
            </div>
          </div>

          {/* Skills: Two slow marquees moving in opposite directions */}
          <div className="space-y-6">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#111113]">
                Skills &amp; Tools
              </h2>
              <Link
                to="/work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111113] hover:text-[#FF4D29] transition-colors"
              >
                <span>See them in action</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4 py-2 overflow-hidden">
              <div className="flex w-max animate-marquee-left gap-4">
                {[...rowOne, ...rowOne].map((skill, i) => (
                  <span
                    key={`r1-${skill}-${i}`}
                    className="px-5 py-2.5 rounded-full bg-[#EAE6DE] text-[#111113] text-sm font-medium whitespace-nowrap"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex w-max animate-marquee-right gap-4">
                {[...rowTwo, ...rowTwo].map((skill, i) => (
                  <span
                    key={`r2-${skill}-${i}`}
                    className="px-5 py-2.5 rounded-full bg-[#111113] text-[#F4F2ED] text-sm font-medium whitespace-nowrap"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="space-y-8">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#111113]">
              Education
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              {EDUCATION_TIMELINE.map((edu) => (
                <div
                  key={edu.degree}
                  className="p-6 rounded-2xl bg-[#111113] text-[#F4F2ED] space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-[#FF4D29]">{edu.period}</span>
                    <h3 className="font-display text-lg font-bold leading-snug">{edu.degree}</h3>
                    <p className="text-sm text-[#F4F2ED]/85">{edu.institution}</p>
                  </div>
                  <p className="text-xs text-[#A19E96] leading-relaxed pt-3">{edu.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
