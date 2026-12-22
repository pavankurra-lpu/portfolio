import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TextGenerateEffect } from '@/components/effects/TextEffects';

export function AboutSection() {
  return (
    <section className="relative bg-[#05070D] text-[#F3F5FA] py-28 px-4 sm:px-8 overflow-hidden">
      {/* Slow Aurora Mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 20% 40%, rgba(143, 211, 255, 0.12), transparent 65%), radial-gradient(ellipse 60% 45% at 80% 60%, rgba(255, 178, 36, 0.08), transparent 65%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl space-y-10">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#8E97AD]">About</h2>

        <TextGenerateEffect
          words="I am a Computer Science student at Lovely Professional University who learns by building real products—turning highway simulations, hospital records, machine learning pipelines, and boutique storefronts into clean, dependable software."
          className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold leading-[1.22] text-[#F3F5FA] max-w-4xl"
        />

        <div>
          <Link
            to="/about"
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#FFB224] hover:text-[#F3F5FA] transition-colors"
          >
            <span>More about me</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
