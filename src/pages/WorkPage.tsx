import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CLIENT_PROJECTS, PERSONAL_PROJECTS } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { ProjectScreenshot } from '../components/ProjectScreenshot';

export function WorkPage() {
  const mahi = CLIENT_PROJECTS[0];

  return (
    <PageTransition
      title="Projects — Kurra Pavan"
      description="Client work and personal engineering projects by Kurra Pavan."
    >
      <div className="bg-[#07080A] text-[#F4F5F7] pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="max-w-3xl space-y-4">
            <TextReveal
              text="Selected Work"
              as="h1"
              className="font-display text-4xl sm:text-6xl font-bold leading-[1.08]"
            />
            <p className="text-base sm:text-lg text-[#9CA3AF]">
              Client storefronts and personal web applications built with real deployments.
            </p>
          </div>

          {/* Client Work */}
          <section className="space-y-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7]">
              Client Work
            </h2>

            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-[#161922] border border-white/10 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3.5 py-1 rounded-full bg-[#D4AF37] text-[#07080A] text-xs font-semibold">
                    {mahi.status}
                  </span>
                  <span className="text-xs text-[#9CA3AF]">{mahi.location}</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {mahi.title}
                </h3>
                <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">{mahi.intro}</p>
                <p className="text-xs text-[#D4AF37] font-medium">Role: {mahi.role}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to={`/work/${mahi.slug}`}
                    className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full bg-[#F2643D] hover:bg-white text-[#07080A] text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={mahi.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full border border-white/15 hover:border-white text-xs sm:text-sm text-white transition-colors"
                  >
                    <span>Live Site</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <Link
                to={`/work/${mahi.slug}`}
                data-cursor="view"
                className="lg:col-span-7 block group"
              >
                <ProjectScreenshot
                  src={mahi.desktopImage}
                  alt={mahi.title}
                  layoutId={`project-hero-${mahi.slug}`}
                  className="aspect-[16/10]"
                  priority
                />
              </Link>
            </motion.article>
          </section>

          {/* Personal Projects */}
          <section className="space-y-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7]">
              Personal Projects
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {PERSONAL_PROJECTS.map((project) => (
                <article
                  key={project.slug}
                  className="rounded-3xl bg-[#0F1116] border border-white/8 hover:border-white/20 transition-colors p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-5">
                    <Link to={`/work/${project.slug}`} data-cursor="view" className="block group">
                      <ProjectScreenshot
                        src={project.desktopImage}
                        alt={project.title}
                        layoutId={`project-hero-${project.slug}`}
                        className="aspect-[16/10]"
                      />
                    </Link>

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-white/8 text-xs font-medium text-[#F4F5F7]">
                          {project.status}
                        </span>
                        <span className="text-xs text-[#9CA3AF]">{project.category}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
                      <p className="text-sm text-[#9CA3AF] leading-relaxed">{project.intro}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-[#161922] border border-white/6 text-xs text-[#9CA3AF]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/8">
                    <Link
                      to={`/work/${project.slug}`}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full bg-[#F2643D] hover:bg-white text-[#07080A] text-xs font-semibold transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-white/12 hover:border-white text-xs text-[#F4F5F7] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
