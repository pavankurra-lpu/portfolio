import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Copy, Check, FileText } from 'lucide-react';
import {
  CERTIFICATIONS,
  CLIENT_PROJECTS,
  EDUCATION_TIMELINE,
  EXPERIENCE_ITEM,
  PERSONAL_INFO,
  PERSONAL_PROJECTS,
  ProjectCaseStudy,
  SKILLS_GROUPED,
} from '../data/portfolioData';
import { PerspectiveCard } from '../components/PerspectiveCard';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { useSupports3D } from '../utils/deviceCapability';

const CinematicHero3D = lazy(() =>
  import('../components/CinematicHero3D').then((m) => ({ default: m.CinematicHero3D }))
);
const CaseStudyModal = lazy(() =>
  import('../components/CaseStudyModal').then((m) => ({ default: m.CaseStudyModal }))
);
const LivePreviewModal = lazy(() =>
  import('../components/LivePreviewModal').then((m) => ({ default: m.LivePreviewModal }))
);

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const supports3D = useSupports3D();
  const [mount3D, setMount3D] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectCaseStudy | null>(null);
  const [livePreviewProject, setLivePreviewProject] = useState<ProjectCaseStudy | null>(null);
  const [copied, setCopied] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const mahiMaskRef = useRef<HTMLDivElement>(null);
  const expLineRef = useRef<HTMLDivElement>(null);

  const mahi = CLIENT_PROJECTS[0];

  useEffect(() => {
    const id = requestAnimationFrame(() => setMount3D(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!pageRef.current) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (mahiMaskRef.current) {
          gsap.fromTo(
            mahiMaskRef.current,
            { clipPath: 'inset(8% 6% 8% 6% round 24px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: mahiMaskRef.current,
                start: 'top 85%',
                end: 'top 35%',
                scrub: 0.5,
              },
            }
          );
        }

        if (expLineRef.current) {
          gsap.fromTo(
            expLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: expLineRef.current,
                start: 'top 80%',
                end: 'bottom 55%',
                scrub: 0.5,
              },
            }
          );
        }
      });
    }, pageRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <div ref={pageRef}>
      {/* 1. CINEMATIC HERO WITH INTEGRATED 3D LIQUID CHROME & GLASS */}
      <section
        id="top"
        className="relative min-h-screen bg-[#06070B] text-[#F4F3EF] pt-28 pb-16 px-4 sm:px-8 flex flex-col justify-between overflow-hidden"
      >
        {/* Integrated 3D Centerpiece on capable desktop / subtle studio glow fallback */}
        {supports3D && mount3D ? (
          <Suspense fallback={<HeroFallbackGlow />}>
            <CinematicHero3D />
          </Suspense>
        ) : (
          <HeroFallbackGlow />
        )}

        <div className="relative z-10 mx-auto max-w-6xl w-full my-auto py-12">
          <motion.div
            initial={{ opacity: 0.99, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#131620]/80 backdrop-blur-md border border-white/10 text-xs text-[#989AA6]">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Available for Software Development Roles</span>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#F2643D]">{PERSONAL_INFO.name}</p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold leading-[1.06] text-[#F4F3EF]">
                Crafting Digital Experiences That Merge Code &amp; Motion
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#989AA6] max-w-xl leading-relaxed">
              Computer Science student at Lovely Professional University (2023–2027), building
              client storefronts, interactive 3D web applications, and practical software.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#work"
                className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#F2643D] hover:bg-white text-[#06070B] text-sm font-semibold transition-colors"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#131620]/80 backdrop-blur-md hover:bg-white/10 border border-white/12 text-[#F4F3EF] text-sm font-medium transition-colors"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl w-full pt-8 flex items-center justify-between text-xs text-[#989AA6]">
          <span>Interactive 3D Studio</span>
          <a href="#work" className="hover:text-white transition-colors">
            Scroll to explore
          </a>
        </div>
      </section>

      {/* 2. SELECTED WORK (Interactive Product Showcases) */}
      <section id="work" className="bg-[#0C0E14] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-5xl font-bold">Selected Work</h2>
              <p className="text-sm sm:text-base text-[#989AA6] max-w-xl">
                Client storefronts and personal engineering projects with live deployments.
              </p>
            </div>
          </div>

          {/* Client Work: MAHI Sarees and Dresses */}
          <PerspectiveCard>
            <article className="rounded-3xl bg-[#131620] border border-white/10 p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-2xl">
              <div ref={mahiMaskRef} className="lg:col-span-7 overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(mahi)}
                  className="w-full text-left group block relative bg-[#06070B]"
                >
                  <img
                    src={mahi.desktopImage}
                    alt={mahi.title}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="px-3 py-1 rounded-full bg-[#F2643D] text-[#06070B] font-semibold">
                    Client Work
                  </span>
                  <span className="text-[#989AA6]">{mahi.status}</span>
                  <span className="text-[#989AA6]">• {mahi.location}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
                  {mahi.title}
                </h3>

                <p className="text-sm sm:text-base text-[#989AA6] leading-relaxed">
                  {mahi.intro}
                </p>

                <p className="text-xs text-[#F4F3EF]/85">
                  <span className="text-[#F2643D] font-medium">Contribution:</span> {mahi.role}
                </p>

                <div className="flex flex-wrap gap-2">
                  {mahi.techStack.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-[#0C0E14] border border-white/6 text-xs text-[#D1D5DB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseStudy(mahi)}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full bg-[#F4F3EF] hover:bg-[#F2643D] text-[#06070B] text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={mahi.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-white/15 hover:border-white text-xs sm:text-sm text-[#F4F3EF] transition-colors"
                  >
                    <span>Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </PerspectiveCard>

          {/* Personal Projects with 3D Perspective Hover */}
          <div className="grid md:grid-cols-2 gap-8">
            {PERSONAL_PROJECTS.map((project) => (
              <PerspectiveCard key={project.slug}>
                <article className="h-full rounded-3xl bg-[#131620] border border-white/8 hover:border-white/20 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <button
                      type="button"
                      onClick={() => setSelectedCaseStudy(project)}
                      className="w-full text-left group block overflow-hidden rounded-2xl bg-[#06070B] aspect-[16/10]"
                    >
                      <img
                        src={project.desktopImage}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#989AA6]">
                      <span>{project.category}</span>
                      <span>{project.status}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#F4F3EF]">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#989AA6] leading-relaxed">{project.intro}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#0C0E14] border border-white/6 text-xs text-[#D1D5DB]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/8">
                    <button
                      type="button"
                      onClick={() => setSelectedCaseStudy(project)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#F2643D] hover:bg-white text-[#06070B] text-xs font-semibold transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-4 rounded-full border border-white/15 hover:border-white text-xs text-[#F4F3EF] transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-white/15 hover:border-white text-[#989AA6] hover:text-white transition-colors ml-auto"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              </PerspectiveCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT ME */}
      <section id="about" className="bg-[#06070B] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">About Me</h2>
            <p className="text-base text-[#989AA6] leading-relaxed">
              Practical engineering grounded in Computer Science fundamentals.
            </p>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full border border-white/15 hover:border-white text-sm font-medium transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#989AA6] leading-relaxed">
            <p>
              I&apos;m <strong className="text-white font-medium">Kurra Pavan</strong>, pursuing a
              B.Tech in Computer Science and Engineering at{' '}
              <strong className="text-white font-medium">
                Lovely Professional University (2023–2027)
              </strong>
              . I enjoy turning operational and business requirements into clean, interactive web
              applications.
            </p>
            <p>
              My project work spans a live boutique e-commerce platform for{' '}
              <strong className="text-white font-medium">MAHI Sarees and Dresses</strong>, a unified
              national highway operations simulation (SNHOP), a centralized hospital outpatient
              records portal (AYUVA Health), and business web experiences.
            </p>
            <p>
              My goal is to join a product-focused software engineering team where strong frontend
              craft, interactive motion, and clean architecture drive meaningful user experiences.
            </p>
          </div>
        </div>
      </section>

      {/* 4. SKILLS & EXPERTISE */}
      <section id="skills" className="bg-[#0C0E14] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Skills &amp; Technologies
            </h2>
            <p className="text-sm sm:text-base text-[#989AA6]">
              Technologies and tools used across my coursework, client builds, and personal
              projects.
            </p>
          </div>

          <div className="divide-y divide-white/8 border-t border-b border-white/8">
            {SKILLS_GROUPED.map((group) => (
              <div
                key={group.category}
                className="py-5 grid md:grid-cols-12 gap-4 items-baseline"
              >
                <h3 className="md:col-span-4 font-display text-base sm:text-lg font-semibold text-white">
                  {group.category}
                </h3>
                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-full bg-[#131620] border border-white/8 text-xs sm:text-sm font-medium text-[#D1D5DB]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXPERIENCE / JOURNEY */}
      <section id="experience" className="bg-[#06070B] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8">
        <div className="mx-auto max-w-6xl space-y-14">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Experience &amp; Education
          </h2>

          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xs font-semibold text-[#F2643D]">Work Experience</h3>
              <div className="relative pl-6 space-y-4">
                <div
                  ref={expLineRef}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute left-0 top-1 bottom-1 w-0.5 bg-[#F2643D]"
                />
                <p className="text-xs text-[#989AA6]">{EXPERIENCE_ITEM.period}</p>
                <h4 className="font-display text-xl font-bold text-white">
                  {EXPERIENCE_ITEM.role}
                </h4>
                <p className="text-sm font-medium text-[#D1D5DB]">{EXPERIENCE_ITEM.company}</p>
                <p className="text-sm text-[#989AA6] leading-relaxed">{EXPERIENCE_ITEM.summary}</p>
                <ul className="space-y-1.5 pt-2 text-sm text-[#989AA6]">
                  {EXPERIENCE_ITEM.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 space-y-4">
                <h3 className="text-xs font-semibold text-[#F2643D]">Certifications</h3>
                <ul className="space-y-2.5 text-sm text-[#989AA6]">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title} className="flex items-baseline justify-between gap-4">
                      <span className="text-[#F4F3EF] font-medium">{c.title}</span>
                      <span className="text-xs shrink-0">{c.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xs font-semibold text-[#F2643D]">Education</h3>
              <div className="space-y-8 border-l border-white/12 pl-6">
                {EDUCATION_TIMELINE.map((edu) => (
                  <div key={edu.degree} className="space-y-1">
                    <p className="text-xs text-[#989AA6]">{edu.period}</p>
                    <h4 className="font-display text-lg font-bold text-white">{edu.degree}</h4>
                    <p className="text-sm font-medium text-[#D1D5DB]">{edu.institution}</p>
                    <p className="text-sm text-[#989AA6] leading-relaxed">{edu.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT */}
      <section id="contact" className="bg-[#0C0E14] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8">
        <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Have an idea? Let&apos;s build something great
            </h2>
            <p className="text-base text-[#989AA6] max-w-lg leading-relaxed">
              Open to software development roles, internships, and client web projects. Feel free to
              reach out directly.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#F2643D] hover:bg-white text-[#06070B] text-sm font-semibold transition-colors"
              >
                <span>Email Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#131620] hover:bg-white/10 border border-white/12 text-[#F4F3EF] text-sm font-medium transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#F2643D]" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-[#D1D5DB] hover:text-[#F2643D] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-[#D1D5DB] hover:text-[#F2643D] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {selectedCaseStudy && (
        <Suspense fallback={null}>
          <CaseStudyModal
            project={selectedCaseStudy}
            onClose={() => setSelectedCaseStudy(null)}
            onOpenLive={(p) => {
              setSelectedCaseStudy(null);
              setLivePreviewProject(p);
            }}
          />
        </Suspense>
      )}

      {livePreviewProject && (
        <Suspense fallback={null}>
          <LivePreviewModal
            project={livePreviewProject}
            onClose={() => setLivePreviewProject(null)}
          />
        </Suspense>
      )}
    </div>
  );
}

function HeroFallbackGlow() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-24 right-[-10%] w-[420px] h-[420px] rounded-full bg-[#F2643D]/14 blur-[120px]" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[380px] h-[380px] rounded-full bg-[#6E8BFF]/12 blur-[120px]" />
    </div>
  );
}
