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
    <section id="experience" className="bg-[#F2EFE9] text-[#070709] py-28 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="border-b border-[#070709]/12 pb-8 space-y-2">
          <p className="font-editorial italic text-2xl text-[#E8522E]">Journey</p>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold">
            Experience &amp; Education
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-8">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#E8522E]">
              Work Experience
            </h3>
            <div className="relative pl-6 space-y-3">
              <div
                ref={expLineRef}
                style={{ transformOrigin: 'top center' }}
                className="absolute left-0 top-1 bottom-1 w-0.5 bg-[#E8522E]"
              />
              <p className="text-xs font-mono text-[#5C5A54]">{EXPERIENCE_ITEM.period}</p>
              <h4 className="font-display text-2xl font-bold text-[#070709]">
                {EXPERIENCE_ITEM.role}
              </h4>
              <p className="text-sm font-semibold text-[#070709]">{EXPERIENCE_ITEM.company}</p>
              <p className="text-sm text-[#5C5A54] leading-relaxed">{EXPERIENCE_ITEM.summary}</p>
              <ul className="space-y-1.5 pt-2 text-sm text-[#5C5A54]">
                {EXPERIENCE_ITEM.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[#070709]/12 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#E8522E]">
                Certifications
              </h3>
              <ul className="space-y-3 text-sm">
                {CERTIFICATIONS.map((c) => (
                  <li
                    key={c.title}
                    className="flex items-baseline justify-between gap-4 border-b border-[#070709]/8 pb-2"
                  >
                    <span className="text-[#070709] font-medium">{c.title}</span>
                    <span className="text-xs font-mono text-[#5C5A54] shrink-0">{c.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#E8522E]">Education</h3>
            <div className="space-y-8 border-l border-[#070709]/15 pl-6">
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.degree} className="space-y-1.5">
                  <p className="text-xs font-mono text-[#5C5A54]">{edu.period}</p>
                  <h4 className="font-display text-xl font-bold text-[#070709]">{edu.degree}</h4>
                  <p className="text-sm font-semibold text-[#070709]/85">{edu.institution}</p>
                  <p className="text-sm text-[#5C5A54] leading-relaxed">{edu.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
