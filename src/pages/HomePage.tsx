import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Copy, Check, Download, AlertTriangle } from 'lucide-react';
import {
  CLIENT_PROJECTS,
  PERSONAL_INFO,
  PERSONAL_PROJECTS,
} from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';
import { MagneticButton } from '@/components/MagneticButton';
import { TiltedPreviewCard } from '@/components/TiltedPreviewCard';
import { DrillCoreDiagram, SmartDustbinDiagram } from '@/components/ProjectDiagrams';
import { GithubIcon, LinkedinIcon } from '@/components/SocialIcons';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const prefersReduced = useReducedMotion();
  const clientStageRef = useRef<HTMLElement>(null);
  const [activeClientIdx, setActiveClientIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  // Pinned screenshot stage for the two client projects on desktop (no scroll hijacking on touch)
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        if (!clientStageRef.current) return;
        ScrollTrigger.create({
          trigger: clientStageRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            setActiveClientIdx(self.progress < 0.5 ? 0 : 1);
          },
        });
      });
    }, clientStageRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const headlineLines = [
    'Building digital',
    'experiences through',
    'code and creativity',
  ];

  const activeClient = CLIENT_PROJECTS[activeClientIdx] ?? CLIENT_PROJECTS[0];

  return (
    <StrataWipe
      title="Kurra Pavan — Software Developer & Frontend Engineer"
      description={PERSONAL_INFO.description}
    >
      {/* 1. HERO (12-column grid, left-aligned, orchestrated < 1.2s entrance) */}
      <section className="pt-16 md:pt-20 pb-20 md:pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl grid grid-cols-12 gap-y-8 lg:gap-x-8">
          <div className="col-span-12 lg:col-span-10 space-y-5 md:space-y-8">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-base font-medium text-[var(--ochre)]"
            >
              {PERSONAL_INFO.name}
            </motion.p>

            <h1 className="font-display font-semibold text-[clamp(2.75rem,6vw,6.25rem)] leading-[0.98] text-[var(--ink)]">
              {headlineLines.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={prefersReduced ? false : { y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + i * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.45 }}
              className="text-lg text-[var(--stone)] max-w-[62ch] leading-relaxed"
            >
              Computer Science student at Lovely Professional University building web apps, client
              storefronts, machine learning pipelines, and interactive simulations.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton>
                <Link
                  to="/work"
                  className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-sm font-semibold transition-colors"
                >
                  <span>See my work</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full border border-[var(--rule)] hover:border-[var(--ink)] text-sm font-medium text-[var(--ink)] transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download resume</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CLIENT WORK (Pinned Screenshot Stage on Desktop) */}
      <section
        ref={clientStageRef}
        id={`project-${activeClient.slug}`}
        className="border-t border-[var(--rule)] py-20 px-4 sm:px-8 bg-[var(--paper-alt)]"
      >
        <div className="mx-auto max-w-6xl grid grid-cols-12 gap-y-10 lg:gap-x-10 items-center">
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              {CLIENT_PROJECTS.map((proj, idx) => (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => setActiveClientIdx(idx)}
                  className={`min-h-[38px] px-4 rounded-full text-xs font-semibold transition-colors ${
                    activeClientIdx === idx
                      ? 'bg-[var(--ochre)] text-[var(--ochre-ink)]'
                      : 'border border-[var(--rule)] text-[var(--stone)] hover:text-[var(--ink)]'
                  }`}
                >
                  {proj.shortTitle}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[var(--ochre)]">
                Client work — {activeClient.status}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
                {activeClient.title}
              </h2>
              {activeClient.location && (
                <p className="text-sm text-[var(--stone)]">{activeClient.location}</p>
              )}
              <p className="text-base text-[var(--stone)] max-w-[55ch] leading-relaxed">
                {activeClient.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to={`/work/${activeClient.slug}`}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-xs font-semibold transition-colors"
              >
                <span>Read case study</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              {activeClient.liveUrl && (
                <a
                  href={activeClient.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <TiltedPreviewCard>
              <Link
                to={`/work/${activeClient.slug}`}
                className="block group overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--paper)] screenshot-shadow"
              >
                {activeClient.desktopImage && (
                  <img
                    src={activeClient.desktopImage}
                    alt={activeClient.title}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-top transition-all duration-[2200ms] ease-in-out group-hover:object-bottom"
                  />
                )}
              </Link>
            </TiltedPreviewCard>
          </div>
        </div>
      </section>

      {/* 3. PERSONAL PROJECTS (Thin Rules, Varied Asymmetric Compositions) */}
      <section className="border-t border-[var(--rule)] py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--ink)]">
              Personal projects
            </h2>
            <Link
              to="/work"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ochre)] hover:text-[var(--ink)] transition-colors"
            >
              <span>All projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
            {PERSONAL_PROJECTS.map((project, idx) => (
              <article
                key={project.slug}
                id={`project-${project.slug}`}
                className="py-12 grid grid-cols-12 gap-y-8 lg:gap-x-10 items-center"
              >
                <div
                  className={`col-span-12 lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  {project.desktopImage ? (
                    <TiltedPreviewCard>
                      <Link
                        to={`/work/${project.slug}`}
                        className="block group overflow-hidden rounded-xl border border-[var(--rule)] screenshot-shadow"
                      >
                        <img
                          src={project.desktopImage}
                          alt={project.title}
                          width={1440}
                          height={900}
                          loading="lazy"
                          className="w-full aspect-[16/10] object-cover object-top transition-all duration-[2000ms] ease-in-out group-hover:object-bottom"
                        />
                      </Link>
                    </TiltedPreviewCard>
                  ) : project.slug === 'drill-core-lithology' ? (
                    <DrillCoreDiagram />
                  ) : (
                    <SmartDustbinDiagram />
                  )}
                </div>

                <div
                  className={`col-span-12 lg:col-span-5 space-y-4 ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <p className="text-xs font-semibold text-[var(--ochre)]">
                    {project.category} — {project.status}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                    {project.title}
                  </h3>
                  <p className="text-base text-[var(--stone)] max-w-[50ch] leading-relaxed">
                    {project.intro}
                  </p>

                  {project.disclaimer && (
                    <div className="flex items-start gap-2 text-xs text-[var(--stone)]">
                      <AlertTriangle className="w-4 h-4 text-[var(--ochre)] shrink-0 mt-0.5" />
                      <p>{project.disclaimer}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-[var(--paper-alt)] text-xs text-[var(--ink)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      to={`/work/${project.slug}`}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
                    >
                      <span>Case study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] inline-flex items-center gap-1 text-sm text-[var(--stone)] hover:text-[var(--ink)] transition-colors"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SHORT ABOUT */}
      <section className="border-t border-[var(--rule)] py-20 px-4 sm:px-8 bg-[var(--paper-alt)]">
        <div className="mx-auto max-w-6xl grid grid-cols-12 gap-y-6 lg:gap-x-10 items-start">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">About</h2>
          </div>
          <div className="col-span-12 lg:col-span-8 space-y-5">
            <p className="text-lg text-[var(--stone)] max-w-[64ch] leading-relaxed">
              I am pursuing my B.Tech in Computer Science and Engineering at Lovely Professional
              University (2023–2027), alongside summer training at Lovely Infotech, a Business
              Development Executive internship at Learners Track, and NSS volunteering.
            </p>
            <div className="flex flex-wrap gap-6">
              <Link
                to="/about"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ochre)] hover:text-[var(--ink)] transition-colors"
              >
                <span>About &amp; skills</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/experience"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
              >
                <span>Experience &amp; certificates</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT */}
      <section className="border-t border-[var(--rule)] py-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl grid grid-cols-12 gap-y-8 lg:gap-x-10 items-end">
          <div className="col-span-12 lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--ink)]">
              Get in touch
            </h2>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="block font-display text-2xl sm:text-4xl font-semibold text-[var(--ochre)] hover:text-[var(--ink)] transition-colors break-words"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>

          <div className="col-span-12 lg:col-span-5 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full border border-[var(--rule)] hover:border-[var(--ink)] text-sm font-medium text-[var(--ink)] transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-[var(--ochre)]" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy email'}</span>
            </button>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </section>
    </StrataWipe>
  );
}
