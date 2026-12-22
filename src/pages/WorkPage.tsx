import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CLIENT_PROJECTS, PERSONAL_PROJECTS } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { ProjectScreenshot } from '../components/ProjectScreenshot';

export function WorkPage() {
  const mahi = CLIENT_PROJECTS[0];
  const [snhop, opd, ekadanta, auraHr] = PERSONAL_PROJECTS;

  return (
    <PageTransition
      title="Selected Work — Kurra Pavan"
      description="Client work and personal engineering projects by Kurra Pavan."
    >
      <div className="bg-[#F5F3EE] pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="max-w-3xl space-y-4">
            <TextReveal
              text="Selected Work"
              as="h1"
              className="font-display text-4xl sm:text-6xl font-extrabold text-[#0B0D17] leading-[1.06]"
            />
            <p className="text-base sm:text-lg text-[#0B0D17]/75">
              Client work and personal projects built with real deployments.
            </p>
          </div>

          {/* Client Work Section */}
          <section className="space-y-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B0D17]">
              Client work
            </h2>

            <motion.article
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="rounded-3xl bg-[#3E0A16] text-[#F5F3EE] p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#D4AF37] text-[#2A0913] text-xs font-semibold">
                    {mahi.status}
                  </span>
                  <span className="text-xs text-[#F3E5AB]/80">{mahi.location}</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {mahi.title}
                </h3>
                <p className="text-sm sm:text-base text-[#F3E5AB]/90 leading-relaxed">
                  {mahi.intro}
                </p>
                <p className="text-xs text-[#D4AF37]">Role: {mahi.role}</p>
                <div className="pt-2">
                  <Link
                    to={`/work/${mahi.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4AF37] hover:bg-white text-[#2A0913] text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Open MAHI Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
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

          {/* Personal Projects Section */}
          <section className="space-y-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
              Personal projects
            </h2>

            {/* SNHOP Flagship */}
            <article className="rounded-3xl bg-[#111113] text-[#F4F2ED] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-5">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FF4D29] text-white text-xs font-semibold">
                  {snhop.status}
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
                  {snhop.title}
                </h3>
                <p className="text-sm text-[#A19E96] leading-relaxed">{snhop.intro}</p>
                <div className="flex flex-wrap gap-2">
                  {snhop.techStack.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-full bg-white/8 text-xs">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/work/${snhop.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4F2ED] hover:bg-[#FF4D29] text-[#111113] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Open SNHOP Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <Link
                to={`/work/${snhop.slug}`}
                data-cursor="view"
                className="lg:col-span-7 block group"
              >
                <ProjectScreenshot
                  src={snhop.desktopImage}
                  alt={snhop.title}
                  layoutId={`project-hero-${snhop.slug}`}
                  className="aspect-[16/10]"
                />
              </Link>
            </article>

            {/* OPD & Ekadanta Asymmetric Row */}
            <div className="grid lg:grid-cols-12 gap-8">
              <article className="lg:col-span-7 rounded-3xl bg-[#EAE6DE] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <Link to={`/work/${opd.slug}`} data-cursor="view" className="block group">
                  <ProjectScreenshot
                    src={opd.desktopImage}
                    alt={opd.title}
                    layoutId={`project-hero-${opd.slug}`}
                    className="aspect-[16/10]"
                  />
                </Link>
                <div className="space-y-3">
                  <span className="text-xs font-medium text-[#585650]">{opd.status}</span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                    {opd.title}
                  </h3>
                  <p className="text-sm text-[#585650] leading-relaxed">{opd.intro}</p>
                  <Link
                    to={`/work/${opd.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111113] hover:text-[#FF4D29]"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>

              <article className="lg:col-span-5 rounded-3xl bg-[#3D5AFE] text-[#F5F3EE] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-[#F5F3EE]/85">{ekadanta.status}</span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold">{ekadanta.title}</h3>
                  <p className="text-sm text-[#F5F3EE]/85 leading-relaxed">{ekadanta.intro}</p>
                </div>
                <Link to={`/work/${ekadanta.slug}`} data-cursor="view" className="block group">
                  <ProjectScreenshot
                    src={ekadanta.desktopImage}
                    alt={ekadanta.title}
                    layoutId={`project-hero-${ekadanta.slug}`}
                    className="aspect-[16/10]"
                  />
                </Link>
                <Link
                  to={`/work/${ekadanta.slug}`}
                  className="inline-flex items-center justify-between text-xs font-bold text-[#F5F3EE] hover:text-[#0B0D17] transition-colors"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </article>
            </div>

            {/* Aura HR */}
            <article className="rounded-3xl bg-[#EAE6DE] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
              <Link
                to={`/work/${auraHr.slug}`}
                data-cursor="view"
                className="lg:col-span-5 block group"
              >
                <ProjectScreenshot
                  src={auraHr.desktopImage}
                  alt={auraHr.title}
                  layoutId={`project-hero-${auraHr.slug}`}
                  className="aspect-[16/10]"
                />
              </Link>
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 text-amber-950 text-xs font-semibold">
                  {auraHr.status}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                  {auraHr.title}
                </h3>
                <p className="text-sm sm:text-base text-[#585650] leading-relaxed">{auraHr.intro}</p>
                <Link
                  to={`/work/${auraHr.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111113] hover:bg-[#FF4D29] text-white text-xs font-semibold transition-colors"
                >
                  <span>Inspect Prototype</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
