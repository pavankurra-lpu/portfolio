import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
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
import { ProjectMockup } from '../components/ProjectMockup';
import { LivePreviewModal } from '../components/LivePreviewModal';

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

  const isDarkCanvas = slug === 'snhop' || slug === 'ekadanta';
  const canvasClass =
    slug === 'snhop'
      ? 'bg-[#0C0C0E] text-[#F4F2ED] bg-grid-obsidian'
      : slug === 'ekadanta'
        ? 'bg-[#1A1610] text-[#F4F2ED]'
        : 'bg-[#F4F2ED] text-[#0C0C0E] bg-grid-paper bg-grain';

  const mutedText = isDarkCanvas ? 'text-[#A19E96]' : 'text-[#5A5852]';
  const borderClass = isDarkCanvas ? 'border-white/12' : 'border-[#0C0C0E]/12';
  const cardBg =
    slug === 'snhop'
      ? 'bg-[#151519]'
      : slug === 'ekadanta'
        ? 'bg-[#241E16]'
        : 'bg-[#EAE6DE]/75';

  return (
    <PageTransition
      title={`${project.shortTitle} Case Study — Kurra Pavan`}
      description={project.intro}
    >
      <article className={`${canvasClass} pt-32 pb-24 px-4 sm:px-8`}>
        <div className="mx-auto max-w-6xl space-y-16">
          {/* Top Breadcrumb + Back to Work */}
          <div className={`flex flex-wrap items-center justify-between gap-4 border-b ${borderClass} pb-5`}>
            <Link
              to="/work"
              className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider hover:text-[#FF4D29] transition-colors ${mutedText}`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Selected Work</span>
            </Link>
            <div className="flex items-center gap-2.5 font-mono text-xs">
              <span className="text-[#FF4D29]">{project.index}</span>
              <span className={mutedText}>/</span>
              <span
                className={`px-3 py-0.5 rounded-full border ${
                  project.isInProgress
                    ? 'bg-amber-500/15 text-amber-600 border-amber-500/40'
                    : isDarkCanvas
                      ? 'bg-white/8 text-[#F4F2ED] border-white/15'
                      : 'bg-[#0C0C0E] text-[#F4F2ED] border-[#0C0C0E]'
                }`}
              >
                {project.status}
              </span>
            </div>
          </div>

          {/* Hero Title & Actions */}
          <div className="space-y-8">
            <div className="max-w-4xl space-y-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                {project.category}
              </p>
              <TextReveal
                text={project.title}
                as="h1"
                className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.04]"
              />
              {slug === 'opd' && (
                <p className="font-serif-editorial italic text-2xl sm:text-3xl text-[#0F766E]">
                  &ldquo;Multiple hospital files. One unified application.&rdquo;
                </p>
              )}
              <p className={`text-base sm:text-xl leading-relaxed ${mutedText}`}>{project.intro}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FF4D29] hover:bg-[#e53e1c] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Open Live Application</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setShowLiveModal(true)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full border text-xs sm:text-sm font-semibold transition-colors ${
                  isDarkCanvas
                    ? 'border-white/20 hover:border-white text-white'
                    : 'border-[#0C0C0E]/20 hover:border-[#0C0C0E] text-[#0C0C0E]'
                }`}
              >
                <Eye className="w-4 h-4" />
                <span>Interactive Live Frame</span>
              </button>
            </div>
          </div>

          {/* Disclaimer Banner (SNHOP Simulation / Aura HR Prototype) */}
          {project.disclaimer && (
            <div
              className={`flex items-start gap-3 p-5 rounded-2xl border ${
                isDarkCanvas
                  ? 'bg-amber-500/10 border-amber-400/30 text-amber-200'
                  : 'bg-amber-500/12 border-amber-600/30 text-amber-950'
              }`}
            >
              <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm leading-relaxed">{project.disclaimer}</p>
            </div>
          )}

          {/* Hero Visual Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className={`rounded-3xl border ${borderClass} p-4 sm:p-8 ${cardBg}`}
          >
            <ProjectMockup project={project} />
          </motion.div>

          {/* Problem & Solution — Distinct Composition */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className={`p-7 rounded-2xl border ${borderClass} ${cardBg} space-y-3`}>
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                // 01. The Problem
              </span>
              <h2 className="font-display text-2xl font-bold">Challenge &amp; Context</h2>
              <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                {project.problem}
              </p>
            </div>

            <div className={`p-7 rounded-2xl border ${borderClass} ${cardBg} space-y-3`}>
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                // 02. The Solution
              </span>
              <h2 className="font-display text-2xl font-bold">Concept &amp; Approach</h2>
              <p className={`text-sm sm:text-base leading-relaxed ${mutedText}`}>
                {project.solution}
              </p>
            </div>
          </div>

          {/* Main Features */}
          <div className={`border-t ${borderClass} pt-12 space-y-8`}>
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                // 03. Capabilities
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold">
                {slug === 'ekadanta' ? 'Service & Brand Architecture' : 'Key Features'}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {project.features.map((feat) => (
                <div
                  key={feat.title}
                  className={`p-6 rounded-2xl border ${borderClass} ${cardBg} space-y-2.5`}
                >
                  <CheckCircle2 className="w-5 h-5 text-[#FF4D29]" />
                  <h3 className="font-display text-lg font-bold">{feat.title}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${mutedText}`}>{feat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Implementation & Stack */}
          <div className={`border-t ${borderClass} pt-12 grid lg:grid-cols-12 gap-8`}>
            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                // 04. Engineering
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Technical Implementation
              </h2>
              <ul className="space-y-3">
                {project.implementation.map((step) => (
                  <li key={step} className={`flex items-start gap-3 text-sm sm:text-base ${mutedText}`}>
                    <Layers className="w-4 h-4 text-[#FF4D29] shrink-0 mt-1" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`lg:col-span-5 p-6 rounded-2xl border ${borderClass} ${cardBg} space-y-4 h-fit`}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3.5 py-1.5 rounded-full border ${borderClass} text-xs font-mono`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Prev / Next Project Navigation */}
          <div className={`border-t ${borderClass} pt-10 grid sm:grid-cols-2 gap-4`}>
            <Link
              to={`/work/${prevProject.slug}`}
              className={`group p-6 rounded-2xl border ${borderClass} ${cardBg} hover:border-[#FF4D29] transition-colors flex items-center justify-between`}
            >
              <div>
                <p className={`font-mono text-[11px] uppercase ${mutedText}`}>Previous Project</p>
                <p className="font-display text-lg font-bold mt-1 group-hover:text-[#FF4D29] transition-colors">
                  {prevProject.shortTitle}
                </p>
              </div>
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </Link>

            <Link
              to={`/work/${nextProject.slug}`}
              className={`group p-6 rounded-2xl border ${borderClass} ${cardBg} hover:border-[#FF4D29] transition-colors flex items-center justify-between text-right`}
            >
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div>
                <p className={`font-mono text-[11px] uppercase ${mutedText}`}>Next Project</p>
                <p className="font-display text-lg font-bold mt-1 group-hover:text-[#FF4D29] transition-colors">
                  {nextProject.shortTitle}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </article>

      {showLiveModal && (
        <LivePreviewModal project={project} onClose={() => setShowLiveModal(false)} />
      )}
    </PageTransition>
  );
}
