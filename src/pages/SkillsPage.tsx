import { LiquidWipe } from '@/components/LiquidWipe';
import { SkillsConstellationSection } from '@/sections/SkillsConstellationSection';

export function SkillsPage() {
  return (
    <LiquidWipe title="Skills — Kurra Pavan" description="Skills and tools used by Kurra Pavan.">
      <div className="pt-16 min-h-screen"><SkillsConstellationSection /></div>
    </LiquidWipe>
  );
}
