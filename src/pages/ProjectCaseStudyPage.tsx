import { lazy, Suspense, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Eye,
  AlertTriangle,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import { PROJECTS, ProjectCaseStudy } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { ProjectScreenshot } from '../components/ProjectScreenshot';

const LivePreviewModal = lazy(() =>
  import('../components/LivePreviewModal').then((m) => ({ default: m.LivePreviewModal }))
);

interface ProjectCaseStudyPageProps {
  slug: ProjectCaseStudy['slug'];
}

export function ProjectCaseStudyPage({ slug }: ProjectCaseStudyPageProps) {
  const [showLiveModal, setShowLiveModal] = useState(false);

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return <Navigate to="/work" replace />;

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  const isMahi = slug === 'mahi';

  // MAHI uses its wine and gold palette; other case studies use consistent dark agency surfaces
  const canvasClass = isMahi
    ? 'bg-[#3E0A16] text-[#F5F3EE]'
    : 'bg-[#07080A] text-[#F4F5F7]';

  const mutedText = isMahi ? 'text-[#F5F3EE]/80' : 'text-[#9CA3AF]';
  const surfaceBg = isMahi ? 'bg-[#2A0710]' : 'bg-[#0F1116] border border-white/8';
  const accentBtn = isMahi
    ? 'bg-[#D4AF37] hover:bg-[#F5F3EE] text-[#3E0A16]'
    : 'bg-[#F2643D] hover:bg-white text-[#07080A]';
  const accentText = isMahi ? 'text-[#D4AF37]' : 'text-[#F2643D]';

  return (
    <PageTransition
      title={`${project.shortTitle} — Kurra Pavan`}
      description={project.intro}
    >
      <article className={`${canvasClass} pt-32 pb-24 px-4 sm:px-8 transition-colors duration-500`}>
        <div className="mx-auto max-w-6xl space-y-16">
          {/* Top Navigation Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/work"
              className={`inline-flex items-center gap-2 text-xs font-medium hover:opacity-80 transition-opacity ${mutedText}`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Selected Work</span>
            </Link>
            <span
              className={`px-3.5 py-1 rounded-full text-xs font-semibold ${
                isMahi
                  ? 'bg-[#D4AF37]/20 text-[#D4AF37]'
                  : project.isInProgress
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-white/10 text-white'
              }`}
            >
              {project.status}
            </span>
          </div>

          {/* Hero Title & Metadata */}
          <div className="space-y-6 max-w-4xl">
            <p className={`text-sm font-medium ${accentText}`}>
              {project.category}
              {project.location ? ` • ${project.location}` : ''}
              {project.role ? ` • ${project.role}` : ''}
            </p>
            <TextReveal
              text={project.title}
              as="h1"
              className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.06]"
            />
            <p className={`text-base sm:text-xl leading-relaxed ${mutedText}`}>{project.intro}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors ${accentBtn}`}
              >
                <span>Open Live Application</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setShowLiveModal(true)}
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full border border-white/25 hover:border-white text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>Live Preview Modal</span>
              </button>
            </div>
          </div>

          {/* Disclaimer if applicable */}
          {project.disclaimer && (
            <div className="flex items-start gap-3 p-5 rounded-2xl bg-amber-500/10 text-amber-200 border border-amber-500/20">
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm leading-relaxed">{project.disclaimer}</p>
            </div>
          )}

          {/* Hero Real Screenshot carried via layoutId */}
          <ProjectScreenshot
            src={project.desktopImage}
            alt={project.title}
            layoutId={`project-hero-${project.slug}`}
            className="aspect-[16/9] shadow-2xl"
            priority
          />

          {/* Problem & Solution */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className={`p-7 rounded-2xl ${surfaceBg} space-y-3`}>
              <h2 className="font-display text-2xl font-bold">The Problem</h2>
              <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                {project.problem}
              </p>
            </div>

            <div className={`p-7 rounded-2xl ${surfaceBg} space-y-3`}>
              <h2 className="font-display text-2xl font-bold">The Solution</h2>
              <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                {project.solution}
              </p>
            </div>
          </div>

          {/* Additional Real Screenshots (MAHI multi-view + Mobile view) */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">Application Views</h2>
            {project.galleryImages ? (
              <div className="grid md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-8 space-y-6">
                  {project.galleryImages.slice(1).map((img) => (
                    <img
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full rounded-2xl shadow-lg object-cover"
                    />
                  ))}
                </div>
                <div className="md:col-span-4 flex justify-center">
                  <img
                    src={project.mobileImage}
                    alt={`${project.shortTitle} mobile view`}
                    loading="lazy"
                    className="w-64 rounded-2xl shadow-xl object-cover"
                  />
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8">
                  <img
                    src={project.desktopImage}
                    alt={`${project.shortTitle} desktop view`}
                    loading="lazy"
                    className="w-full rounded-2xl shadow-lg object-cover"
                  />
                </div>
                <div className="md:col-span-4 flex justify-center">
                  <img
                    src={project.mobileImage}
                    alt={`${project.shortTitle} mobile view`}
                    loading="lazy"
                    className="w-60 rounded-2xl shadow-xl object-cover"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Features */}
          <div className="space-y-8">
            <h2 className="font-display text-2xl sm:text-4xl font-bold">Key Features</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {project.features.map((feat) => (
                <div key={feat.title} className={`p-6 rounded-2xl ${surfaceBg} space-y-2.5`}>
                  <CheckCircle2 className={`w-5 h-5 ${accentText}`} />
                  <h3 className="font-display text-lg font-bold">{feat.title}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{feat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Implementation & Stack */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Technical Implementation
              </h2>
              <ul className="space-y-3">
                {project.implementation.map((step) => (
                  <li key={step} className={`flex items-start gap-3 text-sm sm:text-base ${mutedText}`}>
                    <Layers className={`w-4 h-4 shrink-0 mt-1 ${accentText}`} />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`lg:col-span-5 p-6 rounded-2xl ${surfaceBg} space-y-4`}>
              <h3 className={`text-sm font-semibold ${accentText}`}>Technology Stack</h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/10 text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="grid sm:grid-cols-2 gap-4 pt-6">
            <Link
              to={`/work/${prevProject.slug}`}
              className={`group p-6 rounded-2xl ${surfaceBg} transition-transform hover:-translate-y-0.5 flex items-center justify-between`}
            >
              <div>
                <p className={`text-xs ${mutedText}`}>Previous Project</p>
                <p className="font-display text-lg font-bold mt-1">{prevProject.shortTitle}</p>
              </div>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </Link>

            <Link
              to={`/work/${nextProject.slug}`}
              className={`group p-6 rounded-2xl ${surfaceBg} transition-transform hover:-translate-y-0.5 flex items-center justify-between text-right`}
            >
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div>
                <p className={`text-xs ${mutedText}`}>Next Project</p>
                <p className="font-display text-lg font-bold mt-1">{nextProject.shortTitle}</p>
              </div>
            </Link>
          </div>
        </div>
      </article>

      {showLiveModal && (
        <Suspense fallback={null}>
          <LivePreviewModal project={project} onClose={() => setShowLiveModal(false)} />
        </Suspense>
      )}
    </PageTransition>
  );
}
