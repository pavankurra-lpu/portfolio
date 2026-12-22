import { useState } from 'react';
import { ArrowUpRight, Copy, Check, FileText } from 'lucide-react';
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
      className="bg-[#070709] text-[#F2EFE9] py-28 px-4 sm:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="max-w-4xl space-y-4">
          <p className="font-editorial italic text-2xl sm:text-3xl text-[#E8522E]">
            Start a Conversation
          </p>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.03]">
            Have an idea? Let&apos;s build something enduring
          </h2>
          <p className="text-base sm:text-lg text-[#8C8A84] max-w-xl leading-relaxed pt-2">
            Open to software engineering roles, internships, and client storefront collaborations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <MagneticButton>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="min-h-[48px] inline-flex items-center gap-2 px-7 bg-[#E8522E] hover:bg-[#F2EFE9] text-[#070709] text-sm font-semibold transition-colors"
            >
              <span>Email Me</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </MagneticButton>

          <MagneticButton>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="min-h-[48px] inline-flex items-center gap-2 px-6 border border-white/20 hover:border-[#F2EFE9] text-[#F2EFE9] text-sm font-mono transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#E8522E]" />
                  <span>{PERSONAL_INFO.email}</span>
                </>
              )}
            </button>
          </MagneticButton>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center gap-8 text-sm font-medium">
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 text-[#F2EFE9] hover:text-[#E8522E] transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 text-[#F2EFE9] hover:text-[#E8522E] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 text-[#F2EFE9] hover:text-[#E8522E] transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Resume (PDF)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
