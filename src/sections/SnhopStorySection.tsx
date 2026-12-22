import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, AlertTriangle } from 'lucide-react';
import { PROJECTS } from '@/data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    key: 'problem',
    heading: 'The Problem',
    body: 'Highway travellers and operations teams interact with fragmented touchpoints—toll estimation, route navigation, plaza identification, emergency SOS, and corridor monitoring typically live in disconnected interfaces.',
  },
  {
    key: 'solution',
    heading: 'The Solution',
    body: 'SNHOP unifies both sides of the highway ecosystem in one gateway: a Traveller Portal for route toll estimation and FASTag wallet simulation, and an Operations Control interface for alerts and SOS dispatch.',
  },
  {
    key: 'live',
    heading: 'Live Demo',
    body: 'Explore the deployed simulation directly on Vercel or inspect the full engineering breakdown in the SNHOP case study.',
  },
];

export function SnhopStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const snhop = PROJECTS.find((p) => p.slug === 'snhop')!;

  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        if (!sectionRef.current) return;
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            setActiveStep(p < 0.34 ? 0 : p < 0.68 ? 1 : 2);
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-[#101624] text-[#F3F5FA] py-20 px-4 sm:px-8 flex items-center"
    >
      <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-10 items-center">
        {/* Left: 3-Step Story + Animated Beam Diagram */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            {snhop.title}
          </h2>

          <div className="flex items-center gap-2">
            {STEPS.map((st, idx) => (
              <button
                key={st.key}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`min-h-[36px] px-3.5 rounded-full text-xs font-semibold transition-colors ${
                  activeStep === idx
                    ? 'bg-[#FFB224] text-[#05070D]'
                    : 'bg-[#05070D] text-[#8E97AD] hover:text-[#F3F5FA]'
                }`}
              >
                {st.heading}
              </button>
            ))}
          </div>

          <div className="space-y-2 min-h-[110px]">
            <h3 className="font-display text-xl font-semibold text-[#8FD3FF]">
              {STEPS[activeStep].heading}
            </h3>
            <p className="text-base text-[#8E97AD] leading-relaxed">{STEPS[activeStep].body}</p>
          </div>

          {/* Animated Beam linking Traveller Portal <-> Operations Control */}
          <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#05070D] border border-[#D9DEE8]/10">
            <span className="text-xs font-semibold text-[#F3F5FA]">Traveller Portal</span>
            <div className="relative flex-1 h-[2px] bg-[#1A2236] overflow-hidden">
              <div className="absolute inset-y-0 w-1/2 animate-marquee bg-gradient-to-r from-transparent via-[#FFB224] to-[#8FD3FF]" />
            </div>
            <span className="text-xs font-semibold text-[#8FD3FF]">Operations Control</span>
          </div>

          {snhop.disclaimer && (
            <div className="flex items-start gap-2.5 text-xs text-[#8E97AD]">
              <AlertTriangle className="w-4 h-4 text-[#FFB224] shrink-0 mt-0.5" />
              <p>{snhop.disclaimer}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/work/snhop"
              className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full bg-[#FFB224] hover:bg-[#F3F5FA] text-[#05070D] text-sm font-semibold transition-colors"
            >
              <span>Read Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            {snhop.liveUrl && (
              <a
                href={snhop.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-full border border-[#D9DEE8]/20 hover:border-[#8FD3FF] text-sm font-medium text-[#F3F5FA] transition-colors"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Right: Screen Frame with Border Beam */}
        <div className="lg:col-span-7">
          <div className="relative p-[2px] rounded-2xl overflow-hidden bg-[#1A2236]">
            <div
              aria-hidden="true"
              className="absolute inset-[-100%] animate-[spin_7s_linear_infinite] bg-[conic-gradient(from_0deg,transparent_0%,#FFB224_15%,#8FD3FF_30%,transparent_45%)]"
            />
            <div className="relative rounded-[14px] overflow-hidden bg-[#05070D]">
              <img
                src={snhop.desktopImage}
                alt={snhop.title}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
