import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import { PerspectiveCard } from '@/components/PerspectiveCard';

gsap.registerPlugin(ScrollTrigger);

export function ProjectGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const galleryProjects = PROJECTS.filter(
    (p) => p.slug !== 'mahi' && p.slug !== 'ekadanta'
  );

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        if (!sectionRef.current || !trackRef.current) return;
        const track = trackRef.current;

        gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth + 100),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${Math.max(800, track.scrollWidth - window.innerWidth)}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#05070D] text-[#F3F5FA] py-24 px-4 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="font-display text-3xl sm:text-5xl font-bold">Project Gallery</h2>
        <Link
          to="/work"
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFB224] hover:text-[#F3F5FA] transition-colors"
        >
          <span>Filter all projects</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div ref={trackRef} className="flex flex-col md:flex-row gap-8 md:w-max mx-auto md:mx-0 md:pl-8">
        {galleryProjects.map((project) => (
          <PerspectiveCard key={project.slug} className="w-full md:w-[500px] lg:w-[560px] shrink-0">
            <article className="h-full rounded-2xl bg-[#101624] border border-[#D9DEE8]/10 p-6 flex flex-col justify-between gap-5">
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
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </Link>
                ) : (
                  <Link
                    to={`/work/${project.slug}`}
                    data-cursor="view"
                    className="block rounded-xl bg-[#05070D] border border-[#D9DEE8]/10 p-6 aspect-[16/10] flex flex-col justify-between"
                  >
                    <span className="text-xs font-medium text-[#8FD3FF]">{project.category}</span>
                    <div className="space-y-2">
                      <p className="font-display text-2xl font-bold text-[#F3F5FA]">
                        {project.title}
                      </p>
                      <p className="text-xs text-[#8E97AD]">{project.date}</p>
                    </div>
                  </Link>
                )}

                <div className="flex items-center justify-between gap-2 text-xs text-[#8E97AD]">
                  <span>{project.category}</span>
                  <span className={project.isInProgress ? 'text-[#FFB224]' : ''}>
                    {project.status}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F3F5FA]">
                  {project.title}
                </h3>

                <p className="text-sm text-[#8E97AD] leading-relaxed">{project.tagline}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#D9DEE8]/10">
                <Link
                  to={`/work/${project.slug}`}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFB224] hover:text-[#F3F5FA] transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1 text-xs text-[#8E97AD] hover:text-[#F3F5FA] transition-colors"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          </PerspectiveCard>
        ))}
      </div>
    </section>
  );
}
