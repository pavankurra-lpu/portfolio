import { useState } from 'react';
import { Copy, Check, ArrowUpRight, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
import { MagneticButton } from '../components/MagneticButton';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export function ContactPage() {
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
      <div className="bg-[#F4F2ED] min-h-[85vh] pt-32 pb-24 px-4 sm:px-8 flex items-center">
        <div className="mx-auto max-w-6xl w-full space-y-14">
          <div className="max-w-4xl space-y-5">
            <TextReveal
              text="Let's Create Something Meaningful"
              as="h1"
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#111113] leading-[1.04]"
            />
            <p className="text-base sm:text-xl text-[#585650] max-w-2xl leading-relaxed">
              Open to software development roles, internships, and client web projects. Reach out
              directly through any of the channels below.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-6">
            <div className="md:col-span-6 p-7 sm:p-9 rounded-3xl bg-[#111113] text-[#F4F2ED] flex flex-col justify-between gap-8">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#FF4D29]">Direct Email</span>
                <Mail className="w-5 h-5 text-[#FF4D29]" />
              </div>

              <div className="space-y-5">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="block font-display text-lg sm:text-xl lg:text-2xl font-bold break-words hover:text-[#FF4D29] transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
                <div className="flex flex-wrap gap-3">
                  <MagneticButton>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF4D29] hover:bg-[#e53e1c] text-white text-xs font-semibold transition-colors"
                    >
                      <span>Send Email</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </MagneticButton>
                  <MagneticButton>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 hover:border-white text-xs font-medium transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </div>
              </div>
            </div>

            <MagneticButton className="md:col-span-3 block">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full p-7 rounded-3xl bg-[#EAE6DE] hover:bg-[#111113] hover:text-[#F4F2ED] transition-colors flex flex-col justify-between gap-8 group"
              >
                <div className="flex items-center justify-between">
                  <LinkedinIcon className="w-6 h-6" />
                  <ArrowUpRight className="w-5 h-5 group-hover:text-[#FF4D29] transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-[#585650] group-hover:text-[#A19E96]">Professional</p>
                  <p className="font-display text-2xl font-bold mt-1">LinkedIn</p>
                </div>
              </a>
            </MagneticButton>

            <MagneticButton className="md:col-span-3 block">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="h-full p-7 rounded-3xl bg-[#EAE6DE] hover:bg-[#111113] hover:text-[#F4F2ED] transition-colors flex flex-col justify-between gap-8 group"
              >
                <div className="flex items-center justify-between">
                  <GithubIcon className="w-6 h-6" />
                  <ArrowUpRight className="w-5 h-5 group-hover:text-[#FF4D29] transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-[#585650] group-hover:text-[#A19E96]">Code &amp; Repos</p>
                  <p className="font-display text-2xl font-bold mt-1">GitHub</p>
                </div>
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
