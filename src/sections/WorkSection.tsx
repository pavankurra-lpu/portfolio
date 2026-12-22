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
            { clipPath: 'inset(8% 6% 8% 6% round 24px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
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
    <section
      id="work"
      className="bg-[#0C0E14] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-5xl font-bold">Selected Work</h2>
            <p className="text-sm sm:text-base text-[#989AA6] max-w-xl">
              Client storefronts and personal engineering projects with live deployments.
            </p>
          </div>
        </div>

        {/* Featured Client Work: MAHI Sarees and Dresses */}
        <PerspectiveCard>
          <article className="rounded-3xl bg-[#131620] border border-white/10 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-2xl">
            <div ref={mahiMaskRef} className="lg:col-span-7 overflow-hidden rounded-2xl">
              <button
                type="button"
                data-cursor="view"
                onClick={() => onSelectProject(mahi)}
                className="w-full text-left group block relative bg-[#06070B]"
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
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#F2643D] text-[#06070B] font-semibold">
                  Client Work
                </span>
                <span className="text-[#989AA6]">{mahi.status}</span>
                <span className="text-[#989AA6]">• {mahi.location}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
                {mahi.title}
              </h3>

              <p className="text-sm sm:text-base text-[#989AA6] leading-relaxed">{mahi.intro}</p>

              <p className="text-xs text-[#F4F3EF]/85">
                <span className="text-[#F2643D] font-medium">Contribution:</span> {mahi.role}
              </p>

              <div className="flex flex-wrap gap-2">
                {mahi.techStack.slice(0, 7).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-[#0C0E14] border border-white/6 text-xs text-[#D1D5DB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectProject(mahi)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full bg-[#F4F3EF] hover:bg-[#F2643D] text-[#06070B] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={mahi.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-white/15 hover:border-white text-xs sm:text-sm text-[#F4F3EF] transition-colors"
                >
                  <span>Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </article>
        </PerspectiveCard>

        {/* Supporting Personal Projects */}
        <div className="grid md:grid-cols-2 gap-8">
          {PERSONAL_PROJECTS.map((project) => (
            <PerspectiveCard key={project.slug}>
              <article className="h-full rounded-3xl bg-[#131620] border border-white/8 hover:border-white/20 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => onSelectProject(project)}
                    className="w-full text-left group block overflow-hidden rounded-2xl bg-[#06070B] aspect-[16/10]"
                  >
                    <img
                      src={project.desktopImage}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#989AA6]">
                    <span>{project.category}</span>
                    <span>{project.status}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#F4F3EF]">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#989AA6] leading-relaxed">{project.intro}</p>

                  <p className="text-xs text-[#F4F3EF]/80">
                    <span className="text-[#F2643D] font-medium">Contribution:</span> Concept,
                    interface design &amp; frontend implementation
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#0C0E14] border border-white/6 text-xs text-[#D1D5DB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/8">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#F2643D] hover:bg-white text-[#06070B] text-xs font-semibold transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-white/15 hover:border-white text-xs text-[#F4F3EF] transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub repository"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-white/15 hover:border-white text-[#989AA6] hover:text-white transition-colors ml-auto"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>
              </article>
            </PerspectiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}
