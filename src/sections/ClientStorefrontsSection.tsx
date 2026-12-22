import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CLIENT_PROJECTS } from '@/data/portfolioData';
import { useSupports3D } from '@/utils/deviceCapability';

const SilkBackdrop = lazy(() =>
  import('@/components/chrome/SilkBackdrop').then((m) => ({ default: m.SilkBackdrop }))
);

export function ClientStorefrontsSection() {
  const supports3D = useSupports3D();

  return (
    <section className="relative bg-[#05070D] text-[#F3F5FA] py-24 px-4 sm:px-8 overflow-hidden">
      {supports3D && (
        <Suspense fallback={null}>
          <SilkBackdrop />
        </Suspense>
      )}

      <div className="relative z-10 mx-auto max-w-6xl space-y-12">
        <div className="space-y-2">
          <h2 className="font-display text-3xl sm:text-5xl font-bold">Client Storefronts</h2>
          <p className="text-base text-[#8E97AD] max-w-xl">
            Commercial websites designed and built for local and digital-first businesses.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {CLIENT_PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="rounded-2xl bg-[#101624]/90 backdrop-blur-md border border-[#D9DEE8]/12 p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                {project.desktopImage && (
                  <Link
                    to={`/work/${project.slug}`}
                    data-cursor="view"
                    className="block overflow-hidden rounded-xl bg-[#05070D] aspect-[16/10] group"
                  >
                    <img
                      src={project.desktopImage}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </Link>
                )}

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#FFB224] font-semibold">{project.status}</span>
                  {project.location && <span className="text-[#8E97AD]">{project.location}</span>}
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold">{project.title}</h3>
                <p className="text-sm text-[#8E97AD] leading-relaxed">{project.intro}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-[#D9DEE8]/10">
                <Link
                  to={`/work/${project.slug}`}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#FFB224] hover:bg-[#F3F5FA] text-[#05070D] text-xs font-semibold transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-[#F3F5FA] hover:text-[#8FD3FF] transition-colors"
                  >
                    <span>Visit Live Storefront</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
