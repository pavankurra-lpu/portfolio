import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, AlertTriangle } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';
import { TiltedPreviewCard } from '@/components/TiltedPreviewCard';
import { DrillCoreDiagram, SmartDustbinDiagram } from '@/components/ProjectDiagrams';

type FilterType = 'all' | 'client' | 'personal';

export function WorkPage() {
  const [filter, setFilter] = useState<FilterType>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <StrataWipe
      title="Work — Kurra Pavan"
      description="Client storefronts, web applications, machine learning pipelines, and embedded systems by Kurra Pavan."
    >
      <div className="pt-24 md:pt-16 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--rule)] pb-8">
            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)]">
                Selected Work
              </h1>
              <p className="text-base text-[var(--stone)] max-w-[60ch]">
                Client storefronts, simulations, machine learning, and embedded hardware.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {(['all', 'client', 'personal'] as FilterType[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`min-h-[40px] px-5 rounded-full text-xs font-semibold capitalize transition-colors ${
                    filter === item
                      ? 'bg-[var(--ochre)] text-[var(--ochre-ink)]'
                      : 'border border-[var(--rule)] text-[var(--stone)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[var(--rule)]">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.slug}
                className="py-14 grid grid-cols-12 gap-y-10 lg:gap-x-12 items-center"
              >
                {/* Browser Frame + Overlapping Mobile Screenshot (or SVG Diagram) */}
                <div
                  className={`col-span-12 lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  {project.desktopImage ? (
                    <TiltedPreviewCard>
                      <div className="relative pb-6 pr-4 sm:pr-8">
                        <Link
                          to={`/work/${project.slug}`}
                          className="block group overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--paper-alt)] screenshot-shadow"
                        >
                          {/* Minimal Browser Chrome */}
                          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--rule)] bg-[var(--paper-alt)]">
                            <span className="w-2 h-2 rounded-full bg-[var(--stone)]/40" />
                            <span className="w-2 h-2 rounded-full bg-[var(--stone)]/40" />
                            <span className="w-2 h-2 rounded-full bg-[var(--stone)]/40" />
                          </div>
                          <img
                            src={project.desktopImage}
                            alt={project.title}
                            width={1440}
                            height={900}
                            loading="lazy"
                            className="w-full aspect-[16/10] object-cover object-top transition-all duration-[2000ms] ease-in-out group-hover:object-bottom"
                          />
                        </Link>

                        {project.mobileImage && (
                          <div className="absolute right-0 bottom-0 w-24 sm:w-32 rounded-xl overflow-hidden border border-[var(--rule)] bg-[var(--paper)] screenshot-shadow">
                            <img
                              src={project.mobileImage}
                              alt={`${project.shortTitle} mobile view`}
                              width={390}
                              height={844}
                              loading="lazy"
                              className="w-full h-auto object-cover"
                            />
                          </div>
                        )}
                      </div>
                    </TiltedPreviewCard>
                  ) : project.slug === 'drill-core-lithology' ? (
                    <DrillCoreDiagram />
                  ) : (
                    <SmartDustbinDiagram />
                  )}
                </div>

                {/* Text Column */}
                <div
                  className={`col-span-12 lg:col-span-5 space-y-4 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <p className="text-xs font-semibold text-[var(--ochre)]">
                    {project.type === 'client' ? 'Client work' : 'Personal'} — {project.status}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                    {project.title}
                  </h2>
                  <p className="text-base text-[var(--stone)] max-w-[50ch] leading-relaxed">
                    {project.intro}
                  </p>

                  {project.disclaimer && (
                    <div className="flex items-start gap-2 text-xs text-[var(--stone)]">
                      <AlertTriangle className="w-4 h-4 text-[var(--ochre)] shrink-0 mt-0.5" />
                      <p>{project.disclaimer}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-[var(--paper-alt)] text-xs text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      to={`/work/${project.slug}`}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-xs font-semibold transition-colors"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center gap-1 text-sm font-medium text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
                      >
                        <span>Visit live site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </StrataWipe>
  );
}
