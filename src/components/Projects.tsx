import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, FolderGit2, CheckCircle2, Info } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockup';
import { LivePreviewModal } from './LivePreviewModal';

export function Projects() {
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/8">
      <div className="mx-auto max-w-6xl space-y-16">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>// 02. Featured Projects</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Selected Work &amp; Live Deployments
          </h2>
          <p className="text-[#9499A8] text-sm sm:text-base leading-relaxed">
            Practical applications built to explore real-world workflows—from highway operations
            simulations and hospital record portals to business web experiences and HR interfaces.
          </p>
        </div>

        {/* Project Cards */}
        <div className="space-y-12">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="relative rounded-3xl bg-[#0D0F17] border border-white/10 hover:border-blue-500/35 transition-all duration-300 p-6 sm:p-8 lg:p-10 overflow-hidden"
            >
              {/* Oversized editorial index watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-6 right-6 font-display font-bold text-[7rem] sm:text-[9rem] leading-none text-white/[0.03]"
              >
                {project.index}
              </span>

              <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Preview Column (alternates on large screens for visual rhythm) */}
                <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <ProjectMockup project={project} />
                </div>

                {/* Details Column */}
                <div className={`lg:col-span-7 space-y-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-blue-400">{project.index} /</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono border ${
                        project.isInProgress
                          ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                          : 'bg-blue-500/10 text-blue-300 border-blue-500/25'
                      }`}
                    >
                      {project.status}
                    </span>
                    <span className="text-xs font-mono text-[#9499A8]">{project.subtitle}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#9499A8] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Important disclaimer / status note if applicable */}
                  {project.note && (
                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/[0.03] border border-white/8 text-xs text-[#9499A8] leading-relaxed">
                      <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{project.note}</span>
                    </div>
                  )}

                  {/* Key Features */}
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-white/70 mb-2.5">
                      Key Highlights
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#D1D5DB]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-1" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#131622] border border-white/8 text-xs font-mono text-[#9499A8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-500 hover:bg-blue-400 text-white text-xs sm:text-sm font-semibold transition-colors shadow-[0_0_20px_rgba(59,130,246,0.25)]"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setPreviewProject(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#131622] hover:bg-[#1B2032] border border-white/12 text-white text-xs sm:text-sm font-medium transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-blue-400" />
                      <span>Live Preview</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Embedded Preview Modal */}
      <LivePreviewModal project={previewProject} onClose={() => setPreviewProject(null)} />
    </section>
  );
}
