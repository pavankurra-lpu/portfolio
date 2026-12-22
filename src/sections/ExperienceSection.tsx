import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS, EDUCATION_TIMELINE, EXPERIENCE_ITEM } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const expLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="experience"
      className="bg-[#06070B] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8"
    >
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
              <h4 className="font-display text-xl font-bold text-white">{EXPERIENCE_ITEM.role}</h4>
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
  );
}
