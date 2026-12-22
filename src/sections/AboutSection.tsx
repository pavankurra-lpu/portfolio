import { useState } from 'react';
import { FileText } from 'lucide-react';
import { PERSONAL_INFO, SKILLS_GROUPED } from '../data/portfolioData';

export function AboutSection() {
  const [activeCategory, setActiveCategory] = useState<string>(SKILLS_GROUPED[0].category);

  const selectedGroup =
    SKILLS_GROUPED.find((g) => g.category === activeCategory) ?? SKILLS_GROUPED[0];

  return (
    <section
      id="about"
      className="bg-[#070709] text-[#F2EFE9] py-28 px-4 sm:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl space-y-20">
        {/* Editorial Narrative */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-editorial italic text-2xl text-[#E8522E]">The Craft</p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">
              About &amp; Capabilities
            </h2>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 border border-white/20 hover:border-[#E8522E] text-xs font-mono text-[#F2EFE9] hover:text-[#E8522E] transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#8C8A84] leading-relaxed">
            <p>
              I&apos;m <strong className="text-[#F2EFE9] font-medium">Kurra Pavan</strong>, pursuing
              a B.Tech in Computer Science and Engineering at{' '}
              <strong className="text-[#F2EFE9] font-medium">
                Lovely Professional University (2023–2027)
              </strong>
              . I enjoy turning operational and business requirements into clean, interactive web
              applications.
            </p>
            <p>
              My work spans a live boutique e-commerce platform for{' '}
              <strong className="text-[#F2EFE9] font-medium">MAHI Sarees and Dresses</strong>, a
              unified national highway operations simulation (SNHOP), a centralized hospital
              outpatient records portal (AYUVA Health), and conversion-focused business web
              experiences.
            </p>
          </div>
        </div>

        {/* Interactive Capabilities Matrix (No percentages, no icon walls) */}
        <div className="border-t border-white/10 pt-14 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-2">
            <p className="text-xs font-mono text-[#E8522E]">Interactive Capability Map</p>
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {SKILLS_GROUPED.map((group) => {
                const isSelected = group.category === activeCategory;
                return (
                  <button
                    key={group.category}
                    type="button"
                    onClick={() => setActiveCategory(group.category)}
                    onMouseEnter={() => setActiveCategory(group.category)}
                    className={`w-full min-h-[52px] flex items-center justify-between px-3 text-left transition-colors ${
                      isSelected
                        ? 'text-[#F2EFE9] bg-white/[0.04]'
                        : 'text-[#8C8A84] hover:text-[#F2EFE9]'
                    }`}
                  >
                    <span className="font-display text-base sm:text-lg font-semibold">
                      {group.category}
                    </span>
                    <span
                      className={`w-2 h-2 transition-colors ${
                        isSelected ? 'bg-[#E8522E]' : 'bg-white/20'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 border border-white/10 bg-[#111115] space-y-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EFE9]">
                {selectedGroup.category}
              </h3>
              <span className="font-mono text-xs text-[#E8522E]">
                {selectedGroup.items.length} tools
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {selectedGroup.items.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 border border-white/15 bg-[#070709] text-sm font-mono text-[#F2EFE9]"
                >
                  {item}
                </span>
              ))}
            </div>

            <p className="text-xs font-mono text-[#8C8A84] pt-2">
              Technologies verified across coursework, client builds, and deployed projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
