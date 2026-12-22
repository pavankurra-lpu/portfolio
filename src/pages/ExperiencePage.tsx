import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CERTIFICATIONS, TIMELINE_ENTRIES } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';

export function ExperiencePage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  // Signature Experience scroll effect: timeline line draws itself as you scroll
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !timelineRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 75%',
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
              start: 'top 80%',
              once: true,
            },
          }
        );
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <StrataWipe
      title="Experience & Certificates — Kurra Pavan"
      description="Experience, summer training, education, NSS volunteering, and certifications of Kurra Pavan."
    >
      <div className="pt-24 md:pt-16 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="space-y-3 border-b border-[var(--rule)] pb-8 contour-backdrop">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)]">
              Experience &amp; Education
            </h1>
            <p className="text-base text-[var(--stone)] max-w-[60ch]">
              Internships, Lovely Infotech summer training, academic studies, and volunteering.
            </p>
          </div>

          <div ref={timelineRef} className="relative pl-7 space-y-12">
            {/* Background track + self-drawing ochre timeline */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-[var(--rule)]"
            />
            <div
              ref={lineRef}
              aria-hidden="true"
              style={{ transformOrigin: 'top' }}
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-[var(--ochre)]"
            />

            {TIMELINE_ENTRIES.map((entry, idx) => (
              <div key={`${entry.title}-${idx}`} className="relative space-y-1.5">
                <span className="timeline-marker absolute -left-[33px] top-1.5 w-3.5 h-3.5 rounded-full bg-[var(--ochre)] ring-4 ring-[var(--paper)]" />
                <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--stone)]">
                  <span className="font-semibold text-[var(--ochre)]">{entry.period}</span>
                  <span>• {entry.type}</span>
                </div>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                  {entry.title}
                </h2>
                <p className="text-sm font-medium text-[var(--ink)]/85">{entry.org}</p>
                <p className="text-base text-[var(--stone)] max-w-[64ch] leading-relaxed">
                  {entry.summary}
                </p>
              </div>
            ))}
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
