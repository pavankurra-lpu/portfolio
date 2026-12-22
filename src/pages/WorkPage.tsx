import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, AlertTriangle } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';
import { TiltedPreviewCard } from '@/components/TiltedPreviewCard';
import { DrillCoreDiagram, SmartDustbinDiagram } from '@/components/ProjectDiagrams';
import { ChipStage } from '@/components/three/ChipStage';

type FilterType = 'all' | 'client' | 'personal';

const CLIENT_PROJECTS = PROJECTS.filter((p) => p.type === 'client');

export function WorkPage() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [activeClientIdx, setActiveClientIdx] = useState(0);
  const clientStageRef = useRef<HTMLElement>(null);
  const archiveRef = useRef<HTMLDivElement>(null);

  const activeClient = CLIENT_PROJECTS[activeClientIdx] ?? CLIENT_PROJECTS[0];

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  // Pinned client screenshot stage on desktop
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (isTouch || reduced || !isDesktop || !clientStageRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: clientStageRef.current,
        start: 'top 72px',
        end: '+=520',
        pin: true,
        onUpdate: (self) => {
          const next = self.progress > 0.5 ? 1 : 0;
          setActiveClientIdx((prev) => (prev !== next ? next : prev));
        },
      });
    }, clientStageRef);

    return () => ctx.revert();
  }, []);

  // Layer-by-layer clip-path reveal on project previews
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !archiveRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.work-layer-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.72 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, archiveRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <StrataWipe
      title="Work — Kurra Pavan"
      description="Client storefronts, web applications, machine learning pipelines, and embedded systems by Kurra Pavan."
    >
      {/* Pinned Client Screenshot Stage */}
      <section
        ref={clientStageRef}
        className="surface-sandstone pt-24 md:pt-16 pb-16 px-4 sm:px-8 border-b border-[var(--rule)]"
      >
        <div className="mx-auto max-w-6xl grid grid-cols-12 gap-y-10 lg:gap-x-10 items-center">
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              {CLIENT_PROJECTS.map((proj, idx) => (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => setActiveClientIdx(idx)}
                  className={`min-h-[38px] px-4 rounded-full text-xs font-semibold transition-colors ${
                    activeClientIdx === idx
                      ? 'bg-[var(--ochre)] text-[var(--ochre-ink)]'
                      : 'border border-[var(--rule)] text-[var(--stone)] hover:text-[var(--ink)]'
                  }`}
                >
                  {proj.shortTitle}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[var(--ochre)]">
                Client work — {activeClient.status}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                {activeClient.title}
              </h2>
              {activeClient.location && (
                <p className="text-sm text-[var(--stone)]">{activeClient.location}</p>
              )}
              <p className="text-base text-[var(--stone)] max-w-[55ch] leading-relaxed">
                {activeClient.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to={`/work/${activeClient.slug}`}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-xs font-semibold transition-colors"
              >
                <span>Read case study</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              {activeClient.liveUrl && (
                <a
                  href={activeClient.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <TiltedPreviewCard>
              <Link
                to={`/work/${activeClient.slug}`}
                className="block group overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--paper)] screenshot-shadow"
              >
                {activeClient.desktopImage && (
                  <img
                    src={activeClient.desktopImage}
                    alt={activeClient.title}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-top transition-all duration-[2200ms] ease-in-out group-hover:object-bottom"
                  />
                )}
              </Link>
            </TiltedPreviewCard>
          </div>
        </div>
      </section>

      {/* Complete Project Archive with Chip digging beside the header */}
      <div ref={archiveRef} className="py-20 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="grid grid-cols-12 gap-6 items-center border-b border-[var(--rule)] pb-8 contour-backdrop">
            <div className="col-span-12 lg:col-span-8 space-y-4">
              <div className="space-y-2">
                <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)]">
                  Selected Work
                </h1>
                <p className="text-base text-[var(--stone)] max-w-[60ch]">
                  Client storefronts, simulations, machine learning, and embedded hardware.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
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

            <div className="col-span-12 lg:col-span-4 flex justify-center lg:justify-end">
              <ChipStage mode="dig" label="Digging through projects" className="w-44 h-44" />
            </div>
          </div>

          <div className="divide-y divide-[var(--rule)]">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.slug}
                id={`project-${project.slug}`}
                className="py-14 grid grid-cols-12 gap-y-10 lg:gap-x-12 items-center"
              >
                {/* Browser Frame + Overlapping Mobile Screenshot (or SVG Diagram) */}
                <div
                  className={`col-span-12 lg:col-span-7 work-layer-reveal ${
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
                        className="min-h-[44px] inline-flex items-center gap-1 text-sm text-[var(--stone)] hover:text-[var(--ink)] transition-colors"
                      >
                        <span>Live demo</span>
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
