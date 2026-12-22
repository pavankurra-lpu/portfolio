import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, CLIENT_PROJECTS, PERSONAL_PROJECTS } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { ProjectScreenshot } from '../components/ProjectScreenshot';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const mahiDesktopRef = useRef<HTMLDivElement>(null);
  const mahiPhoneRef = useRef<HTMLDivElement>(null);
  const stackSectionRef = useRef<HTMLDivElement>(null);

  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const mahi = CLIENT_PROJECTS[0];

  const handleHeroPointer = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x: nx * 24, y: ny * 18 });
  };

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Client work: arch-shaped clip-path opens to full width
        if (archRef.current) {
          gsap.fromTo(
            archRef.current,
            { clipPath: 'inset(8% 14% 0% 14% round 240px 240px 16px 16px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: archRef.current,
                start: 'top 85%',
                end: 'top 30%',
                scrub: 0.6,
              },
            }
          );
        }

        // Desktop & phone views slide into place
        if (mahiDesktopRef.current) {
          gsap.from(mahiDesktopRef.current, {
            x: -28,
            opacity: 0.85,
            duration: 0.7,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: mahiDesktopRef.current,
              start: 'top 82%',
            },
          });
        }
        if (mahiPhoneRef.current) {
          gsap.from(mahiPhoneRef.current, {
            y: 36,
            opacity: 0.85,
            duration: 0.8,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: mahiPhoneRef.current,
              start: 'top 85%',
            },
          });
        }
      });

      // Personal projects: stack and pin on desktop only
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.personal-stack-card');
        cards.forEach((card, idx) => {
          if (idx === cards.length - 1) return;
          ScrollTrigger.create({
            trigger: card,
            start: `top ${92 + idx * 18}px`,
            endTrigger: stackSectionRef.current,
            end: 'bottom bottom',
            pin: true,
            pinSpacing: false,
          });
        });
      });
    }, containerRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <PageTransition
      title="Kurra Pavan — Developer & Designer"
      description={PERSONAL_INFO.description}
    >
      <div ref={containerRef}>
        {/* Hero */}
        <section
          onMouseMove={handleHeroPointer}
          className="relative min-h-[90vh] bg-[#F4F2ED] pt-32 pb-20 px-4 sm:px-8 flex flex-col justify-between overflow-hidden"
        >
          <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#111113] text-[#F4F2ED] flex items-center justify-center text-xs font-bold">
                  {PERSONAL_INFO.monogram}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111113]">{PERSONAL_INFO.name}</p>
                  <p className="text-xs text-[#585650]">Computer Science Graduate, LPU</p>
                </div>
              </div>

              <TextReveal
                text={PERSONAL_INFO.headline}
                as="h1"
                className="font-display text-4xl sm:text-6xl lg:text-[4rem] font-extrabold text-[#111113] leading-[1.06]"
              />

              <p className="text-base sm:text-lg text-[#585650] max-w-xl leading-relaxed">
                {PERSONAL_INFO.description}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/work"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111113] hover:bg-[#FF4D29] text-[#F4F2ED] text-sm font-semibold transition-colors"
                >
                  <span>Selected Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-[#111113]/20 hover:border-[#111113] text-[#111113] text-sm font-medium transition-colors"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-2 ml-1">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="p-2.5 rounded-full border border-[#111113]/15 text-[#111113] hover:border-[#FF4D29] hover:text-[#FF4D29] transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="p-2.5 rounded-full border border-[#111113]/15 text-[#111113] hover:border-[#FF4D29] hover:text-[#FF4D29] transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Floating stack of real project screenshots following pointer */}
            <div className="lg:col-span-5 relative h-[320px] sm:h-[400px] flex items-center justify-center">
              <div
                style={{
                  transform: `translate3d(${pointer.x * -0.5}px, ${pointer.y * -0.5}px, 0) rotate(-4deg)`,
                }}
                className="absolute w-[78%] aspect-[16/10] rounded-xl overflow-hidden shadow-xl transition-transform duration-300 ease-out -translate-x-6 -translate-y-6"
              >
                <img
                  src="/projects/snhop/desktop.webp"
                  alt="SNHOP platform preview"
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div
                style={{
                  transform: `translate3d(${pointer.x * 0.4}px, ${pointer.y * 0.4}px, 0) rotate(3deg)`,
                }}
                className="absolute w-[78%] aspect-[16/10] rounded-xl overflow-hidden shadow-xl transition-transform duration-300 ease-out translate-x-6 translate-y-6"
              >
                <img
                  src="/projects/opd/desktop.webp"
                  alt="Hospital OPD portal preview"
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <Link
                to="/work/mahi"
                data-cursor="view"
                style={{
                  transform: `translate3d(${pointer.x}px, ${pointer.y}px, 0)`,
                }}
                className="relative z-10 w-[84%] aspect-[16/10] rounded-xl overflow-hidden shadow-2xl transition-transform duration-200 ease-out block group"
              >
                <img
                  src="/projects/mahi/hero-desktop.webp"
                  alt="MAHI Sarees and Dresses preview"
                  loading="eager"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* Client work section right after Hero */}
        <section className="bg-[#111113] text-[#F4F2ED] py-24 px-4 sm:px-8">
          <div className="mx-auto max-w-6xl space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-3">
                <h2 className="font-display text-3xl sm:text-5xl font-bold">Client work</h2>
                <p className="text-sm sm:text-base text-[#A19E96] max-w-xl">
                  {mahi.title} — {mahi.location}
                </p>
              </div>
              <span className="self-start sm:self-auto px-4 py-1.5 rounded-full bg-[#FF4D29] text-white text-xs font-semibold">
                {mahi.status}
              </span>
            </div>

            {/* Arch-shaped clip-path reveal container */}
            <div ref={archRef} className="overflow-hidden rounded-2xl">
              <Link to={`/work/${mahi.slug}`} data-cursor="view" className="block group">
                <ProjectScreenshot
                  src={mahi.desktopImage}
                  alt={mahi.title}
                  layoutId={`project-hero-${mahi.slug}`}
                  className="aspect-[16/9]"
                  priority
                />
              </Link>
            </div>

            {/* Desktop and phone views sliding into place */}
            <div className="grid lg:grid-cols-12 gap-8 items-center pt-4">
              <div ref={mahiDesktopRef} className="lg:col-span-7 space-y-5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold">{mahi.title}</h3>
                <p className="text-sm sm:text-base text-[#A19E96] leading-relaxed">{mahi.tagline}</p>
                <p className="text-xs sm:text-sm text-[#F4F2ED]/80">
                  Role: {mahi.role}
                </p>
                <div className="flex flex-wrap gap-2">
                  {mahi.techStack.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/8 text-xs text-[#F4F2ED]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    to={`/work/${mahi.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4F2ED] hover:bg-[#FF4D29] text-[#111113] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Explore Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={mahi.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#F4F2ED] hover:text-[#FF4D29] transition-colors"
                  >
                    <span>Live Preview</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div ref={mahiPhoneRef} className="lg:col-span-5 flex justify-center lg:justify-end">
                <Link
                  to={`/work/${mahi.slug}`}
                  data-cursor="view"
                  className="w-56 sm:w-64 rounded-2xl overflow-hidden shadow-2xl block group"
                >
                  <img
                    src={mahi.mobileImage}
                    alt={`${mahi.title} mobile view`}
                    loading="lazy"
                    className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Personal projects — stacked & pinned on desktop */}
        <section ref={stackSectionRef} className="bg-[#F4F2ED] py-24 px-4 sm:px-8">
          <div className="mx-auto max-w-6xl space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#111113]">
                Personal projects
              </h2>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#111113] hover:text-[#FF4D29] transition-colors"
              >
                <span>View all work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-8">
              {PERSONAL_PROJECTS.map((project, idx) => (
                <article
                  key={project.slug}
                  style={{ zIndex: idx + 1 }}
                  className="personal-stack-card rounded-3xl bg-[#111113] text-[#F4F2ED] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center shadow-2xl"
                >
                  <div className="lg:col-span-5 space-y-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs text-[#F4F2ED]">
                      {project.status}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#A19E96] leading-relaxed">{project.tagline}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-white/8 text-xs text-[#F4F2ED]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2">
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF4D29] hover:bg-[#e53e1c] text-white text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  <Link
                    to={`/work/${project.slug}`}
                    data-cursor="view"
                    className="lg:col-span-7 block group"
                  >
                    <ProjectScreenshot
                      src={project.desktopImage}
                      alt={project.title}
                      layoutId={`project-hero-${project.slug}`}
                      className="aspect-[16/10]"
                    />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Brief About Teaser */}
        <section className="bg-[#EAE6DE] text-[#111113] py-20 px-4 sm:px-8">
          <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                Curiosity paired with practical execution
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base sm:text-lg text-[#585650] leading-relaxed">
                Computer Science graduate from Lovely Professional University (2023–2027) building
                client storefronts and web applications focused on real usability.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#111113] hover:text-[#FF4D29] transition-colors"
                >
                  <span className="link-underline">About Me</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#585650] hover:text-[#111113] transition-colors"
                >
                  <span className="link-underline">Experience &amp; Education</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
