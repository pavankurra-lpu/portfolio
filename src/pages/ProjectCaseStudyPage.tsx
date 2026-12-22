import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, AlertTriangle, Check } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';
import { LiquidWipe } from '@/components/LiquidWipe';
import { BlurText, BlurFade, DecryptedText } from '@/components/effects/TextEffects';

export function ProjectCaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return <Navigate to="/work" replace />;

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <LiquidWipe title={`${project.shortTitle} — Kurra Pavan`} description={project.intro}>
      <article className="bg-[#05070D] text-[#F3F5FA] pt-24 md:pt-32 pb-24 px-4 sm:px-8 min-h-screen">
        <div className="mx-auto max-w-5xl space-y-14">
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/work"
              className="min-h-[44px] inline-flex items-center gap-2 text-sm text-[#8E97AD] hover:text-[#FFB224] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Work</span>
            </Link>
            <span className="px-3.5 py-1 rounded-full bg-[#101624] border border-[#D9DEE8]/12 text-xs font-medium text-[#FFB224]">
              {project.status}
            </span>
          </div>

          <div className="space-y-5">
            <p className="text-sm font-medium text-[#8FD3FF]">
              {project.category}
              {project.location ? ` • ${project.location}` : ''}
              {project.date ? ` • ${project.date}` : ''}
            </p>
            <BlurText
              text={project.title}
              className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.06]"
            />
            <BlurFade>
              <p className="text-base sm:text-xl text-[#8E97AD] leading-relaxed">{project.intro}</p>
            </BlurFade>

            {project.liveUrl && (
              <div className="pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#FFB224] hover:bg-[#F3F5FA] text-[#05070D] text-sm font-semibold transition-colors"
                >
                  <span>Visit Live Application</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>

          {project.disclaimer && (
            <div className="flex items-start gap-3 p-5 rounded-2xl bg-[#101624] border border-[#FFB224]/30 text-sm text-[#F3F5FA]">
              <AlertTriangle className="w-5 h-5 text-[#FFB224] shrink-0 mt-0.5" />
              <p>{project.disclaimer}</p>
            </div>
          )}

          {project.desktopImage && (
            <BlurFade delay={0.1}>
              <img
                src={project.desktopImage}
                alt={project.title}
                className="w-full rounded-2xl border border-[#D9DEE8]/10 object-cover"
              />
            </BlurFade>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            <BlurFade className="p-7 rounded-2xl bg-[#101624] border border-[#D9DEE8]/10 space-y-2">
              <h2 className="font-display text-2xl font-bold text-[#8FD3FF]">Problem</h2>
              <p className="text-sm sm:text-base text-[#8E97AD] leading-relaxed">
                {project.problem}
              </p>
            </BlurFade>

            <BlurFade
              delay={0.05}
              className="p-7 rounded-2xl bg-[#101624] border border-[#D9DEE8]/10 space-y-2"
            >
              <h2 className="font-display text-2xl font-bold text-[#FFB224]">Solution</h2>
              <p className="text-sm sm:text-base text-[#8E97AD] leading-relaxed">
                {project.solution}
              </p>
            </BlurFade>
          </div>

          <BlurFade className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">Key Capabilities</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.features.map((f) => (
                <div
                  key={f.title}
                  className="p-5 rounded-xl bg-[#101624] border border-[#D9DEE8]/10 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-[#FFB224]">
                    <Check className="w-4 h-4" />
                    <h3 className="font-display text-base font-bold text-[#F3F5FA]">{f.title}</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8E97AD]">{f.detail}</p>
                </div>
              ))}
            </div>
          </BlurFade>

          {project.galleryImages && (
            <BlurFade className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Additional Views</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {project.galleryImages.slice(1).map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full rounded-xl border border-[#D9DEE8]/10 object-cover"
                  />
                ))}
              </div>
            </BlurFade>
          )}

          {/* Decrypted Text on Tech Stack */}
          <BlurFade className="p-6 rounded-2xl bg-[#101624] border border-[#D9DEE8]/10 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#8FD3FF]">
              Technology Stack (hover to decrypt)
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-1.5 rounded-full bg-[#05070D] border border-[#D9DEE8]/15 text-xs font-medium text-[#F3F5FA]"
                >
                  <DecryptedText text={tech} />
                </span>
              ))}
            </div>
          </BlurFade>

          <div className="grid sm:grid-cols-2 gap-4 pt-4">
            <Link
              to={`/work/${prevProject.slug}`}
              className="p-6 rounded-2xl bg-[#101624] border border-[#D9DEE8]/10 hover:border-[#FFB224] transition-colors flex items-center justify-between"
            >
              <div>
                <p className="text-xs text-[#8E97AD]">Previous</p>
                <p className="font-display text-lg font-bold">{prevProject.shortTitle}</p>
              </div>
              <ArrowLeft className="w-5 h-5" />
            </Link>

            <Link
              to={`/work/${nextProject.slug}`}
              className="p-6 rounded-2xl bg-[#101624] border border-[#D9DEE8]/10 hover:border-[#FFB224] transition-colors flex items-center justify-between text-right"
            >
              <ArrowRight className="w-5 h-5" />
              <div>
                <p className="text-xs text-[#8E97AD]">Next</p>
                <p className="font-display text-lg font-bold">{nextProject.shortTitle}</p>
              </div>
            </Link>
          </div>
        </div>
      </article>
    </LiquidWipe>
  );
}
