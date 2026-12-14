import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { ProjectMockup } from '../components/ProjectMockup';

export function WorkPage() {
  const [snhop, opd, ekadanta, auraHr] = PROJECTS;

  return (
    <PageTransition
      title="Selected Work — Kurra Pavan"
      description="Explore case studies by Kurra Pavan: Smart National Highway Operations Platform (SNHOP), AYUVA Health OPD Portal, Ekadanta Digital Solutions, and Aura HR."
    >
      <div className="bg-[#F4F2ED] bg-grid-paper bg-grain pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
              // Selected Work (04)
            </span>
            <TextReveal
              text="Projects built to solve real operational & digital challenges."
              as="h1"
              className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-[#0C0C0E] leading-[1.05]"
            />
          </div>

          {/* 01 — SNHOP: Full-Width Dark Flagship Composition */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl bg-[#0C0C0E] text-[#F4F2ED] p-6 sm:p-10 lg:p-12 overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-8 right-6 font-display font-extrabold text-[8rem] sm:text-[11rem] text-white/[0.04]"
            >
              01
            </span>
            <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#FF4D29] text-white font-mono text-[11px] font-semibold">
                    FLAGSHIP PROJECT
                  </span>
                  <span className="font-mono text-xs text-[#A19E96]">{snhop.status}</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                  {snhop.title}
                </h2>
                <p className="text-sm sm:text-base text-[#A19E96] leading-relaxed">
                  {snhop.intro}
                </p>
                <div className="flex flex-wrap gap-2">
                  {snhop.techStack.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-white/8 text-xs font-mono text-[#F4F2ED]/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    to={`/work/${snhop.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F4F2ED] hover:bg-[#FF4D29] text-[#0C0C0E] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Open SNHOP Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
              <Link
                to={`/work/${snhop.slug}`}
                data-cursor="VIEW"
                className="lg:col-span-7 block transition-transform duration-500 hover:scale-[1.015]"
              >
                <ProjectMockup project={snhop} />
              </Link>
            </div>
          </motion.article>

          {/* 02 & 03 — Asymmetric Two-Column Editorial Compositions */}
          <div className="grid lg:grid-cols-12 gap-8">
            {/* 02 — Hospital OPD (7 cols, stone surface) */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 rounded-3xl bg-[#EAE6DE] border border-[#0C0C0E]/12 p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <Link
                to={`/work/${opd.slug}`}
                data-cursor="VIEW"
                className="block transition-transform duration-500 hover:scale-[1.015]"
              >
                <ProjectMockup project={opd} />
              </Link>
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs text-[#5A5852]">
                  <span>02 / {opd.category}</span>
                  <span>{opd.status}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C0C0E]">
                  {opd.title}
                </h2>
                <p className="text-sm text-[#5A5852] leading-relaxed">{opd.intro}</p>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {opd.techStack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full bg-[#F4F2ED] border border-[#0C0C0E]/10 text-[11px] font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/work/${opd.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#0C0C0E] hover:text-[#FF4D29]"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.article>

            {/* 03 — Ekadanta (5 cols, dark warm obsidian) */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5 rounded-3xl bg-[#1A1610] text-[#F4F2ED] p-6 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-mono text-xs text-amber-300/80">
                  <span>03 / BRAND &amp; WEB</span>
                  <span>{ekadanta.status}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">{ekadanta.title}</h2>
                <p className="text-sm text-[#D1C9BA] leading-relaxed">{ekadanta.intro}</p>
              </div>
              <Link
                to={`/work/${ekadanta.slug}`}
                data-cursor="VIEW"
                className="block transition-transform duration-500 hover:scale-[1.015]"
              >
                <ProjectMockup project={ekadanta} />
              </Link>
              <Link
                to={`/work/${ekadanta.slug}`}
                className="inline-flex items-center justify-between pt-2 border-t border-white/10 font-mono text-xs uppercase tracking-wider text-amber-300 hover:text-white transition-colors"
              >
                <span>View Case Study</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.article>
          </div>

          {/* 04 — Aura HR: Minimal Prototype Banner Composition */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[#0C0C0E]/15 bg-[#F4F2ED] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center"
          >
            <Link
              to={`/work/${auraHr.slug}`}
              data-cursor="VIEW"
              className="lg:col-span-5 block transition-transform duration-500 hover:scale-[1.015]"
            >
              <ProjectMockup project={auraHr} />
            </Link>
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-[#5A5852]">04 / PROTOTYPE</span>
                <span className="px-3 py-0.5 rounded-full bg-amber-500/15 text-amber-900 border border-amber-600/30 font-mono text-[11px] font-semibold">
                  {auraHr.status}
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C0C0E]">
                {auraHr.title}
              </h2>
              <p className="text-sm sm:text-base text-[#5A5852] leading-relaxed">{auraHr.intro}</p>
              <div className="pt-2">
                <Link
                  to={`/work/${auraHr.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0C0C0E] hover:bg-[#0C0C0E] hover:text-[#F4F2ED] text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  <span>Inspect Prototype</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </PageTransition>
  );
}
