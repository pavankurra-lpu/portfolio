import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CLIENT_PROJECTS,
  PERSONAL_INFO,
  PERSONAL_PROJECTS,
  ProjectCaseStudy,
} from '../data/portfolioData';
import { PerspectiveCard } from '../components/PerspectiveCard';
import { GithubIcon } from '../components/SocialIcons';

gsap.registerPlugin(ScrollTrigger);

interface WorkSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const mahiMaskRef = useRef<HTMLDivElement>(null);
  const mahi = CLIENT_PROJECTS[0];

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (mahiMaskRef.current) {
          gsap.fromTo(
            mahiMaskRef.current,
            { clipPath: 'inset(6% 4% 6% 4%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: mahiMaskRef.current,
                start: 'top 85%',
                end: 'top 35%',
                scrub: 0.5,
              },
            }
          );
        }
      });
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section id="work" className="bg-[#F2EFE9] text-[#070709] py-28 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#070709]/12 pb-8">
          <div className="space-y-2">
            <p className="font-editorial italic text-2xl text-[#E8522E]">Selected Works</p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold">
              Products &amp; Case Studies
            </h2>
          </div>
          <p className="text-sm text-[#5C5A54] max-w-sm">
            Real client storefronts and engineering builds—click any frame to inspect problem,
            architecture, and live views.
          </p>
        </div>

        {/* Featured Client Work: MAHI Sarees and Dresses */}
        <PerspectiveCard>
          <article className="border border-[#070709]/15 bg-[#E6E1D6] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div ref={mahiMaskRef} className="lg:col-span-7 overflow-hidden">
              <button
                type="button"
                data-cursor="view"
                onClick={() => onSelectProject(mahi)}
                className="w-full text-left group block bg-[#070709]"
              >
                <img
                  src={mahi.desktopImage}
                  alt={mahi.title}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </button>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                <span className="px-2.5 py-1 bg-[#070709] text-[#F2EFE9]">Client Work</span>
                <span className="text-[#E8522E] font-medium">{mahi.status}</span>
                <span className="text-[#5C5A54]">/ {mahi.location}</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                {mahi.title}
              </h3>

              <p className="text-sm sm:text-base text-[#5C5A54] leading-relaxed">{mahi.intro}</p>

              <p className="text-xs font-mono text-[#070709]">
                Role: <span className="text-[#E8522E]">{mahi.role}</span>
              </p>

              <div className="flex flex-wrap gap-1.5">
                {mahi.techStack.slice(0, 7).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 border border-[#070709]/15 text-xs font-mono text-[#070709]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(mahi)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 bg-[#070709] hover:bg-[#E8522E] text-[#F2EFE9] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Inspect Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={mahi.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-5 border border-[#070709]/25 hover:border-[#070709] text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        </PerspectiveCard>

        {/* Supporting Personal Projects in Editorial Asymmetric Rows */}
        <div className="space-y-12">
          {PERSONAL_PROJECTS.map((project, idx) => (
            <PerspectiveCard key={project.slug}>
              <article className="border-t border-[#070709]/15 pt-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => onSelectProject(project)}
                    className="w-full text-left group block overflow-hidden border border-[#070709]/12 bg-[#070709]"
                  >
                    <img
                      src={project.desktopImage}
                      alt={project.title}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                </div>

                <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#5C5A54]">
                    <span className="text-[#E8522E]">{project.status}</span>
                    <span>/</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#5C5A54] leading-relaxed">
                    {project.intro}
                  </p>

                  <p className="text-xs font-mono text-[#070709]">
                    Contribution: Concept, UI architecture &amp; frontend implementation
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 border border-[#070709]/15 text-xs font-mono text-[#070709]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 bg-[#070709] hover:bg-[#E8522E] text-[#F2EFE9] text-xs font-semibold transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-4 border border-[#070709]/25 hover:border-[#070709] text-xs font-medium transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub repository"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[#070709]/20 hover:border-[#070709] text-[#070709] transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            </PerspectiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
