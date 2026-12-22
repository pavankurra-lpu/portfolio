import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CERTIFICATIONS, TIMELINE_ENTRIES } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function SpotlightCard({
  title,
  issuer,
  date,
}: {
  title: string;
  issuer: string;
  date: string;
}) {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }}
      style={{
        background: `radial-gradient(240px circle at ${pos.x}% ${pos.y}%, rgba(143, 211, 255, 0.14), transparent 70%), #101624`,
      }}
      className="rounded-2xl border border-[#D9DEE8]/12 p-6 flex flex-col justify-between gap-4 transition-colors hover:border-[#FFB224]/40"
    >
      <span className="text-xs font-medium text-[#8FD3FF]">{date}</span>
      <div className="space-y-1">
        <h3 className="font-display text-base sm:text-lg font-bold text-[#F3F5FA] leading-snug">
          {title}
        </h3>
        <p className="text-xs font-semibold text-[#FFB224]">{issuer}</p>
      </div>
    </div>
  );
}

export function TimelineSection() {
  const beamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (beamRef.current) {
          gsap.fromTo(
            beamRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: beamRef.current,
                start: 'top 78%',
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
    <section className="bg-[#05070D] text-[#F3F5FA] py-24 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-20">
        {/* Aceternity Tracing Beam Timeline */}
        <div className="space-y-10">
          <h2 className="font-display text-3xl sm:text-5xl font-bold">
            Experience &amp; Education
          </h2>

          <div className="relative pl-8 space-y-8">
            <div className="absolute left-2 top-2 bottom-2 w-[2px] bg-[#101624]" />
            <div
              ref={beamRef}
              style={{ transformOrigin: 'top center' }}
              className="absolute left-2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#FFB224] via-[#8FD3FF] to-[#FFB224]"
            />

            {TIMELINE_ENTRIES.map((entry, idx) => (
              <div key={`${entry.title}-${idx}`} className="relative">
                <span
                  className={`absolute -left-[29px] top-2.5 w-3 h-3 rounded-full border-2 border-[#05070D] ${
                    idx === 0 ? 'bg-[#FFB224]' : 'bg-[#8FD3FF]'
                  }`}
                />
                <div className="rounded-2xl bg-[#101624] border border-[#D9DEE8]/10 p-6 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#FFB224]">{entry.period}</span>
                    <span className="text-[#8E97AD]">{entry.type}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F3F5FA]">{entry.title}</h3>
                  <p className="text-sm font-medium text-[#D9DEE8]">{entry.org}</p>
                  <p className="text-sm text-[#8E97AD] leading-relaxed">{entry.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* React Bits Spotlight Cards for Certificates */}
        <div className="space-y-8">
          <h2 className="font-display text-2xl sm:text-4xl font-bold">Certifications</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <SpotlightCard
                key={cert.title}
                title={cert.title}
                issuer={cert.issuer}
                date={cert.date}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
