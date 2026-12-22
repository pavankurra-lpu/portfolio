import { lazy, Suspense, useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { MagneticButton } from '../components/MagneticButton';
import { useSupports3D } from '../utils/deviceCapability';

const Contact3DObject = lazy(() =>
  import('../components/Contact3DObject').then((m) => ({ default: m.Contact3DObject }))
);

export function ContactPage() {
  const supports3D = useSupports3D();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <PageTransition
      title="Contact — Kurra Pavan"
      description="Get in touch with Kurra Pavan via email, LinkedIn, or GitHub."
      curtainColor="#FF6A3D"
    >
      <div className="bg-[#FF6A3D] text-[#0B0D17] min-h-[88vh] pt-32 pb-24 px-4 sm:px-8 flex items-center">
        <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <TextReveal
              text="Let's Create Something Meaningful"
              as="h1"
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.04]"
            />
            <p className="text-base sm:text-xl text-[#0B0D17]/85 max-w-xl leading-relaxed">
              Open to software development roles, internships, and client storefront builds. Reach
              out directly through email, LinkedIn, or GitHub.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#0B0D17] hover:bg-[#F5F3EE] text-[#F5F3EE] hover:text-[#0B0D17] text-sm font-bold transition-colors"
                >
                  <span>Email me</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#F5F3EE] hover:bg-[#0B0D17] text-[#0B0D17] hover:text-[#F5F3EE] text-sm font-bold transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{PERSONAL_INFO.email}</span>
                    </>
                  )}
                </button>
              </MagneticButton>
            </div>

            <div className="flex flex-wrap gap-6 pt-2 text-sm font-bold">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1 hover:underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1 hover:underline"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 h-[280px] sm:h-[380px]">
            {supports3D ? (
              <Suspense fallback={null}>
                <Contact3DObject />
              </Suspense>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-[#0B0D17] text-[#F5F3EE] flex items-center justify-center font-display text-5xl font-extrabold">
                  KP
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
