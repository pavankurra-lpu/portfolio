import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, AlertTriangle, Check } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { DrillCoreDiagram, SmartDustbinDiagram } from '@/components/ProjectDiagrams';

const StageCanvas = lazy(() =>
  import('@/components/three/StageCanvas').then((m) => ({ default: m.StageCanvas }))
);
const DrillCoreModel = lazy(() =>
  import('@/components/three/DrillCoreModel').then((m) => ({ default: m.DrillCoreModel }))
);
const SmartDustbinModel = lazy(() =>
  import('@/components/three/SmartDustbinModel').then((m) => ({ default: m.SmartDustbinModel }))
);
const ClientDevicesModel = lazy(() =>
  import('@/components/three/ClientDevicesModel').then((m) => ({ default: m.ClientDevicesModel }))
);
const SnhopHighwayModel = lazy(() =>
  import('@/components/three/SnhopHighwayModel').then((m) => ({ default: m.SnhopHighwayModel }))
);

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const [galleryImg, setGalleryImg] = useState<{ src: string; alt: string } | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return <Navigate to="/work" replace />;

  const project = PROJECTS[index];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  const has3DStage =
    project.slug === 'drill-core-lithology' ||
    project.slug === 'smart-dustbin' ||
    project.slug === 'snhop' ||
    (project.type === 'client' && project.desktopImage && project.mobileImage);

  const staticDiagramOrImage =
    project.desktopImage ? (
      <img
        src={project.desktopImage}
        alt={project.title}
        width={1440}
        height={900}
        className="w-full h-full object-cover rounded-xl"
      />
    ) : project.slug === 'drill-core-lithology' ? (
      <DrillCoreDiagram />
    ) : (
      <SmartDustbinDiagram />
    );

  return (
    <StrataWipe title={`${project.shortTitle} — Kurra Pavan`} description={project.intro}>
      <article className="pt-24 md:pt-16 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-5xl space-y-12">
          <div className="flex items-center justify-between gap-4 border-b border-[var(--rule)] pb-6">
            <Link
              to="/work"
              className="min-h-[44px] inline-flex items-center gap-2 text-sm text-[var(--stone)] hover:text-[var(--ochre)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to work</span>
            </Link>
            <span className="text-xs font-semibold text-[var(--ochre)]">{project.status}</span>
          </div>

          <div className="space-y-5 contour-backdrop">
            <p className="text-sm text-[var(--stone)]">
              {project.category}
              {project.location ? ` • ${project.location}` : ''}
              {project.date ? ` • ${project.date}` : ''}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)] leading-[1.04]">
              {project.title}
            </h1>
            <p className="text-lg text-[var(--stone)] max-w-[64ch] leading-relaxed">
              {project.intro}
            </p>

            {project.liveUrl && (
              <div className="pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-sm font-semibold transition-colors"
                >
                  <span>Visit live site</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>

          {project.disclaimer && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-[var(--paper-alt)] border border-[var(--rule)] text-sm text-[var(--ink)]">
              <AlertTriangle className="w-5 h-5 text-[var(--ochre)] shrink-0 mt-0.5" />
              <p>{project.disclaimer}</p>
            </div>
          )}

          {/* Dedicated single WebGL 3D Stage for the project (with static fallback) */}
          {has3DStage ? (
            <div className="surface-sandstone rounded-2xl border border-[var(--rule)] p-4 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--stone)]">
                <span className="font-semibold text-[var(--ochre)]">
                  {project.slug === 'snhop'
                    ? 'Interactive simulation preview — Stylized highway & toll gate'
                    : project.slug === 'drill-core-lithology'
                      ? 'Interactive 3D rock core — Layers separate as you scroll'
                      : project.slug === 'smart-dustbin'
                        ? 'Interactive 3D sensor bin — Hover to open lid & raise fill level'
                        : 'Interactive 3D device showcase — Laptop & phone open on scroll'}
                </span>
              </div>
              <Suspense fallback={staticDiagramOrImage}>
                <StageCanvas
                  className="w-full h-72 sm:h-96"
                  cameraPosition={[0, 0.35, 4.4]}
                  fov={40}
                  ariaLabel={`${project.title} 3D model`}
                  fallback={staticDiagramOrImage}
                >
                  {project.slug === 'drill-core-lithology' && (
                    <DrillCoreModel separation={scrollProgress} />
                  )}
                  {project.slug === 'smart-dustbin' && <SmartDustbinModel />}
                  {project.slug === 'snhop' && <SnhopHighwayModel />}
                  {project.type === 'client' && project.desktopImage && project.mobileImage && (
                    <ClientDevicesModel
                      desktopTextureUrl={project.desktopImage}
                      mobileTextureUrl={project.mobileImage}
                      openProgress={Math.min(1, 0.4 + scrollProgress * 1.4)}
                    />
                  )}
                </StageCanvas>
              </Suspense>
            </div>
          ) : project.desktopImage ? (
            <button
              type="button"
              onClick={() =>
                setGalleryImg({ src: project.desktopImage!, alt: project.title })
              }
              className="w-full block overflow-hidden rounded-xl border border-[var(--rule)] screenshot-shadow cursor-zoom-in"
            >
              <img
                src={project.desktopImage}
                alt={project.title}
                width={1440}
                height={900}
                className="w-full object-cover"
              />
            </button>
          ) : null}

          {/* Also keep full-resolution clickable desktop preview for client/snhop */}
          {has3DStage && project.desktopImage && (
            <button
              type="button"
              onClick={() =>
                setGalleryImg({ src: project.desktopImage!, alt: project.title })
              }
              className="w-full block overflow-hidden rounded-xl border border-[var(--rule)] screenshot-shadow cursor-zoom-in"
            >
              <img
                src={project.desktopImage}
                alt={project.title}
                width={1440}
                height={900}
                className="w-full object-cover"
              />
            </button>
          )}

          {/* Keep architecture SVG diagram on Drill Core & Smart Dustbin */}
          {!project.desktopImage && (
            project.slug === 'drill-core-lithology' ? <DrillCoreDiagram /> : <SmartDustbinDiagram />
          )}

          <div className="grid md:grid-cols-2 gap-8 border-t border-[var(--rule)] pt-10">
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">Problem</h2>
              <p className="text-base text-[var(--stone)] leading-relaxed">{project.problem}</p>
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">Solution</h2>
              <p className="text-base text-[var(--stone)] leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="space-y-4 border-t border-[var(--rule)] pt-10">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">Features</h2>
            <ul className="grid sm:grid-cols-2 gap-4">
              {project.features.map((f) => (
                <li key={f.title} className="flex items-start gap-2.5 text-sm text-[var(--stone)]">
                  <Check className="w-4 h-4 text-[var(--ochre)] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[var(--ink)] font-medium">{f.title}:</strong> {f.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 border-t border-[var(--rule)] pt-10">
            <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-full bg-[var(--paper-alt)] text-xs font-medium text-[var(--ink)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.galleryImages && (
            <div className="space-y-4 border-t border-[var(--rule)] pt-10">
              <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                Gallery (click to enlarge)
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {project.galleryImages.map((img) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setGalleryImg(img)}
                    className="overflow-hidden rounded-xl border border-[var(--rule)] screenshot-shadow cursor-zoom-in"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full aspect-[16/10] object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-[var(--rule)] pt-10 flex items-center justify-between">
            <span className="text-sm text-[var(--stone)]">Next project</span>
            <Link
              to={`/work/${nextProject.slug}`}
              className="min-h-[44px] inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-semibold text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
            >
              <span>{nextProject.shortTitle}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </article>

      <Dialog open={Boolean(galleryImg)} onOpenChange={(o) => !o && setGalleryImg(null)}>
        <DialogContent className="p-2 sm:p-4 max-w-5xl">
          {galleryImg && (
            <img
              src={galleryImg.src}
              alt={galleryImg.alt}
              className="w-full max-h-[82vh] object-contain rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>
    </StrataWipe>
  );
}
