import { lazy, Suspense, useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { MagneticButton } from '../components/MagneticButton';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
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
    >
      <div className="bg-[#07080A] text-[#F4F5F7] min-h-[88vh] pt-32 pb-24 px-4 sm:px-8 flex items-center">
        <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <TextReveal
              text="Have an idea? Let's build something great"
              as="h1"
              className="font-display text-4xl sm:text-6xl font-bold leading-[1.08]"
            />
            <p className="text-base sm:text-xl text-[#9CA3AF] max-w-xl leading-relaxed">
              Open to software development roles, internships, and client storefront builds. Reach
              out directly through email, LinkedIn, or GitHub.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#F2643D] hover:bg-white text-[#07080A] text-sm font-semibold transition-colors"
                >
                  <span>Email Me</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#161922] hover:bg-white/10 border border-white/12 text-[#F4F5F7] text-sm font-medium transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#F2643D]" />
                      <span>{PERSONAL_INFO.email}</span>
                    </>
                  )}
                </button>
              </MagneticButton>
            </div>

            <div className="flex flex-wrap gap-6 pt-2 text-sm font-medium">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-[#D1D5DB] hover:text-[#F2643D] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 text-[#D1D5DB] hover:text-[#F2643D] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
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
                <div className="w-44 h-44 rounded-full bg-[#161922] border border-white/10 flex items-center justify-center font-display text-4xl font-bold text-[#F2643D]">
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
