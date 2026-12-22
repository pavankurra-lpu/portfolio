import { lazy, Suspense, useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { MARQUEE_TOOLS, SKILLS_CONSTELLATION } from '@/data/portfolioData';
import { useSupports3D } from '@/utils/deviceCapability';

const ThreadsBackdrop = lazy(() =>
  import('@/components/chrome/ThreadsBackdrop').then((m) => ({ default: m.ThreadsBackdrop }))
);

export function SkillsConstellationSection() {
  const supports3D = useSupports3D();
  const [hoveredProjects, setHoveredProjects] = useState<string[]>([]);

  return (
    <section className="relative bg-[#101624] text-[#F3F5FA] py-24 px-4 sm:px-8 overflow-hidden">
      {supports3D && (
        <Suspense fallback={null}>
          <ThreadsBackdrop />
        </Suspense>
      )}

      <div className="relative z-10 mx-auto max-w-6xl space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-5xl font-bold">Skills Constellation</h2>
            <p className="text-sm sm:text-base text-[#8E97AD]">
              Hover any technology to see the projects where it is used.
            </p>
          </div>
          {hoveredProjects.length > 0 && (
            <p className="text-xs font-medium text-[#FFB224]">
              Used in: {hoveredProjects.join(', ')}
            </p>
          )}
        </div>

        {/* Desktop Interactive Constellation */}
        <TooltipProvider delayDuration={100}>
          <div className="hidden md:grid md:grid-cols-2 gap-8">
            {SKILLS_CONSTELLATION.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl bg-[#05070D]/80 backdrop-blur-md border border-[#D9DEE8]/10 p-6 space-y-4"
              >
                <h3 className="font-display text-lg font-bold text-[#8FD3FF]">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <Tooltip key={skill.name}>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredProjects(skill.projects)}
                          onMouseLeave={() => setHoveredProjects([])}
                          onFocus={() => setHoveredProjects(skill.projects)}
                          onBlur={() => setHoveredProjects([])}
                          className="min-h-[38px] px-4 rounded-full bg-[#101624] border border-[#D9DEE8]/12 hover:border-[#FFB224] hover:text-[#FFB224] text-sm font-medium text-[#F3F5FA] transition-colors"
                        >
                          {skill.name}
                        </button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Projects: {skill.projects.join(', ')}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TooltipProvider>

        {/* Mobile Orbiting Circles Composition + Readable Groups */}
        <div className="md:hidden space-y-8">
          <div className="relative mx-auto w-64 h-64 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-[#05070D] border border-[#FFB224]/50 flex items-center justify-center text-xs font-bold text-[#FFB224]">
              Stack
            </div>
            <div className="absolute inset-4 rounded-full border border-[#8FD3FF]/20 animate-[spin_18s_linear_infinite]">
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#101624] text-[10px] text-[#F3F5FA]">
                React
              </span>
              <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#101624] text-[10px] text-[#F3F5FA]">
                Python
              </span>
            </div>
            <div className="absolute inset-0 rounded-full border border-[#D9DEE8]/15 animate-[spin_26s_linear_infinite_reverse]">
              <span className="absolute top-1/2 -left-3 -translate-y-1/2 px-2 py-0.5 rounded-full bg-[#101624] text-[10px] text-[#8FD3FF]">
                Three.js
              </span>
              <span className="absolute top-1/2 -right-3 -translate-y-1/2 px-2 py-0.5 rounded-full bg-[#101624] text-[10px] text-[#8FD3FF]">
                GSAP
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {SKILLS_CONSTELLATION.map((group) => (
              <div key={group.category} className="p-4 rounded-xl bg-[#05070D] space-y-2">
                <h3 className="text-sm font-semibold text-[#8FD3FF]">{group.category}</h3>
                <p className="text-xs text-[#8E97AD]">
                  {group.skills.map((s) => s.name).join(' • ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* One Magic UI Marquee of tools underneath */}
        <div className="overflow-hidden pt-4 border-t border-[#D9DEE8]/10">
          <div className="flex w-max animate-marquee gap-4">
            {[...MARQUEE_TOOLS, ...MARQUEE_TOOLS].map((tool, i) => (
              <span
                key={`${tool}-${i}`}
                className="px-4 py-2 rounded-full bg-[#05070D] border border-[#D9DEE8]/10 text-xs font-medium text-[#D9DEE8] whitespace-nowrap"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
