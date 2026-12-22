import { LiquidWipe } from '@/components/LiquidWipe';
import { AboutSection } from '@/sections/AboutSection';
import { PERSONAL_INFO } from '@/data/portfolioData';

export function AboutPage() {
  return (
    <LiquidWipe title="About — Kurra Pavan" description={PERSONAL_INFO.description}>
      <div className="pt-16 min-h-screen"><AboutSection /></div>
    </LiquidWipe>
  );
}
