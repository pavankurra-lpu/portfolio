import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO, SKILLS_GROUPED, EDUCATION_TIMELINE } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';

export function AboutPage() {
  return (
    <PageTransition
      title="About — Kurra Pavan"
      description="Learn about Kurra Pavan's Computer Science background at Lovely Professional University, technical skills, and approach to software development."
    >
      <div className="bg-[#F4F2ED] bg-grid-paper bg-grain pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-20">
          {/* Editorial Header */}
          <div className="max-w-4xl space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
              // 01. About Me
            </span>
            <TextReveal
              text="Designing and building practical software with clarity and purpose."
              as="h1"
              className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0C0C0E] leading-[1.06]"
            />
          </div>

          {/* Personal Story & LPU Background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid lg:grid-cols-12 gap-10 border-t border-[#0C0C0E]/12 pt-12"
          >
            <div className="lg:col-span-4 space-y-4">
              <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#0C0C0E]">
                &ldquo;Turning ideas into working digital applications.&rdquo;
              </p>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0C0C0E] hover:bg-[#FF4D29] text-[#F4F2ED] text-xs font-mono uppercase tracking-wider transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume (PDF)</span>
              </a>
            </div>

            <div className="lg:col-span-8 space-y-5 text-base sm:text-lg text-[#5A5852] leading-relaxed">
              <p>
                I&apos;m <strong className="text-[#0C0C0E]">Kurra Pavan</strong>, a B.Tech Computer
                Science and Engineering graduate from{' '}
                <strong className="text-[#0C0C0E]">Lovely Professional University (2023–2027)</strong>
                . My focus lies in software development, interactive web interfaces, and exploring
                how technology can simplify real-world workflows.
              </p>
              <p>
                Over the course of my studies and independent projects, I&apos;ve built applications
                spanning highway operations simulations, centralized hospital outpatient portals,
                digital business websites, and internal HR dashboard prototypes.
              </p>
              <p>
                I approach every build with curiosity and attention to detail—prioritizing clean
                code structure, responsive layouts, and genuine usability over unnecessary
                complexity.
              </p>
            </div>
          </motion.div>

          {/* Selected Skills Grid */}
          <div className="space-y-8 border-t border-[#0C0C0E]/12 pt-12">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                  // Technical Stack
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0C0C0E] mt-2">
                  Selected Skills &amp; Tools
                </h2>
              </div>
              <Link
                to="/work"
                className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#0C0C0E] hover:text-[#FF4D29]"
              >
                <span>See Them in Action</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILLS_GROUPED.map((group) => (
                <div
                  key={group.category}
                  className="p-6 rounded-2xl bg-[#EAE6DE]/70 border border-[#0C0C0E]/10 space-y-4"
                >
                  <h3 className="font-mono text-xs uppercase tracking-widest text-[#5A5852]">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-[#F4F2ED] border border-[#0C0C0E]/12 text-xs font-mono text-[#0C0C0E]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Education Timeline */}
          <div className="space-y-8 border-t border-[#0C0C0E]/12 pt-12">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
              <GraduationCap className="w-4 h-4" />
              <span>// Education Timeline</span>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {EDUCATION_TIMELINE.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className="p-6 rounded-2xl bg-[#0C0C0E] text-[#F4F2ED] space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#FF4D29]">
                      <span>0{idx + 1}</span>
                      <span>{edu.period}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold leading-snug">{edu.degree}</h3>
                    <p className="text-sm text-[#F4F2ED]/80">{edu.institution}</p>
                  </div>
                  <p className="text-xs text-[#A19E96] leading-relaxed pt-2 border-t border-white/10">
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
