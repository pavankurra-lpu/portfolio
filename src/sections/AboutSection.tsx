import { FileText } from 'lucide-react';
import { PERSONAL_INFO, SKILLS_GROUPED } from '../data/portfolioData';

export function AboutSection() {
  return (
    <>
      {/* About */}
      <section
        id="about"
        className="bg-[#06070B] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8"
      >
        <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">About Me</h2>
            <p className="text-base text-[#989AA6] leading-relaxed">
              Practical engineering grounded in Computer Science fundamentals.
            </p>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full border border-white/15 hover:border-white text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#989AA6] leading-relaxed">
            <p>
              I&apos;m <strong className="text-white font-medium">Kurra Pavan</strong>, pursuing a
              B.Tech in Computer Science and Engineering at{' '}
              <strong className="text-white font-medium">
                Lovely Professional University (2023–2027)
              </strong>
              . I enjoy turning operational and business requirements into clean, interactive web
              applications.
            </p>
            <p>
              My project work spans a live boutique e-commerce platform for{' '}
              <strong className="text-white font-medium">MAHI Sarees and Dresses</strong>, a
              unified national highway operations simulation (SNHOP), a centralized hospital
              outpatient records portal (AYUVA Health), and business web experiences.
            </p>
            <p>
              My goal is to join a product-focused software engineering team where strong frontend
              craft, interactive motion, and clean architecture drive meaningful user experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="bg-[#0C0E14] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8"
      >
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Skills &amp; Technologies
            </h2>
            <p className="text-sm sm:text-base text-[#989AA6]">
              Technologies and tools used across my coursework, client builds, and personal
              projects.
            </p>
          </div>

          <div className="divide-y divide-white/8 border-t border-b border-white/8">
            {SKILLS_GROUPED.map((group) => (
              <div
                key={group.category}
                className="py-5 grid md:grid-cols-12 gap-4 items-baseline"
              >
                <h3 className="md:col-span-4 font-display text-base sm:text-lg font-semibold text-white">
                  {group.category}
                </h3>
                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-full bg-[#131620] border border-white/8 text-xs sm:text-sm font-medium text-[#D1D5DB]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
