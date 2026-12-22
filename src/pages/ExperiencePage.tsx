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
      <div className="bg-[#F4F2ED] pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-20">
          <div className="max-w-4xl space-y-4">
            <TextReveal
              text="Academic rigor, certifications, and real-world communication"
              as="h1"
              className="font-display text-4xl sm:text-6xl font-extrabold text-[#111113] leading-[1.06]"
            />
          </div>

          {/* Experience */}
          <section className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                Experience
              </h2>
              <p className="text-sm text-[#585650]">Industry exposure &amp; client communication</p>
            </div>

            <div className="lg:col-span-8 p-7 sm:p-9 rounded-3xl bg-[#111113] text-[#F4F2ED] space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold">{EXPERIENCE_ITEM.role}</h3>
                  <p className="text-sm font-medium text-[#FF4D29] mt-1">
                    {EXPERIENCE_ITEM.company}
                  </p>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-white/10 text-xs text-[#F4F2ED]">
                  {EXPERIENCE_ITEM.period}
                </span>
              </div>
              <p className="text-sm sm:text-base text-[#A19E96] leading-relaxed">
                {EXPERIENCE_ITEM.summary}
              </p>
              <ul className="grid sm:grid-cols-2 gap-3">
                {EXPERIENCE_ITEM.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F4F2ED]/90">
                    <Check className="w-4 h-4 text-[#FF4D29] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Education (with GSAP scroll-drawn timeline line) & Certifications */}
          <section className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                Education
              </h2>

              <div className="relative pl-7 space-y-6">
                {/* Scroll-drawn timeline line */}
                <div
                  ref={timelineLineRef}
                  style={{ transformOrigin: 'top center' }}
                  className="absolute left-2 top-2 bottom-2 w-0.5 bg-[#FF4D29]"
                />

                {EDUCATION_TIMELINE.map((edu, idx) => (
                  <div key={edu.degree} className="relative">
                    <span
                      className={`absolute -left-[25px] top-2.5 w-3 h-3 rounded-full ${
                        idx === 0 ? 'bg-[#FF4D29]' : 'bg-[#111113]'
                      }`}
                    />
                    <div className="p-5 rounded-2xl bg-[#EAE6DE] space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#111113]">
                          {edu.degree}
                        </h3>
                        <span className="text-xs font-semibold text-[#FF4D29]">{edu.period}</span>
                      </div>
                      <p className="text-sm font-medium text-[#111113]/85">{edu.institution}</p>
                      <p className="text-xs text-[#585650] leading-relaxed">{edu.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
                Certifications
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="p-5 rounded-2xl bg-[#EAE6DE] flex flex-col justify-between gap-4"
                  >
                    <span className="self-start px-3 py-1 rounded-full bg-[#111113] text-[#F4F2ED] text-xs font-medium">
                      {cert.tag}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#111113] leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#FF4D29]">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Categorized Skills */}
          <section className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111113]">
              Technical Skills
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {SKILLS_GROUPED.map((group) => (
                <div key={group.category} className="p-5 rounded-2xl bg-[#EAE6DE] space-y-3">
                  <h3 className="text-xs font-semibold text-[#585650]">{group.category}</h3>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="text-xs sm:text-sm font-medium text-[#111113]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
