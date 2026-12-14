import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleMailtoSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before opening your email client.');
      return;
    }
    setError('');
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(`Hi Pavan,\n\n${message.trim()}\n\nBest,\n${name.trim()}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-[#0D0F17] border border-white/10 p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left: Headline & Direct Channels */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400">
              <Mail className="w-3.5 h-3.5" />
              <span>// 06. Contact</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Have an Idea? Let&apos;s Build Something Great.
            </h2>

            <p className="text-sm sm:text-base text-[#9499A8] leading-relaxed">
              I&apos;m open to entry-level software development roles, internships, and
              collaborative projects. Reach out directly via email or connect with me on LinkedIn
              and GitHub.
            </p>

            {/* Email Box with Copy */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#131622] border border-white/10">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#9499A8]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm sm:text-base font-medium text-white hover:text-blue-400 transition-colors break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-white transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-blue-400" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#131622] border border-white/10 hover:border-blue-500/40 text-sm text-white transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#9499A8]" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#131622] border border-white/10 hover:border-blue-500/40 text-sm text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-blue-400" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#9499A8]" />
              </a>
            </div>
          </div>

          {/* Right: Validated Mailto Message Composer */}
          <form
            onSubmit={handleMailtoSubmit}
            noValidate
            className="lg:col-span-6 p-6 rounded-2xl bg-[#131622] border border-white/8 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-white">Draft a Message</h3>
              <span className="font-mono text-[10px] text-[#9499A8]">Opens email client</span>
            </div>

            <div>
              <label htmlFor="contact-name" className="block text-xs font-mono text-[#9499A8] mb-1.5">
                Your Name *
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Johnson"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0F17] border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white placeholder:text-white/25"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono text-[#9499A8] mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project collaboration / Opportunity"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0F17] border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white placeholder:text-white/25"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono text-[#9499A8] mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your idea or role..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0D0F17] border border-white/10 focus:border-blue-500 focus:outline-none text-sm text-white placeholder:text-white/25 resize-none"
              />
            </div>

            {error && <p className="text-xs text-rose-400">{error}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold transition-colors shadow-[0_0_20px_rgba(59,130,246,0.25)]"
            >
              <Send className="w-4 h-4" />
              <span>Compose in Email App</span>
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
