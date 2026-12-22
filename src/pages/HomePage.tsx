import { LiquidWipe } from '@/components/LiquidWipe';
import { HeroSection } from '@/sections/HeroSection';
import { AboutSection } from '@/sections/AboutSection';
import { SnhopStorySection } from '@/sections/SnhopStorySection';
import { ProjectGallerySection } from '@/sections/ProjectGallerySection';
import { ClientStorefrontsSection } from '@/sections/ClientStorefrontsSection';
import { SkillsConstellationSection } from '@/sections/SkillsConstellationSection';
import { TimelineSection } from '@/sections/TimelineSection';
import { ContactSection } from '@/sections/ContactSection';
import { PERSONAL_INFO } from '@/data/portfolioData';

export function HomePage() {
  return (
    <LiquidWipe
      title="Kurra Pavan — Creative Developer & Software Engineer"
      description={PERSONAL_INFO.description}
    >
      <HeroSection />
      <AboutSection />
      <SnhopStorySection />
      <ProjectGallerySection />
      <ClientStorefrontsSection />
      <SkillsConstellationSection />
      <TimelineSection />
      <ContactSection />
    </LiquidWipe>
  );
}
