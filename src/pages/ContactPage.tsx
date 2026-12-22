import { useState } from 'react';
import { Copy, Check, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { StrataWipe } from '@/components/StrataWipe';
import { GithubIcon, LinkedinIcon } from '@/components/SocialIcons';
import { ChipStage } from '@/components/three/ChipStage';

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <StrataWipe
      title="Contact — Kurra Pavan"
      description="Contact Kurra Pavan via email, LinkedIn, or GitHub."
    >
      <div className="pt-24 md:pt-20 pb-24 px-4 sm:px-8 min-h-[75vh] flex items-center">
        <div className="mx-auto max-w-6xl w-full grid grid-cols-12 gap-y-10 lg:gap-x-10 items-center contour-backdrop">
          <div className="col-span-12 lg:col-span-8 space-y-10">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[var(--ink)]">
              Contact
            </h1>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="block font-display text-2xl sm:text-5xl font-semibold text-[var(--ochre)] hover:text-[var(--ink)] transition-colors break-words"
            >
              {PERSONAL_INFO.email}
            </a>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-sm font-semibold transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied to clipboard' : 'Copy email'}</span>
              </button>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full border border-[var(--rule)] hover:border-[var(--ink)] text-sm font-medium text-[var(--ink)] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center gap-2 px-6 rounded-full border border-[var(--rule)] hover:border-[var(--ink)] text-sm font-medium text-[var(--ink)] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 flex justify-center">
            <ChipStage
              mode="contact"
              cheering={copied}
              label={copied ? 'Email copied!' : 'Wave hello'}
              className="w-56 h-56"
            />
          </div>
        </div>
      </div>
    </StrataWipe>
  );
}
