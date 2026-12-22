import { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from '../components/MagneticButton';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0C0E14] text-[#F4F3EF] py-24 px-4 sm:px-8 border-t border-white/8"
    >
      <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
            Have an idea? Let&apos;s build something great
          </h2>
          <p className="text-base text-[#989AA6] max-w-lg leading-relaxed">
            Open to software development roles, internships, and client web projects. Feel free to
            reach out directly.
          </p>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="min-h-[48px] inline-flex items-center gap-2 px-7 rounded-full bg-[#F2643D] hover:bg-white text-[#06070B] text-sm font-semibold transition-colors"
              >
                <span>Email Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[#131620] hover:bg-white/10 border border-white/12 text-[#F4F3EF] text-sm font-medium transition-colors"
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

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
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
      </div>
    </section>
  );
}
