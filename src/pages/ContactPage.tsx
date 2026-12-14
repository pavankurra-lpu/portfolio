import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, ArrowUpRight, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PageTransition } from '../components/PageTransition';
import { TextReveal } from '../components/TextReveal';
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
      <div className="bg-[#F4F2ED] bg-grid-paper bg-grain min-h-[85vh] pt-32 pb-24 px-4 sm:px-8 flex items-center">
        <div className="mx-auto max-w-6xl w-full space-y-14">
          <div className="max-w-4xl space-y-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
              // Contact
            </span>
            <TextReveal
              text="Let's Create Something Meaningful."
              as="h1"
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#0C0C0E] leading-[1.03]"
            />
            <p className="text-base sm:text-xl text-[#5A5852] max-w-2xl leading-relaxed">
              Open to software development roles, internships, and meaningful product
              collaborations. Reach out directly through any of the channels below.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid md:grid-cols-12 gap-6"
          >
            {/* Primary Email Card */}
            <div className="md:col-span-6 p-7 sm:p-9 rounded-3xl bg-[#0C0C0E] text-[#F4F2ED] flex flex-col justify-between gap-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF4D29]">
                  Direct Email
                </span>
                <Mail className="w-5 h-5 text-[#FF4D29]" />
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="block font-display text-lg sm:text-xl lg:text-2xl font-bold break-words hover:text-[#FF4D29] transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF4D29] hover:bg-[#e53e1c] text-white text-xs font-semibold transition-colors"
                  >
                    <span>Send Email</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:border-white text-xs font-mono transition-colors"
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
                </div>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="md:col-span-3 p-7 rounded-3xl bg-[#EAE6DE] border border-[#0C0C0E]/12 hover:border-[#FF4D29] transition-colors flex flex-col justify-between gap-8 group"
            >
              <div className="flex items-center justify-between">
                <LinkedinIcon className="w-6 h-6 text-[#0C0C0E]" />
                <ArrowUpRight className="w-5 h-5 text-[#5A5852] group-hover:text-[#FF4D29] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div>
                <p className="font-mono text-xs text-[#5A5852] uppercase">Professional</p>
                <p className="font-display text-2xl font-bold text-[#0C0C0E] mt-1">LinkedIn</p>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="md:col-span-3 p-7 rounded-3xl bg-[#EAE6DE] border border-[#0C0C0E]/12 hover:border-[#FF4D29] transition-colors flex flex-col justify-between gap-8 group"
            >
              <div className="flex items-center justify-between">
                <GithubIcon className="w-6 h-6 text-[#0C0C0E]" />
                <ArrowUpRight className="w-5 h-5 text-[#5A5852] group-hover:text-[#FF4D29] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div>
                <p className="font-mono text-xs text-[#5A5852] uppercase">Code &amp; Repos</p>
                <p className="font-display text-2xl font-bold text-[#0C0C0E] mt-1">GitHub</p>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
