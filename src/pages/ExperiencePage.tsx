import { LiquidWipe } from '@/components/LiquidWipe';
import { TimelineSection } from '@/sections/TimelineSection';

export function ExperiencePage() {
  return (
    <LiquidWipe
      title="Experience & Certificates — Kurra Pavan"
      description="Internships, Lovely Infotech summer training, Lovely Professional University Computer Science studies, NSS volunteering, and certifications."
    >
      <div className="pt-16">
        <TimelineSection />
      </div>
    </LiquidWipe>
  );
}
