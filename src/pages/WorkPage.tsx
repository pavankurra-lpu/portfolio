import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight, Eye, ExternalLink } from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '@/data/portfolioData';
import { SnhopStorySection } from '@/sections/SnhopStorySection';
import { LiquidWipe } from '@/components/LiquidWipe';
import { Dialog, DialogContent } from '@/components/ui/dialog';

gsap.registerPlugin(Flip);

type FilterType = 'all' | 'client' | 'personal';

export function WorkPage() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [previewProject, setPreviewProject] = useState<ProjectCaseStudy | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleFilter = (next: FilterType) => {
    if (next === filter) return;
    const state = gridRef.current
      ? Flip.getState(gridRef.current.querySelectorAll('.work-flip-card'))
      : null;

    setFilter(next);

    requestAnimationFrame(() => {
      if (state && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        Flip.from(state, {
          duration: 0.45,
          ease: 'power2.out',
          stagger: 0.04,
          absolute: false,
        });
      }
    });
  };

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.type === filter);

  return (
    <LiquidWipe
      title="Work — Kurra Pavan"
      description="Client storefronts, web applications, machine learning pipelines, and embedded systems by Kurra Pavan."
    >
      <SnhopStorySection />
      <div className="bg-[#05070D] text-[#F3F5FA] pt-24 md:pt-32 pb-24 px-4 sm:px-8 min-h-screen">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold">Selected Work</h1>
              <p className="text-base text-[#8E97AD]">
                Client storefronts, simulations, machine learning, and embedded hardware.
              </p>
            </div>

            {/* GSAP Flip Filters */}
            <div className="flex items-center gap-2">
              {(['all', 'client', 'personal'] as FilterType[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleFilter(item)}
                  className={`min-h-[40px] px-5 rounded-full text-xs font-semibold capitalize transition-colors ${
                    filter === item
                      ? 'bg-[#FFB224] text-[#05070D]'
                      : 'bg-[#101624] text-[#8E97AD] hover:text-[#F3F5FA]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div ref={gridRef} className="grid md:grid-cols-2 gap-8">
            {visibleProjects.map((project) => (
              <article
                key={project.slug}
                className="work-flip-card rounded-2xl bg-[#101624] border border-[#D9DEE8]/10 p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  {project.desktopImage ? (
                    <Link
                      to={`/work/${project.slug}`}
                      data-cursor="view"
                      className="block overflow-hidden rounded-xl bg-[#05070D] aspect-[16/10] group"
                    >
                      <img
                        src={project.desktopImage}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </Link>
                  ) : (
                    <Link
                      to={`/work/${project.slug}`}
                      data-cursor="view"
                      className="block rounded-xl bg-[#05070D] border border-[#D9DEE8]/10 p-6 aspect-[16/10] flex flex-col justify-between"
                    >
                      <span className="text-xs font-medium text-[#8FD3FF]">{project.category}</span>
                      <p className="font-display text-2xl font-bold">{project.title}</p>
                    </Link>
                  )}

                  <div className="flex items-center justify-between text-xs text-[#8E97AD]">
                    <span>{project.category}</span>
                    <span className={project.isInProgress ? 'text-[#FFB224]' : ''}>
                      {project.status}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold">{project.title}</h2>
                  <p className="text-sm text-[#8E97AD] leading-relaxed">{project.intro}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#D9DEE8]/10">
                  <Link
                    to={`/work/${project.slug}`}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#FFB224] hover:bg-[#F3F5FA] text-[#05070D] text-xs font-semibold transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>

                  {project.liveUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-[#D9DEE8]/15 hover:border-[#8FD3FF] text-xs text-[#F3F5FA] transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Preview</span>
                      </button>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center gap-1 text-xs text-[#8E97AD] hover:text-[#F3F5FA] ml-auto"
                      >
                        <span>Open</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* shadcn Dialog Live Preview */}
      <Dialog open={Boolean(previewProject)} onOpenChange={(o) => !o && setPreviewProject(null)}>
        <DialogContent className="p-0 overflow-hidden h-[82vh] flex flex-col">
          {previewProject && (
            <>
              <div className="px-6 py-4 bg-[#05070D] border-b border-[#D9DEE8]/10 pr-16">
                <h3 className="font-display text-base font-bold truncate">
                  {previewProject.title}
                </h3>
                <p className="text-xs text-[#8E97AD] truncate">{previewProject.liveUrl}</p>
              </div>
              <div className="flex-1 bg-white">
                <iframe
                  src={previewProject.liveUrl}
                  title={previewProject.title}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </LiquidWipe>
  );
}
