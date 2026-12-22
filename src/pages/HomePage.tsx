import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Copy, Check } from 'lucide-react';
import {
  ALL_SKILLS,
  CERTIFICATIONS,
  CLIENT_PROJECTS,
  EDUCATION_TIMELINE,
  EXPERIENCE_ITEM,
  PERSONAL_INFO,
  PERSONAL_PROJECTS,
} from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { MagneticButton } from '../components/MagneticButton';
import { ProjectScreenshot } from '../components/ProjectScreenshot';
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

const ABOUT_STATEMENT =
  'I am a Computer Science student at Lovely Professional University building practical digital products from client storefronts to interactive web applications with clean code and thoughtful motion';

export function HomePage() {
  const navigate = useNavigate();
  const supports3D = useSupports3D();
  const [mount3D, setMount3D] = useState(false);
  const [mahiProgress, setMahiProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const clientSectionRef = useRef<HTMLElement>(null);
  const projectsSectionRef = useRef<HTMLElement>(null);
  const projectsTrackRef = useRef<HTMLDivElement>(null);
  const skillsBoxRef = useRef<HTMLDivElement>(null);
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
      // Reduced-motion off: only animate when user allows motion
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // About: words light up as you scroll (starts at readable 0.28, never 0)
        if (aboutRef.current) {
          const words = aboutRef.current.querySelectorAll('.about-word');
          gsap.fromTo(
            words,
            { opacity: 0.28 },
            {
              opacity: 1,
              stagger: 0.06,
              ease: 'none',
              scrollTrigger: {
                trigger: aboutRef.current,
                start: 'top 75%',
                end: 'bottom 65%',
                scrub: 0.4,
              },
            }
          );
        }

        // Experience: path draws as you scroll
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

        // Experience entries slide in from alternating sides
        const expItems = gsap.utils.toArray<HTMLElement>('.exp-slide-item');
        expItems.forEach((item, idx) => {
          gsap.from(item, {
            x: idx % 2 === 0 ? -36 : 36,
            opacity: 0.85,
            duration: 0.65,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            },
          });
        });

        // Skills: tags drop and settle
        const skillTags = gsap.utils.toArray<HTMLElement>('.skill-drop-tag');
        if (skillTags.length) {
          gsap.from(skillTags, {
            y: -28,
            opacity: 0.85,
            stagger: 0.03,
            duration: 0.55,
            ease: 'bounce.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: skillsBoxRef.current,
              start: 'top 82%',
            },
          });
        }
      });

      // Desktop-only pinning & horizontal scroll
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        if (supports3D && clientSectionRef.current) {
          ScrollTrigger.create({
            trigger: clientSectionRef.current,
            start: 'top top',
            end: '+=150%',
            pin: true,
            scrub: true,
            onUpdate: (self) => setMahiProgress(self.progress),
          });
        }

        if (projectsSectionRef.current && projectsTrackRef.current) {
          const track = projectsTrackRef.current;
          const getDistance = () => -(track.scrollWidth - window.innerWidth + 120);

          gsap.to(track, {
            x: getDistance,
            ease: 'none',
            scrollTrigger: {
              trigger: projectsSectionRef.current,
              start: 'top top',
              end: () => `+=${Math.max(800, track.scrollWidth - window.innerWidth)}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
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
      title="Kurra Pavan — 3D Studio Portfolio"
      description={PERSONAL_INFO.description}
      curtainColor="#0B0D17"
    >
      <div ref={pageRef}>
        {/* 1. HERO (Solid Ink #0B0D17) */}
        <section className="relative min-h-screen bg-[#0B0D17] text-[#F5F3EE] pt-28 pb-16 px-4 sm:px-8 flex flex-col justify-between overflow-hidden">
          <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-10 items-center my-auto">
            <div className="lg:col-span-6 space-y-8 relative z-10">
              <TextReveal
                text="I build digital products people enjoy using"
                as="h1"
                className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold text-[#F5F3EE] leading-[1.06]"
              />

              <p className="text-base sm:text-lg text-[#F5F3EE]/80 max-w-lg leading-relaxed">
                Kurra Pavan — Computer Science graduate crafting client storefronts and interactive
                web applications.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/work"
                  className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#FF6A3D] hover:bg-[#F5F3EE] text-[#0B0D17] text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span>View work</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact"
                  className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full border border-[#F5F3EE]/30 hover:border-[#F5F3EE] text-[#F5F3EE] text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6A3D]"
                >
                  <span>Contact me</span>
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

          <div className="mx-auto max-w-6xl w-full pt-8 flex items-center justify-between text-xs text-[#F5F3EE]/60">
            <span>{supports3D ? 'Drag or scroll to turn screens' : 'Scroll to explore'}</span>
            <span>Click any screen to open</span>
          </div>
        </section>

        {/* 2. ABOUT (Solid Off-White #F5F3EE) */}
        <section ref={aboutRef} className="bg-[#F5F3EE] text-[#0B0D17] py-28 px-4 sm:px-8">
          <div className="mx-auto max-w-5xl space-y-10">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.15]">
              {ABOUT_STATEMENT.split(' ').map((word, idx) => (
                <span key={`${word}-${idx}`} className="about-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </h2>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full bg-[#0B0D17] hover:bg-[#3D5AFE] text-[#F5F3EE] text-sm font-bold transition-colors"
              >
                <span>About me</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#0B0D17] hover:text-[#3D5AFE] transition-colors"
              >
                <span>Download resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 3. CLIENT WORK (Solid Wine #3E0A16 & Gold #D4AF37) */}
        <section
          ref={clientSectionRef}
          className="min-h-screen bg-[#3E0A16] text-[#F5F3EE] py-20 px-4 sm:px-8 flex items-center"
        >
          <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-4 py-1.5 rounded-full bg-[#D4AF37] text-[#3E0A16] text-xs font-bold">
                  Client work
                </span>
                <span className="px-4 py-1.5 rounded-full bg-[#2A0710] text-[#D4AF37] text-xs font-semibold">
                  {mahi.status}
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-[#F5F3EE] leading-[1.08]">
                {mahi.title}
              </h2>

              <p className="text-sm sm:text-base text-[#D4AF37] font-medium">
                Boutique in Guntur — {mahi.role}
              </p>

              <p className="text-base text-[#F5F3EE]/85 leading-relaxed">
                Boutique e-commerce site with product pages, cart, wishlist, checkout, WhatsApp
                shopping and an owner admin panel.
              </p>

              {supports3D && (
                <div className="flex items-center gap-2 pt-1">
                  {(['Home', 'Collection', 'Product page'] as const).map((label) => (
                    <span
                      key={label}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                        activeScreenLabel === label
                          ? 'bg-[#D4AF37] text-[#3E0A16]'
                          : 'bg-[#2A0710] text-[#F5F3EE]/70'
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/work/mahi"
                  className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#D4AF37] hover:bg-[#F5F3EE] text-[#3E0A16] text-sm font-bold transition-colors"
                >
                  <span>Open case study</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <a
                  href={mahi.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full border border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#F5F3EE] text-sm font-semibold transition-colors"
                >
                  <span>Visit live site</span>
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

        {/* 4. PERSONAL PROJECTS (Solid Electric Cobalt #3D5AFE) */}
        <section
          ref={projectsSectionRef}
          className="bg-[#3D5AFE] text-[#F5F3EE] py-24 px-4 sm:px-8 overflow-hidden"
        >
          <div className="mx-auto max-w-6xl mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold">Personal projects</h2>
            <Link
              to="/work"
              className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#F5F3EE] hover:text-[#0B0D17] transition-colors"
            >
              <span>All case studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            ref={projectsTrackRef}
            className="flex flex-col md:flex-row gap-8 md:w-max mx-auto md:mx-0 md:pl-8"
          >
            {PERSONAL_PROJECTS.map((project) => (
              <motion.article
                key={project.slug}
                whileHover={{ rotateY: 3, rotateX: -2, y: -6 }}
                transition={{ duration: 0.25 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="w-full md:w-[540px] lg:w-[620px] shrink-0 rounded-3xl bg-[#0B0D17] text-[#F5F3EE] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-2xl"
              >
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
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#3D5AFE] text-white text-xs font-semibold">
                      {project.status}
                    </span>
                    <span className="text-xs text-[#F5F3EE]/70">{project.category}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold">{project.title}</h3>
                  <p className="text-sm text-[#F5F3EE]/75 leading-relaxed">{project.tagline}</p>
                  <div className="pt-2">
                    <Link
                      to={`/work/${project.slug}`}
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full bg-[#F5F3EE] hover:bg-[#FF6A3D] text-[#0B0D17] text-xs font-bold transition-colors"
                    >
                      <span>Open case study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 5. SKILLS (Solid Off-White #F5F3EE — Drop & Flickable Tags) */}
        <section className="bg-[#F5F3EE] text-[#0B0D17] py-24 px-4 sm:px-8 overflow-hidden">
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold">Skills &amp; tools</h2>
              <p className="text-sm text-[#0B0D17]/70">Drag or flick any tag</p>
            </div>

            <div
              ref={skillsBoxRef}
              className="flex flex-wrap gap-3 sm:gap-4 py-4"
            >
              {ALL_SKILLS.map((skill, idx) => (
                <motion.div
                  key={skill}
                  drag
                  dragConstraints={skillsBoxRef}
                  dragElastic={0.4}
                  whileDrag={{ scale: 1.08 }}
                  className={`skill-drop-tag cursor-grab active:cursor-grabbing select-none px-5 py-3 rounded-full text-sm font-semibold shadow-sm ${
                    idx % 3 === 0
                      ? 'bg-[#0B0D17] text-[#F5F3EE]'
                      : idx % 3 === 1
                        ? 'bg-[#3D5AFE] text-white'
                        : 'bg-[#FF6A3D] text-[#0B0D17]'
                  }`}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. EXPERIENCE & EDUCATION (Solid Ink #0B0D17 — Drawing Path + Alternating Slides) */}
        <section className="bg-[#0B0D17] text-[#F5F3EE] py-24 px-4 sm:px-8 overflow-hidden">
          <div className="mx-auto max-w-5xl space-y-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold">
                Experience &amp; Education
              </h2>
              <Link
                to="/experience"
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-bold text-[#FF6A3D] hover:text-[#F5F3EE] transition-colors"
              >
                <span>Full timeline</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative pl-8 sm:pl-0">
              {/* Drawing path */}
              <div
                ref={expLineRef}
                style={{ transformOrigin: 'top center' }}
                className="absolute left-3 sm:left-1/2 top-0 bottom-0 w-0.5 bg-[#FF6A3D] sm:-translate-x-1/2"
              />

              <div className="space-y-10">
                {/* Experience */}
                <div className="exp-slide-item sm:w-[46%] sm:mr-auto p-6 rounded-2xl bg-[#151828]">
                  <span className="text-xs font-bold text-[#FF6A3D]">{EXPERIENCE_ITEM.period}</span>
                  <h3 className="font-display text-xl font-bold mt-1">{EXPERIENCE_ITEM.role}</h3>
                  <p className="text-sm text-[#F5F3EE]/80">{EXPERIENCE_ITEM.company}</p>
                  <p className="text-xs text-[#F5F3EE]/70 mt-2 leading-relaxed">
                    {EXPERIENCE_ITEM.summary}
                  </p>
                </div>

                {/* Education */}
                {EDUCATION_TIMELINE.map((edu, idx) => (
                  <div
                    key={edu.degree}
                    className={`exp-slide-item sm:w-[46%] p-6 rounded-2xl bg-[#151828] ${
                      idx % 2 === 0 ? 'sm:ml-auto' : 'sm:mr-auto'
                    }`}
                  >
                    <span className="text-xs font-bold text-[#3D5AFE]">{edu.period}</span>
                    <h3 className="font-display text-xl font-bold mt-1">{edu.degree}</h3>
                    <p className="text-sm text-[#F5F3EE]/80">{edu.institution}</p>
                  </div>
                ))}

                {/* Certifications summary */}
                <div className="exp-slide-item sm:w-[46%] sm:ml-auto p-6 rounded-2xl bg-[#151828]">
                  <span className="text-xs font-bold text-[#D4AF37]">Certifications</span>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#F5F3EE]/85">
                    {CERTIFICATIONS.map((c) => (
                      <li key={c.title}>
                        {c.title} — {c.issuer}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. CONTACT (Solid Coral #FF6A3D + Glossy 3D Object) */}
        <section className="bg-[#FF6A3D] text-[#0B0D17] py-24 px-4 sm:px-8 overflow-hidden">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-8">
              <h2 className="font-display text-5xl sm:text-7xl font-extrabold leading-[1.02]">
                Let&apos;s work together
              </h2>
              <p className="text-base sm:text-xl text-[#0B0D17]/85 max-w-lg leading-relaxed">
                Open to software development roles, internships, and client storefront builds.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#0B0D17] hover:bg-[#F5F3EE] text-[#F5F3EE] hover:text-[#0B0D17] text-sm font-bold transition-colors"
                  >
                    <span>Email me</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </MagneticButton>

                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#F5F3EE] hover:bg-[#0B0D17] text-[#0B0D17] hover:text-[#F5F3EE] text-sm font-bold transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{PERSONAL_INFO.email}</span>
                      </>
                    )}
                  </button>
                </MagneticButton>
              </div>

              <div className="flex flex-wrap gap-6 pt-2 text-sm font-bold">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1 hover:underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1 hover:underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" />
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
                  <div className="w-48 h-48 rounded-full bg-[#0B0D17] text-[#F5F3EE] flex items-center justify-center font-display text-5xl font-extrabold">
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
        className="absolute w-[74%] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl -translate-x-5 -translate-y-6 -rotate-3"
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
        className="absolute w-[74%] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl translate-x-5 translate-y-6 rotate-3"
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
        className="relative z-10 w-[82%] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl"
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
      <div className="w-[88%] aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl">
        <img
          src="/projects/mahi/hero-desktop.webp"
          alt="MAHI Sarees and Dresses desktop view"
          loading="lazy"
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="absolute right-2 sm:right-6 bottom-2 w-24 sm:w-36 rounded-2xl overflow-hidden shadow-2xl">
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
