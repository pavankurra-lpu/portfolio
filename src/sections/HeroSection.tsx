import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import {
  SplitText,
  WordRotate,
  ShimmerButton,
  MovingBorderButton,
} from '@/components/effects/TextEffects';
import { useSupports3D } from '@/utils/deviceCapability';

const LiquidChromeHero = lazy(() =>
  import('@/components/chrome/LiquidChromeHero').then((m) => ({ default: m.LiquidChromeHero }))
);

export function HeroSection() {
  const supports3D = useSupports3D();
  const [mount3D, setMount3D] = useState(false);

  // Paint headline and buttons first, then lazy-load 3D
  useEffect(() => {
    const id = requestAnimationFrame(() => setMount3D(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#05070D] text-[#F3F5FA] pt-20 md:pt-28 pb-24 md:pb-16 px-4 sm:px-8 flex flex-col justify-between overflow-hidden">
      {/* Aceternity-style SVG Volumetric Spotlight */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute z-[1] mix-blend-screen -top-24 left-0 w-[120%] h-[85%] opacity-40"
        viewBox="0 0 1200 800"
        fill="none"
      >
        <defs>
          <radialGradient id="spotlight-grad" cx="50%" cy="0%" r="80%">
            <stop offset="0%" stopColor="#8FD3FF" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#101624" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#05070D" stopOpacity="0" />
          </radialGradient>
        </defs>
        <polygon points="200,0 1000,0 1200,800 0,800" fill="url(#spotlight-grad)" />
      </svg>

      {/* 3D Liquid Chrome Ribbon (Desktop) / Static Visual Fallback (Mobile/No-WebGL/Reduced Motion) */}
      {supports3D && mount3D ? (
        <Suspense fallback={<StaticHeroVisual />}>
          <LiquidChromeHero />
        </Suspense>
      ) : (
        <StaticHeroVisual />
      )}

      <div aria-hidden="true" className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-r from-[#05070D]/85 via-[#05070D]/30 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl w-full my-auto py-12 pointer-events-none">
        <div className="max-w-3xl space-y-7 pointer-events-auto">
          <p className="text-base font-medium text-[#8FD3FF]">{PERSONAL_INFO.name}</p>

          <SplitText
            text={PERSONAL_INFO.headline}
            as="h1"
            className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold leading-[1.06] text-[#F3F5FA]"
          />

          <div className="text-lg sm:text-xl text-[#8E97AD] flex flex-wrap items-center gap-2">
            <span>Crafting</span>
            <WordRotate
              words={['web apps', 'client storefronts', 'ML systems', 'simulations']}
              className="font-semibold"
            />
            <span>with clean architecture and interactive polish.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link to="/work" className="inline-block">
              <ShimmerButton className="min-h-[48px] px-7 text-sm">
                <span>See my work</span>
                <ArrowRight className="w-4 h-4" />
              </ShimmerButton>
            </Link>

            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <MovingBorderButton>
                <Download className="w-4 h-4" />
                <span>Download resume</span>
              </MovingBorderButton>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl w-full pt-6 flex items-center justify-between text-xs text-[#8E97AD]">
        <span>B.Tech CSE, Lovely Professional University</span>
        <span>{supports3D ? 'Click a panel to open the project' : 'Scroll to explore'}</span>
      </div>
    </section>
  );
}

function StaticHeroVisual() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-1/4 right-[-8%] w-[360px] h-[360px] rounded-full bg-[#8FD3FF]/10 blur-[110px]" />
      <div className="absolute bottom-1/4 left-[-8%] w-[320px] h-[320px] rounded-full bg-[#FFB224]/8 blur-[110px]" />
    </div>
  );
}
