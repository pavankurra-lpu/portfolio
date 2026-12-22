import { LiquidWipe } from '@/components/LiquidWipe';
import { ContactSection } from '@/sections/ContactSection';

export function ContactPage() {
  return (
    <LiquidWipe
      title="Contact — Kurra Pavan"
      description="Reach out to Kurra Pavan via email, LinkedIn, or GitHub."
    >
      <div className="pt-16">
        <ContactSection />
      </div>
    </LiquidWipe>
  );
}
