import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CERTIFICATIONS, TIMELINE_ENTRIES } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';

const EXPERIENCE_ITEMS = TIMELINE_ENTRIES.filter(
  (entry) => entry.type === 'Experience' || entry.type === 'Volunteering'
);
const EDUCATION_ITEMS = TIMELINE_ENTRIES.filter((entry) => entry.type === 'Education');

function TimelineSection({
  title,
  items,
  accentClass = 'bg-[var(--ochre)]',
}: {
  title: string;
  items: typeof TIMELINE_ENTRIES;
  accentClass?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !containerRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'bottom 80%',
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.timeline-marker').forEach((marker) => {
        gsap.fromTo(
          marker,
          { scale: 0.4, opacity: 0.4 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            scrollTrigger: {
              trigger: marker,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="space-y-8">
      <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">{title}</h2>
      <div ref={containerRef} className="relative pl-7 space-y-10">
        <div aria-hidden="true" className="absolute left-0 top-2 bottom-2 w-[2px] bg-[var(--rule)]" />
        <div
          ref={lineRef}
          aria-hidden="true"
          style={{ transformOrigin: 'top' }}
          className={`absolute left-0 top-2 bottom-2 w-[2px] ${accentClass}`}
        />

        {items.map((entry, idx) => (
          <div key={`${entry.title}-${idx}`} className="relative space-y-1.5">
            <span
              className={`timeline-marker absolute -left-[33px] top-1.5 w-3.5 h-3.5 rounded-full ${accentClass} ring-4 ring-[var(--paper)]`}
            />
            <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--stone)]">
              <span className="font-semibold text-[var(--ochre)]">{entry.period}</span>
              <span>• {entry.type}</span>
            </div>
            <h3 className="font-display text-2xl font-semibold text-[var(--ink)]">{entry.title}</h3>
            <p className="text-sm font-medium text-[var(--ink)]/85">{entry.org}</p>
            <p className="text-base text-[var(--stone)] max-w-[64ch] leading-relaxed">
              {entry.summary}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ExperiencePage() {
  return (
    <StrataWipe
      title="Experience & Education — Kurra Pavan"
      description="Experience, volunteering, education, and certifications of Kurra Pavan."
    >
      <div className="pt-24 md:pt-16 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-16">
          <div className="space-y-3 border-b border-[var(--rule)] pb-8 contour-backdrop">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)]">
              Experience &amp; Education
            </h1>
            <p className="text-base text-[var(--stone)] max-w-[60ch]">
              Internships, community volunteering, academic education, and certifications.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            <TimelineSection title="Experience" items={EXPERIENCE_ITEMS} accentClass="bg-[var(--ochre)]" />
            <TimelineSection title="Education" items={EDUCATION_ITEMS} accentClass="bg-[var(--slate)]" />
          </div>

          <div className="surface-sandstone strata-edge-top rounded-2xl p-6 sm:p-10 space-y-6 border-t border-[var(--rule)]">
            <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
              Certifications
            </h2>
            <div className="divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
              {CERTIFICATIONS.map((c) => (
                <div
                  key={c.title}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="font-medium text-[var(--ink)]">{c.title}</span>
                  <span className="text-sm text-[var(--stone)]">
                    {c.issuer} • {c.date}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </StrataWipe>
  );
}
