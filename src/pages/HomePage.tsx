import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
  Code2,
  Server,
  Terminal,
  Sparkles,
  BrainCircuit,
  Wrench,
  FileText,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CLIENT_PROJECTS,
  EDUCATION_TIMELINE,
  EXPERIENCE_ITEM,
  PERSONAL_INFO,
  PERSONAL_PROJECTS,
  SKILLS_GROUPED,
} from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { MagneticButton } from '../components/MagneticButton';
import { ProjectScreenshot } from '../components/ProjectScreenshot';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { useSupports3D } from '../utils/deviceCapability';

const Hero3DRing = lazy(() =>
  import('../components/Hero3DRing').then((m) => ({ default: m.Hero3DRing }))
);
const ClientWork3DMahi = lazy(() =>
  import('../components/ClientWork3DMahi').then((m) => ({ default: m.ClientWork3DMahi }))
);
const Contact3DObject = lazy(() =>
  import('../components/Contact3DObject').then((m) => ({ default: m.Contact3DObject }))
);

gsap.registerPlugin(ScrollTrigger);

const SKILL_ICONS = [Code2, Server, Terminal, Sparkles, BrainCircuit, Wrench];

export function HomePage() {
  const navigate = useNavigate();
  const supports3D = useSupports3D();
  const [mount3D, setMount3D] = useState(false);
  const [mahiProgress, setMahiProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const clientSectionRef = useRef<HTMLElement>(null);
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

      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        if (supports3D && clientSectionRef.current) {
          ScrollTrigger.create({
            trigger: clientSectionRef.current,
            start: 'top top',
            end: '+=135%',
            pin: true,
            scrub: true,
            onUpdate: (self) => setMahiProgress(self.progress),
          });
        }
      });
    }, pageRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [supports3D]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const activeScreenLabel =
    mahiProgress < 0.34 ? 'Home' : mahiProgress < 0.68 ? 'Collection' : 'Product page';

  return (
    <PageTransition
      title="Kurra Pavan — Creative Developer Portfolio"
      description={PERSONAL_INFO.description}
    >
      <div ref={pageRef}>
        {/* 1. HERO */}
        <section className="relative min-h-screen bg-[#07080A] text-[#F4F5F7] pt-28 pb-14 px-4 sm:px-8 flex flex-col justify-between overflow-hidden">
          <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-10 items-center my-auto">
            <div className="lg:col-span-6 space-y-7 relative z-10">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#161922] border border-white/10 text-xs text-[#9CA3AF]">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>Available for Software Development Roles</span>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-[#F2643D]">{PERSONAL_INFO.name}</p>
                <TextReveal
                  text="Building Digital Products With Precision & Purpose"
                  as="h1"
                  className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F5F7] leading-[1.08]"
                />
              </div>

              <p className="text-base sm:text-lg text-[#9CA3AF] max-w-lg leading-relaxed">
                Computer Science student at Lovely Professional University crafting client
                storefronts, interactive 3D interfaces, and practical web applications.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/work"
                  className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#F2643D] hover:bg-white text-[#07080A] text-sm font-semibold transition-colors"
                >
                  <span>View My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact"
                  className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#161922] hover:bg-white/10 border border-white/12 text-[#F4F5F7] text-sm font-medium transition-colors"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 h-[340px] sm:h-[440px] lg:h-[520px] relative">
              {supports3D && mount3D ? (
                <Suspense fallback={<Hero2DStack />}>
                  <Hero3DRing onSelectProject={(slug) => navigate(`/work/${slug}`)} />
                </Suspense>
              ) : (
                <Hero2DStack />
              )}
            </div>
          </div>

          <div className="mx-auto max-w-6xl w-full pt-8 flex items-center justify-between text-xs text-[#9CA3AF]">
            <span>{supports3D ? 'Drag or scroll to explore 3D screens' : 'Scroll to explore'}</span>
            <a href="#about" className="hover:text-white transition-colors">
              Scroll down
            </a>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section id="about" className="bg-[#0F1116] text-[#F4F5F7] py-24 px-4 sm:px-8 border-t border-white/6">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
                Engineering clarity into every interface
              </h2>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/about"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full bg-[#161922] hover:bg-[#F2643D] hover:text-[#07080A] border border-white/10 text-sm font-medium transition-colors"
                >
                  <span>More About Me</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full border border-white/10 hover:border-white/30 text-sm text-[#9CA3AF] hover:text-white transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Resume</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
              <p>
                I&apos;m <strong className="text-white font-medium">Kurra Pavan</strong>, pursuing
                my B.Tech in Computer Science and Engineering at{' '}
                <strong className="text-white font-medium">
                  Lovely Professional University (2023–2027)
                </strong>
                . My focus is building clean, responsive web applications that solve concrete
                everyday problems.
              </p>
              <p>
                From designing and developing a live boutique e-commerce storefront for{' '}
                <strong className="text-white font-medium">MAHI Sarees and Dresses</strong> to
                building highway operations simulations and centralized hospital outpatient portals, I
                learn by shipping real products.
              </p>
              <p>
                My goal is to join a product-focused engineering team where I can contribute strong
                frontend fundamentals, thoughtful UI/UX execution, and continuous learning.
              </p>
            </div>
          </div>
        </section>

        {/* 3. CLIENT WORK (MAHI 3D Showcase) */}
        <section
          ref={clientSectionRef}
          className="min-h-screen bg-[#161922] text-[#F4F5F7] py-20 px-4 sm:px-8 flex items-center border-t border-white/6"
        >
          <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1 rounded-full bg-[#F2643D]/15 text-[#F2643D] border border-[#F2643D]/30 text-xs font-semibold">
                  Client Work
                </span>
                <span className="px-3.5 py-1 rounded-full bg-white/6 text-[#9CA3AF] text-xs font-medium">
                  {mahi.status}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
                {mahi.title}
              </h2>

              <p className="text-sm text-[#D4AF37] font-medium">
                Boutique in Guntur — {mahi.role}
              </p>

              <p className="text-base text-[#9CA3AF] leading-relaxed">
                Boutique e-commerce storefront with collection and product pages, cart, wishlist,
                checkout, WhatsApp shopping, and an owner-managed admin panel.
              </p>

              {supports3D && (
                <div className="flex items-center gap-2 pt-1">
                  {(['Home', 'Collection', 'Product page'] as const).map((label) => (
                    <span
                      key={label}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        activeScreenLabel === label
                          ? 'bg-[#D4AF37] text-[#07080A] font-semibold'
                          : 'bg-white/6 text-[#9CA3AF]'
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/work/mahi"
                  className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#F2643D] hover:bg-white text-[#07080A] text-sm font-semibold transition-colors"
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href={mahi.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full border border-white/15 hover:border-white text-[#F4F5F7] text-sm font-medium transition-colors"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 h-[360px] sm:h-[440px] lg:h-[520px] relative">
              {supports3D && mount3D ? (
                <Suspense fallback={<Mahi2DFallback />}>
                  <ClientWork3DMahi scrollProgress={mahiProgress} />
                </Suspense>
              ) : (
                <Mahi2DFallback />
              )}
            </div>
          </div>
        </section>

        {/* 4. SKILLS & EXPERTISE */}
        <section id="skills" className="bg-[#07080A] text-[#F4F5F7] py-24 px-4 sm:px-8 border-t border-white/6">
          <div className="mx-auto max-w-6xl space-y-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl sm:text-5xl font-bold">Skills &amp; Expertise</h2>
              <p className="text-base text-[#9CA3AF]">
                Technologies and tools I use across frontend engineering, backend integration, data
                workflows, and deployment.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILLS_GROUPED.map((group, idx) => {
                const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
                return (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    className="p-6 rounded-2xl bg-[#0F1116] border border-white/8 hover:border-[#F2643D]/40 transition-colors space-y-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#161922] border border-white/8 flex items-center justify-center text-[#F2643D]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {group.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg bg-[#161922] border border-white/6 text-xs font-medium text-[#D1D5DB]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. FEATURED PROJECTS */}
        <section id="projects" className="bg-[#0F1116] text-[#F4F5F7] py-24 px-4 sm:px-8 border-t border-white/6">
          <div className="mx-auto max-w-6xl space-y-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-5xl font-bold">Featured Projects</h2>
                <p className="text-base text-[#9CA3AF] max-w-xl">
                  Real deployments across highway operations, healthcare workflows, digital services,
                  and internal tooling.
                </p>
              </div>
              <Link
                to="/work"
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#F2643D] hover:text-white transition-colors"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {PERSONAL_PROJECTS.map((project, idx) => (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="rounded-3xl bg-[#161922] border border-white/8 hover:border-white/20 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-5">
                    <Link
                      to={`/work/${project.slug}`}
                      data-cursor="view"
                      className="block group"
                    >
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

                      <h3 className="font-display text-2xl font-bold text-white">
                        {project.title}
                      </h3>

                      <p className="text-sm text-[#9CA3AF] leading-relaxed">{project.tagline}</p>

                      <p className="text-xs text-[#D1D5DB]">
                        <span className="text-[#F2643D] font-medium">Contribution:</span> Design
                        &amp; frontend implementation
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-[#0F1116] border border-white/6 text-xs text-[#9CA3AF]"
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
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#F2643D] hover:bg-white text-[#07080A] text-xs font-semibold transition-colors"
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

                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-white/12 hover:border-white text-[#9CA3AF] hover:text-white transition-colors ml-auto"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. EXPERIENCE & EDUCATION */}
        <section id="experience" className="bg-[#07080A] text-[#F4F5F7] py-24 px-4 sm:px-8 border-t border-white/6">
          <div className="mx-auto max-w-5xl space-y-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-display text-3xl sm:text-5xl font-bold">
                Experience &amp; Education
              </h2>
              <Link
                to="/experience"
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#F2643D] hover:text-white transition-colors"
              >
                <span>Full Timeline</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative pl-8 space-y-8">
              <div
                ref={expLineRef}
                style={{ transformOrigin: 'top center' }}
                className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-[#F2643D]"
              />

              <div className="relative p-6 rounded-2xl bg-[#0F1116] border border-white/8 space-y-2">
                <span className="absolute -left-[29px] top-7 w-3 h-3 rounded-full bg-[#F2643D]" />
                <span className="text-xs font-semibold text-[#F2643D]">
                  {EXPERIENCE_ITEM.period}
                </span>
                <h3 className="font-display text-xl font-bold">{EXPERIENCE_ITEM.role}</h3>
                <p className="text-sm text-[#D1D5DB]">{EXPERIENCE_ITEM.company}</p>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">{EXPERIENCE_ITEM.summary}</p>
              </div>

              {EDUCATION_TIMELINE.map((edu) => (
                <div
                  key={edu.degree}
                  className="relative p-6 rounded-2xl bg-[#0F1116] border border-white/8 space-y-1.5"
                >
                  <span className="absolute -left-[29px] top-7 w-3 h-3 rounded-full bg-white/30" />
                  <span className="text-xs font-medium text-[#9CA3AF]">{edu.period}</span>
                  <h3 className="font-display text-xl font-bold">{edu.degree}</h3>
                  <p className="text-sm text-[#D1D5DB]">{edu.institution}</p>
                </div>
              ))}

              <div className="relative p-6 rounded-2xl bg-[#0F1116] border border-white/8 space-y-2">
                <span className="absolute -left-[29px] top-7 w-3 h-3 rounded-full bg-white/30" />
                <span className="text-xs font-medium text-[#F2643D]">Certifications</span>
                <ul className="grid sm:grid-cols-2 gap-2 pt-1 text-sm text-[#D1D5DB]">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title}>
                      {c.title} — <span className="text-[#9CA3AF]">{c.issuer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CONTACT */}
        <section id="contact" className="bg-[#0F1116] text-[#F4F5F7] py-24 px-4 sm:px-8 border-t border-white/6 overflow-hidden">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-7">
              <h2 className="font-display text-4xl sm:text-6xl font-bold leading-tight">
                Have an idea? Let&apos;s build something great
              </h2>
              <p className="text-base sm:text-lg text-[#9CA3AF] max-w-lg leading-relaxed">
                Open to software development roles, internships, and client storefront projects.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#F2643D] hover:bg-white text-[#07080A] text-sm font-semibold transition-colors"
                  >
                    <span>Email Me</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </MagneticButton>

                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#161922] hover:bg-white/10 border border-white/12 text-[#F4F5F7] text-sm font-medium transition-colors"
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
                </MagneticButton>
              </div>

              <div className="flex flex-wrap gap-5 pt-2">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 text-sm text-[#D1D5DB] hover:text-[#F2643D] transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 text-sm text-[#D1D5DB] hover:text-[#F2643D] transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 h-[280px] sm:h-[360px]">
              {supports3D && mount3D ? (
                <Suspense fallback={null}>
                  <Contact3DObject />
                </Suspense>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-44 h-44 rounded-full bg-[#161922] border border-white/10 flex items-center justify-center font-display text-4xl font-bold text-[#F2643D]">
                    KP
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

function Hero2DStack() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <Link
        to="/work/snhop"
        className="absolute w-[74%] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/10 -translate-x-5 -translate-y-6 -rotate-3"
      >
        <img
          src="/projects/snhop/desktop.webp"
          alt="SNHOP platform"
          loading="eager"
          className="w-full h-full object-cover object-top"
        />
      </Link>
      <Link
        to="/work/opd"
        className="absolute w-[74%] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/10 translate-x-5 translate-y-6 rotate-3"
      >
        <img
          src="/projects/opd/desktop.webp"
          alt="Hospital OPD portal"
          loading="eager"
          className="w-full h-full object-cover object-top"
        />
      </Link>
      <Link
        to="/work/mahi"
        className="relative z-10 w-[82%] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/15"
      >
        <img
          src="/projects/mahi/hero-desktop.webp"
          alt="MAHI Sarees and Dresses"
          loading="eager"
          className="w-full h-full object-cover object-top"
        />
      </Link>
    </div>
  );
}

function Mahi2DFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="w-[88%] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
        <img
          src="/projects/mahi/hero-desktop.webp"
          alt="MAHI Sarees and Dresses desktop view"
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="absolute right-2 sm:right-6 bottom-2 w-24 sm:w-36 rounded-2xl overflow-hidden shadow-2xl border border-white/15">
        <img
          src="/projects/mahi/hero-mobile.webp"
          alt="MAHI Sarees and Dresses mobile view"
          loading="lazy"
          className="w-full h-auto object-cover"
        />
      </div>
    </div>
  );
}
