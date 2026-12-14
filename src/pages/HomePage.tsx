import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ArrowDown } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { ProjectMockup } from '../components/ProjectMockup';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export function HomePage() {
  const flagship = PROJECTS[0]; // SNHOP
  const secondary = PROJECTS[1]; // AYUVA Health

  return (
    <PageTransition
      title="Kurra Pavan — Developer & Problem Solver"
      description={PERSONAL_INFO.description}
    >
      {/* Editorial Hero */}
      <section className="relative min-h-[92vh] bg-[#F4F2ED] bg-grid-paper bg-grain pt-32 pb-16 px-4 sm:px-8 flex flex-col justify-between overflow-hidden">
        <div className="mx-auto max-w-6xl w-full space-y-10">
          {/* Top Metadata Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0C0C0E]/10 pb-5"
          >
            <div className="flex items-center gap-3">
              {/* Custom KP Monogram Seal */}
              <div className="w-10 h-10 rounded-xl bg-[#0C0C0E] text-[#F4F2ED] flex items-center justify-center font-mono text-xs font-bold tracking-tighter">
                KP<span className="text-[#FF4D29]">.</span>
              </div>
              <div>
                <p className="font-mono text-xs font-semibold tracking-widest text-[#0C0C0E]">
                  {PERSONAL_INFO.name}
                </p>
                <p className="font-mono text-[11px] text-[#5A5852]">
                  B.Tech CSE • Lovely Professional University
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-full border border-[#0C0C0E]/15 text-[#0C0C0E] hover:border-[#FF4D29] hover:text-[#FF4D29] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-full border border-[#0C0C0E]/15 text-[#0C0C0E] hover:border-[#FF4D29] hover:text-[#FF4D29] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Art-Directed Asymmetric Hero Composition */}
          <div className="grid lg:grid-cols-12 gap-10 items-end pt-2">
            <div className="lg:col-span-8 space-y-6">
              <TextReveal
                text={PERSONAL_INFO.headline}
                as="h1"
                className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight text-[#0C0C0E] leading-[1.03]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="lg:col-span-4 space-y-6"
            >
              <p className="text-base text-[#5A5852] leading-relaxed">
                {PERSONAL_INFO.description}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/work"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0C0C0E] hover:bg-[#FF4D29] text-[#F4F2ED] text-sm font-semibold transition-colors"
                >
                  <span>Selected Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#0C0C0E]/20 hover:border-[#0C0C0E] text-[#0C0C0E] text-sm font-medium transition-colors"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll / Exploration Strip */}
        <div className="mx-auto max-w-6xl w-full pt-12 flex items-center justify-between border-t border-[#0C0C0E]/10 mt-12">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#5A5852]">
            // Curated Showcase
          </span>
          <a
            href="#featured-work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#0C0C0E] hover:text-[#FF4D29] transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </section>

      {/* Curated Featured Work Section (Obsidian Contrast Canvas) */}
      <section
        id="featured-work"
        className="bg-[#0C0C0E] text-[#F4F2ED] bg-grid-obsidian py-24 px-4 sm:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                // Selected Projects
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
                Featured Work<span className="text-[#FF4D29]">.</span>
              </h2>
            </div>
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] hover:text-[#FF4D29] transition-colors"
            >
              <span>View All 4 Case Studies</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Flagship Asymmetric Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl bg-[#151519] border border-white/10 p-6 sm:p-10"
          >
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#FF4D29]">01 / FLAGSHIP</span>
                <span className="px-3 py-0.5 rounded-full bg-white/8 text-[11px] font-mono text-[#A19E96]">
                  {flagship.status}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
                {flagship.title}
              </h3>
              <p className="text-sm sm:text-base text-[#A19E96] leading-relaxed">
                {flagship.tagline}
              </p>
              <div className="flex flex-wrap gap-2">
                {flagship.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-[#F4F2ED]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  to={`/work/${flagship.slug}`}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF4D29] hover:bg-[#e53e1c] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </div>
            </div>

            <Link
              to={`/work/${flagship.slug}`}
              data-cursor="VIEW"
              className="lg:col-span-6 block group overflow-hidden rounded-2xl transition-transform duration-500 hover:scale-[1.015]"
            >
              <ProjectMockup project={flagship} />
            </Link>
          </motion.div>

          {/* Secondary Curated Row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl bg-[#151519] border border-white/10 p-6 sm:p-10"
          >
            <Link
              to={`/work/${secondary.slug}`}
              data-cursor="VIEW"
              className="lg:col-span-6 order-2 lg:order-1 block group overflow-hidden rounded-2xl transition-transform duration-500 hover:scale-[1.015]"
            >
              <ProjectMockup project={secondary} />
            </Link>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#FF4D29]">02 / HEALTHCARE</span>
                <span className="px-3 py-0.5 rounded-full bg-white/8 text-[11px] font-mono text-[#A19E96]">
                  {secondary.status}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
                {secondary.title}
              </h3>
              <p className="text-sm sm:text-base text-[#A19E96] leading-relaxed">
                {secondary.tagline}
              </p>
              <div className="pt-2">
                <Link
                  to={`/work/${secondary.slug}`}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:border-[#FF4D29] text-white hover:text-[#FF4D29] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brief About Introduction Band */}
      <section className="bg-[#F4F2ED] text-[#0C0C0E] py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
              // Behind the Code
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3 leading-tight">
              Curiosity paired with practical execution.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="text-base sm:text-xl text-[#5A5852] leading-relaxed">
              I&apos;m a Computer Science graduate from{' '}
              <span className="text-[#0C0C0E] font-medium">Lovely Professional University</span>{' '}
              who learns best by building—transforming everyday operational problems into clean,
              accessible web applications.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#0C0C0E] hover:text-[#FF4D29] transition-colors"
              >
                <span className="link-underline">More About Me</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/experience"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#5A5852] hover:text-[#0C0C0E] transition-colors"
              >
                <span className="link-underline">Experience &amp; Education</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
