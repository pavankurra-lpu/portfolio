import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { SplitText } from '../components/SplitText';
import { MagneticButton } from '../components/MagneticButton';
import { useSupports3D } from '../utils/deviceCapability';

const AtelierHero3D = lazy(() =>
  import('../components/AtelierHero3D').then((m) => ({ default: m.AtelierHero3D }))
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
      className="relative min-h-screen bg-[#070709] text-[#F2EFE9] pt-28 pb-14 px-4 sm:px-8 flex flex-col justify-between overflow-hidden"
    >
      {supports3D && mount3D ? (
        <Suspense fallback={<HeroFallbackAtmosphere />}>
          <AtelierHero3D />
        </Suspense>
      ) : (
        <HeroFallbackAtmosphere />
      )}

      <div className="relative z-10 mx-auto max-w-6xl w-full my-auto py-12">
        <motion.div
          initial={{ opacity: 0.99, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-8"
        >
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#8C8A84]">
            <span className="inline-flex items-center gap-2 text-[#F2EFE9]">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Available for Software Roles
            </span>
            <span className="text-white/20">/</span>
            <span>B.Tech CSE, LPU (2023–2027)</span>
          </div>

          <div className="space-y-3">
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#E8522E]">
              {PERSONAL_INFO.name} — The Digital Atelier
            </p>
            <SplitText
              text="Engineering Digital Products With Architectural Precision"
              as="h1"
              className="font-display text-[2.05rem] sm:text-5xl lg:text-[3.9rem] font-extrabold leading-[1.06] text-[#F2EFE9]"
            />
          </div>

          <p className="text-base sm:text-lg text-[#8C8A84] max-w-xl leading-relaxed">
            Creative developer building client storefronts, interactive 3D web experiences, and
            practical software applications.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <MagneticButton>
              <a
                href="#work"
                className="min-h-[48px] inline-flex items-center gap-2.5 px-7 bg-[#E8522E] hover:bg-[#F2EFE9] text-[#070709] text-sm font-semibold transition-colors"
              >
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                className="min-h-[48px] inline-flex items-center gap-2 px-7 border border-white/20 hover:border-[#F2EFE9] bg-[#070709]/60 backdrop-blur-sm text-[#F2EFE9] text-sm font-medium transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl w-full pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#8C8A84]">
        <span>Creative Frontend &amp; 3D Studio</span>
        <a href="#work" className="hover:text-[#F2EFE9] transition-colors">
          Scroll to explore
        </a>
      </div>
    </section>
  );
}

function HeroFallbackAtmosphere() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute -top-24 right-[-10%] w-[420px] h-[420px] rounded-full bg-[#E8522E]/14 blur-[120px]" />
      <div className="absolute bottom-[-15%] left-[-10%] w-[360px] h-[360px] rounded-full bg-slate-500/10 blur-[120px]" />
    </div>
  );
}
