import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Download } from 'lucide-react';
import { MARQUEE_TOOLS, PERSONAL_INFO, SKILLS_CONSTELLATION } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';
import { ChipStage } from '@/components/three/ChipStage';

export function AboutPage() {
  const { hash } = useLocation();
  const [activeSkillGroup, setActiveSkillGroup] = useState(SKILLS_CONSTELLATION[0].category);
  const skillsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (hash !== '#skills') return;
    const timer = window.setTimeout(() => {
      const target = document.getElementById('skills');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [hash]);

  // Track which skill group is in view for Chip to hold up
  useEffect(() => {
    const groups = document.querySelectorAll<HTMLElement>('[data-skill-group]');
    if (!groups.length || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cat = entry.target.getAttribute('data-skill-group');
            if (cat) setActiveSkillGroup(cat);
          }
        });
      },
      { rootMargin: '-30% 0px -50% 0px' }
    );

    groups.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Signature About scroll effect: skill groups stack like strata as they enter
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !skillsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.skill-strata-group').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 28, opacity: 0.78 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, skillsRef);

    return () => ctx.revert();
  }, []);

  return (
    <StrataWipe
      title="About & Skills — Kurra Pavan"
      description="About Kurra Pavan, his B.Tech Computer Science background at LPU, and his technical skills index."
    >
      <div className="pt-24 md:pt-16 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-24">
          {/* Story & Background */}
          <div className="grid grid-cols-12 gap-y-10 lg:gap-x-12 contour-backdrop">
            <div className="col-span-12 lg:col-span-5 space-y-6">
              <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)]">
                About
              </h1>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-sm font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download resume</span>
              </a>
            </div>

            <div className="col-span-12 lg:col-span-7 space-y-6 text-lg text-[var(--stone)] max-w-[64ch] leading-relaxed">
              <p>
                I am <strong className="text-[var(--ink)] font-medium">Kurra Pavan</strong>, a
                B.Tech Computer Science and Engineering student at{' '}
                <strong className="text-[var(--ink)] font-medium">
                  Lovely Professional University (2023–2027)
                </strong>
                .
              </p>
              <p>
                I focus on building practical digital products—from client storefronts like MAHI
                Sarees and Dresses and Ekadanta Digital Solutions to simulations like SNHOP,
                hospital outpatient workflows, machine learning classification pipelines, and Arduino
                sensor systems.
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <a
                  href="#skills"
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ochre)] hover:text-[var(--ink)] transition-colors"
                >
                  <span>Jump to skills</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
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

          {/* Skills Section (#skills) with sticky Chip holding up active skill group */}
          <section
            ref={skillsRef}
            id="skills"
            className="scroll-mt-24 surface-slate strata-edge-top border-t border-[var(--rule)] rounded-2xl p-6 sm:p-10 space-y-12"
          >
            <div className="grid grid-cols-12 gap-8 items-start">
              <div className="col-span-12 lg:col-span-8 space-y-3">
                <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--ink)]">
                  Skills Index
                </h2>
                <p className="text-base text-[var(--stone)] max-w-[60ch]">
                  Technologies grouped by domain, alongside the projects where each was applied.
                </p>
              </div>

              <div className="col-span-12 lg:col-span-4 flex justify-center lg:justify-end">
                <ChipStage mode="about" label={activeSkillGroup} className="w-44 h-44" />
              </div>
            </div>

            <div className="space-y-12">
              {SKILLS_CONSTELLATION.map((group) => (
                <div
                  key={group.category}
                  data-skill-group={group.category}
                  className="skill-strata-group space-y-4"
                >
                  <h3 className="font-display text-2xl font-semibold text-[var(--ochre)]">
                    {group.category}
                  </h3>
                  <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)] bg-[var(--paper)]/65 rounded-lg px-4">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="py-4 grid grid-cols-12 gap-4 items-baseline"
                      >
                        <span className="col-span-12 sm:col-span-4 font-medium text-[var(--ink)]">
                          {skill.name}
                        </span>
                        <span className="col-span-12 sm:col-span-8 text-sm text-[var(--stone)]">
                          {skill.projects.join(' • ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Magic UI-inspired Marquee */}
            <div className="overflow-hidden border-t border-b border-[var(--rule)] py-4">
              <div className="flex w-max animate-marquee gap-4">
                {[...MARQUEE_TOOLS, ...MARQUEE_TOOLS].map((tool, i) => (
                  <span
                    key={`${tool}-${i}`}
                    className="px-4 py-1.5 rounded-full bg-[var(--paper)] border border-[var(--rule)] text-xs font-medium text-[var(--ink)] whitespace-nowrap"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </StrataWipe>
  );
}
