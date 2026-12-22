import { LiquidWipe } from '@/components/LiquidWipe';
import { AboutSection } from '@/sections/AboutSection';
import { SkillsConstellationSection } from '@/sections/SkillsConstellationSection';
import { PERSONAL_INFO } from '@/data/portfolioData';

export function AboutPage() {
  return (
    <LiquidWipe
      title="About — Kurra Pavan"
      description={PERSONAL_INFO.description}
    >
      <div className="pt-16">
        <AboutSection />
        <SkillsConstellationSection />
      </div>
    </LiquidWipe>
  );
}
