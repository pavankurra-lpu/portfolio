import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SplitText } from '../components/SplitText';
import { MagneticButton } from '../components/MagneticButton';
import { useSupports3D } from '../utils/deviceCapability';

const CinematicHero3D = lazy(() =>
  import('../components/CinematicHero3D').then((m) => ({ default: m.CinematicHero3D }))
);

export function HeroSection() {
  const supports3D = useSupports3D();
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMount3D(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen bg-[#06070B] text-[#F4F3EF] pt-28 pb-16 px-4 sm:px-8 flex flex-col justify-between overflow-hidden"
    >
      {supports3D && mount3D ? (
        <Suspense fallback={<HeroFallbackGlow />}>
          <CinematicHero3D />
        </Suspense>
      ) : (
        <HeroFallbackGlow />
      )}

      <div className="relative z-10 mx-auto max-w-6xl w-full my-auto py-12">
        <motion.div
          initial={{ opacity: 0.99, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-7"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#131620]/80 backdrop-blur-md border border-white/10 text-xs text-[#989AA6]">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Available for Software Development Roles</span>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#F2643D]">{PERSONAL_INFO.name}</p>
            <SplitText
              text="Crafting Digital Experiences That Merge Code & Motion"
              as="h1"
              className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold leading-[1.06] text-[#F4F3EF]"
            />
          </div>

          <p className="text-base sm:text-lg text-[#989AA6] max-w-xl leading-relaxed">
            Computer Science student at Lovely Professional University (2023–2027), building client
            storefronts, interactive 3D web applications, and practical software.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <MagneticButton>
              <a
                href="#work"
                className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#F2643D] hover:bg-white text-[#06070B] text-sm font-semibold transition-colors"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#131620]/80 backdrop-blur-md hover:bg-white/10 border border-white/12 text-[#F4F3EF] text-sm font-medium transition-colors"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl w-full pt-8 flex items-center justify-between text-xs text-[#989AA6]">
        <span>Interactive 3D Studio</span>
        <a href="#work" className="hover:text-white transition-colors">
          Scroll to explore
        </a>
      </div>
    </section>
  );
}

function HeroFallbackGlow() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-24 right-[-10%] w-[420px] h-[420px] rounded-full bg-[#F2643D]/14 blur-[120px]" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[380px] h-[380px] rounded-full bg-[#6E8BFF]/12 blur-[120px]" />
    </div>
  );
}
