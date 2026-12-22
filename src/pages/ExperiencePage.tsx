import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import {
  EXPERIENCE_ITEM,
  EDUCATION_TIMELINE,
  CERTIFICATIONS,
  SKILLS_GROUPED,
} from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';

gsap.registerPlugin(ScrollTrigger);

export function ExperiencePage() {
  const timelineLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineLineRef.current,
              start: 'top 75%',
              end: 'bottom 55%',
              scrub: 0.5,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <PageTransition
      title="Experience & Education — Kurra Pavan"
      description="Experience, B.Tech Computer Science education at Lovely Professional University, certifications, and technical skills of Kurra Pavan."
    >
      <div className="bg-[#07080A] text-[#F4F5F7] pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="max-w-4xl space-y-4">
            <TextReveal
              text="Academic rigor, certifications, and real-world communication"
              as="h1"
              className="font-display text-4xl sm:text-6xl font-bold leading-[1.08]"
            />
          </div>

          {/* Experience */}
          <section className="grid lg:grid-cols-12 gap-8 items-start border-t border-white/8 pt-12">
            <div className="lg:col-span-4 space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">Experience</h2>
              <p className="text-sm text-[#9CA3AF]">Industry exposure &amp; client communication</p>
            </div>

            <div className="lg:col-span-8 p-7 sm:p-9 rounded-3xl bg-[#0F1116] border border-white/8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {EXPERIENCE_ITEM.role}
                  </h3>
                  <p className="text-sm font-medium text-[#F2643D] mt-1">
                    {EXPERIENCE_ITEM.company}
                  </p>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-white/8 text-xs text-[#D1D5DB]">
                  {EXPERIENCE_ITEM.period}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
                {EXPERIENCE_ITEM.summary}
              </p>
              <ul className="grid sm:grid-cols-2 gap-3">
                {EXPERIENCE_ITEM.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D1D5DB]">
                    <Check className="w-4 h-4 text-[#F2643D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Education & Certifications */}
          <section className="grid lg:grid-cols-12 gap-10 border-t border-white/8 pt-12">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">Education</h2>

              <div className="relative pl-7 space-y-6">
                <div
                  ref={timelineLineRef}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute left-2 top-2 bottom-2 w-0.5 bg-[#F2643D]"
                />

                {EDUCATION_TIMELINE.map((edu, idx) => (
                  <div key={edu.degree} className="relative">
                    <span
                      className={`absolute -left-[25px] top-2.5 w-3 h-3 rounded-full ${
                        idx === 0 ? 'bg-[#F2643D]' : 'bg-white/30'
                      }`}
                    />
                    <div className="p-5 rounded-2xl bg-[#0F1116] border border-white/8 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base sm:text-lg font-bold text-white">
                          {edu.degree}
                        </h3>
                        <span className="text-xs font-semibold text-[#F2643D]">{edu.period}</span>
                      </div>
                      <p className="text-sm font-medium text-[#D1D5DB]">{edu.institution}</p>
                      <p className="text-xs text-[#9CA3AF] leading-relaxed">{edu.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold">Certifications</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-5 rounded-2xl bg-[#0F1116] border border-white/8 flex flex-col justify-between gap-4"
                  >
                    <span className="self-start px-3 py-1 rounded-full bg-[#161922] border border-white/8 text-xs font-medium text-[#D1D5DB]">
                      {cert.tag}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-sm sm:text-base font-bold text-white leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#F2643D]">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-6 border-t border-white/8 pt-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">Technical Skills</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SKILLS_GROUPED.map((group) => (
                <div
                  key={group.category}
                  className="p-5 rounded-2xl bg-[#0F1116] border border-white/8 space-y-3"
                >
                  <h3 className="text-xs font-semibold text-[#F2643D]">{group.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-[#161922] text-xs font-medium text-[#D1D5DB]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
