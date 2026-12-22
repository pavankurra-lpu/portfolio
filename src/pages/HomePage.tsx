import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';
import { TiltedPreviewCard } from '@/components/TiltedPreviewCard';
import { ChipStage } from '@/components/three/ChipStage';

const CLIENT_PROJECTS = PROJECTS.filter((p) => p.type === 'client');

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  const onMove = (e: React.MouseEvent) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setPos({ x, y });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

function WorkDoorScene() {
  const prefersReduced = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className="relative h-28 w-full rounded-xl bg-[var(--paper)] border border-[var(--rule)] overflow-hidden p-3 flex items-center justify-center"
    >
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-3/4 h-16 rounded-md border border-[var(--rule)] bg-[var(--sand)]/40 -rotate-3 translate-x-2"
      />
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, 3, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-3/4 h-16 rounded-md border border-[var(--ochre)]/40 bg-[var(--paper-alt)] rotate-2 -translate-x-2 flex items-center justify-between px-3"
      >
        <span className="h-2 w-12 rounded-full bg-[var(--ink)]/70" />
        <span className="h-3 w-3 rounded-full bg-[var(--ochre)]" />
      </motion.div>
    </div>
  );
}

function AboutDoorScene() {
  const prefersReduced = useReducedMotion();
  const layers = [
    { color: 'var(--clay)', width: '78%' },
    { color: 'var(--sand)', width: '92%' },
    { color: 'var(--slate)', width: '64%' },
    { color: 'var(--ochre)', width: '85%' },
  ];

  return (
    <div
      aria-hidden="true"
      className="h-28 w-full rounded-xl bg-[var(--paper)] border border-[var(--rule)] overflow-hidden p-4 flex flex-col justify-center gap-2"
    >
      {layers.map((layer, idx) => (
        <motion.div
          key={layer.color}
          animate={prefersReduced ? undefined : { scaleX: [0.92, 1, 0.92] }}
          transition={{ duration: 3 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: layer.width, backgroundColor: layer.color, transformOrigin: 'left' }}
          className="h-3 rounded-full opacity-80"
        />
      ))}
    </div>
  );
}

function ExperienceDoorScene() {
  const prefersReduced = useReducedMotion();
  return (
    <div
      aria-hidden="true"
      className="relative h-28 w-full rounded-xl bg-[var(--paper)] border border-[var(--rule)] overflow-hidden px-5 flex items-center"
    >
      <div className="relative w-full h-[2px] bg-[var(--rule)]">
        <motion.div
          animate={prefersReduced ? undefined : { scaleX: [0.2, 1, 0.2] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'left' }}
          className="absolute inset-0 bg-[var(--ochre)]"
        />
        <span className="absolute left-0 -top-[5px] w-3 h-3 rounded-full bg-[var(--ink)]" />
        <span className="absolute left-1/2 -top-[5px] w-3 h-3 rounded-full bg-[var(--clay)]" />
        <span className="absolute right-0 -top-[5px] w-3 h-3 rounded-full bg-[var(--ochre)]" />
      </div>
    </div>
  );
}

export function HomePage() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const layer1Ref = useRef<HTMLDivElement>(null);
  const layer2Ref = useRef<HTMLDivElement>(null);

  const headlineLines = ['Building digital', 'experiences through', 'code and creativity'];

  // Signature Home scroll effect: rock layers move at different speeds as visitor digs down
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch || !heroRef.current) return;

    const ctx = gsap.context(() => {
      if (layer1Ref.current) {
        gsap.to(layer1Ref.current, {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (layer2Ref.current) {
        gsap.to(layer2Ref.current, {
          y: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <StrataWipe
      title="Kurra Pavan — Software Developer"
      description={PERSONAL_INFO.description}
    >
      {/* 1. HERO (Trailer: name, headline, one line, two buttons, 3D mascot Chip) */}
      <section ref={heroRef} className="relative pt-16 md:pt-20 pb-20 md:pb-24 px-4 sm:px-8 overflow-hidden">
        {/* Parallax rock strata accents */}
        <div
          ref={layer1Ref}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 inset-x-0 h-14 bg-[var(--sand)]/25 -skew-y-1"
        />
        <div
          ref={layer2Ref}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 inset-x-0 h-10 bg-[var(--clay)]/15 skew-y-1"
        />

        <div className="mx-auto max-w-6xl grid grid-cols-12 gap-y-10 lg:gap-x-8 items-center contour-backdrop">
          <div className="col-span-12 lg:col-span-8 space-y-5 md:space-y-8 relative z-10">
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
              className="text-lg text-[var(--stone)] max-w-[58ch] leading-relaxed"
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

          {/* 3D Mascot Chip — floats beside headline on desktop, cleanly below buttons on mobile */}
          <div className="col-span-12 lg:col-span-4 flex flex-col items-center justify-center relative z-10">
            <ChipStage
              mode="hero"
              label="Click Chip to hop"
              className="w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* 2. TWO CLIENT PROJECTS (Sandstone surface + torn strata edge) */}
      <section className="surface-sandstone strata-edge-top border-t border-[var(--rule)] py-20 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--ink)]">
              Client work
            </h2>
            <Link
              to="/work"
              className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ochre)] hover:text-[var(--ink)] transition-colors"
            >
              <span>All projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {CLIENT_PROJECTS.map((project) => (
              <article key={project.slug} id={`project-${project.slug}`} className="space-y-4">
                <TiltedPreviewCard>
                  <Link
                    to={`/work/${project.slug}`}
                    className="block group overflow-hidden rounded-xl border border-[var(--rule)] bg-[var(--paper)] screenshot-shadow"
                  >
                    {project.desktopImage && (
                      <img
                        src={project.desktopImage}
                        alt={project.title}
                        width={1440}
                        height={900}
                        loading="lazy"
                        className="w-full aspect-[16/10] object-cover object-top transition-all duration-[2000ms] ease-in-out group-hover:object-bottom"
                      />
                    )}
                  </Link>
                </TiltedPreviewCard>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">
                      <Link
                        to={`/work/${project.slug}`}
                        className="hover:text-[var(--ochre)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <Link
                      to={`/work/${project.slug}`}
                      aria-label={`Read ${project.title} case study`}
                      className="text-[var(--ochre)] hover:text-[var(--ink)] transition-colors"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </Link>
                  </div>
                  <p className="text-sm text-[var(--stone)] leading-relaxed max-w-[54ch]">
                    {project.intro}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THREE DOORS: Work, About, Experience */}
      <section className="border-t border-[var(--rule)] py-20 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link
            to="/work"
            className="group rounded-2xl border border-[var(--rule)] bg-[var(--paper-alt)] p-6 space-y-5 hover:border-[var(--ochre)] transition-colors"
          >
            <WorkDoorScene />
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[var(--ink)] group-hover:text-[var(--ochre)] transition-colors">
                  Work
                </h2>
                <ArrowRight className="w-4 h-4 text-[var(--stone)] group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-sm text-[var(--stone)]">
                Storefronts, simulations, ML pipelines, and sensor builds.
              </p>
            </div>
          </Link>

          <Link
            to="/about"
            className="group rounded-2xl border border-[var(--rule)] bg-[var(--paper-alt)] p-6 space-y-5 hover:border-[var(--ochre)] transition-colors"
          >
            <AboutDoorScene />
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[var(--ink)] group-hover:text-[var(--ochre)] transition-colors">
                  About
                </h2>
                <ArrowRight className="w-4 h-4 text-[var(--stone)] group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-sm text-[var(--stone)]">
                Computer Science at LPU and the skills behind each project.
              </p>
            </div>
          </Link>

          <Link
            to="/experience"
            className="group rounded-2xl border border-[var(--rule)] bg-[var(--paper-alt)] p-6 space-y-5 hover:border-[var(--ochre)] transition-colors"
          >
            <ExperienceDoorScene />
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-semibold text-[var(--ink)] group-hover:text-[var(--ochre)] transition-colors">
                  Experience
                </h2>
                <ArrowRight className="w-4 h-4 text-[var(--stone)] group-hover:translate-x-1 transition-transform" />
              </div>
              <p className="text-sm text-[var(--stone)]">
                Training, internships, volunteering, and certifications.
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. ONE-LINE CONTACT INVITATION */}
      <section className="surface-slate border-t border-[var(--rule)] py-14 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
            Have a project or role in mind? Let&apos;s talk.
          </p>
          <Link
            to="/contact"
            className="min-h-[44px] inline-flex items-center gap-2 text-base font-semibold text-[var(--ochre)] hover:text-[var(--ink)] transition-colors shrink-0"
          >
            <span>Go to contact</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </StrataWipe>
  );
}
