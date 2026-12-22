import { MARQUEE_TOOLS, SKILLS_CONSTELLATION } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';

export function SkillsPage() {
  return (
    <StrataWipe
      title="Skills — Kurra Pavan"
      description="Readable skills index mapping technologies to the projects where Kurra Pavan used them."
    >
      <div className="pt-24 md:pt-16 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="space-y-3 border-b border-[var(--rule)] pb-8">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)]">
              Skills Index
            </h1>
            <p className="text-base text-[var(--stone)] max-w-[60ch]">
              Technologies grouped by domain, alongside the projects where each was applied.
            </p>
          </div>

          <div className="space-y-12">
            {SKILLS_CONSTELLATION.map((group) => (
              <section key={group.category} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[var(--ochre)]">
                  {group.category}
                </h2>
                <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="py-4 grid grid-cols-12 gap-4 items-baseline"
                    >
                      <span className="col-span-12 sm:col-span-4 font-medium text-[var(--ink)]">
                        {skill.name}
                      </span>
                      <span className="col-span-12 sm:col-span-8 text-sm text-[var(--stone)]">
                        {skill.projects.join(' • ')}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Magic UI-inspired Marquee */}
          <div className="overflow-hidden border-t border-b border-[var(--rule)] py-4">
            <div className="flex w-max animate-marquee gap-4">
              {[...MARQUEE_TOOLS, ...MARQUEE_TOOLS].map((tool, i) => (
                <span
                  key={`${tool}-${i}`}
                  className="px-4 py-1.5 rounded-full bg-[var(--paper-alt)] text-xs font-medium text-[var(--ink)] whitespace-nowrap"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </StrataWipe>
  );
}
