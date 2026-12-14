import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, ChevronRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

type TabKey = 'profile.ts' | 'projects.json' | 'stack.sh';

export function Hero() {
  const [activeTab, setActiveTab] = useState<TabKey>('profile.ts');

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="absolute inset-0 bg-grid-architectural opacity-80 pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-[480px] h-[480px] rounded-full bg-blue-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-[420px] h-[420px] rounded-full bg-violet-500/10 blur-[130px] pointer-events-none" />

      <div className="relative mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Identity & Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Status Indicator */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#131622] border border-white/10 text-xs font-mono text-[#9499A8]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>Open to Software Development Opportunities</span>
          </div>

          {/* Name & Positioning */}
          <div className="space-y-2">
            <p className="font-mono text-sm sm:text-base text-blue-400 tracking-wide">
              {PERSONAL_INFO.name} — {PERSONAL_INFO.role}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              Building Digital Experiences That{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
                Solve Real Problems.
              </span>
            </h1>
          </div>

          {/* Supporting Introduction */}
          <p className="text-base sm:text-lg text-[#9499A8] leading-relaxed max-w-2xl">
            {PERSONAL_INFO.heroIntro}
          </p>

          {/* CTAs + Socials */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-500 hover:bg-blue-400 text-white font-semibold text-sm transition-all shadow-[0_0_24px_rgba(59,130,246,0.35)]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#131622] hover:bg-[#1A1E2E] border border-white/12 hover:border-white/25 text-white font-medium text-sm transition-all"
            >
              <span>Let&apos;s Connect</span>
            </a>

            <div className="flex items-center gap-2.5 pl-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kurra Pavan on GitHub"
                className="p-2.5 rounded-full bg-[#131622] border border-white/10 text-[#9499A8] hover:text-white hover:border-blue-500/40 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kurra Pavan on LinkedIn"
                className="p-2.5 rounded-full bg-[#131622] border border-white/10 text-[#9499A8] hover:text-white hover:border-blue-500/40 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Education Metadata Strip */}
          <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#9499A8] border-t border-white/8">
            <span>B.Tech CSE • Lovely Professional University (2023–2026)</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span>4 Live Deployed Projects</span>
          </div>
        </motion.div>

        {/* Right Column: Interactive Developer Code Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl bg-[#0D0F17] border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.6)] overflow-hidden">
            {/* Window Top Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#131622] border-b border-white/8">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#9499A8]">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                <span>pavan-workspace</span>
              </div>
              <div className="w-10" />
            </div>

            {/* File Tabs */}
            <div className="flex border-b border-white/8 bg-[#0A0C12] px-2 pt-2 gap-1">
              {(['profile.ts', 'projects.json', 'stack.sh'] as TabKey[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 text-xs font-mono rounded-t-lg transition-colors ${
                    activeTab === tab
                      ? 'bg-[#0D0F17] text-blue-400 border-t border-x border-white/10'
                      : 'text-[#9499A8] hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Code Content */}
            <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed min-h-[280px] text-[#D1D5DB] overflow-x-auto">
              {activeTab === 'profile.ts' && (
                <pre className="space-y-1">
                  <code>
                    <span className="text-violet-400">const</span>{' '}
                    <span className="text-blue-400">developer</span> = {'{\n'}
                    {'  '}name: <span className="text-emerald-400">&quot;Kurra Pavan&quot;</span>,{'\n'}
                    {'  '}degree: <span className="text-emerald-400">&quot;B.Tech CSE (2023–2026)&quot;</span>,{'\n'}
                    {'  '}university: <span className="text-emerald-400">&quot;Lovely Professional University&quot;</span>,{'\n'}
                    {'  '}focus: [{'\n'}
                    {'    '}<span className="text-emerald-400">&quot;Web Applications&quot;</span>,{'\n'}
                    {'    '}<span className="text-emerald-400">&quot;Interactive UI Systems&quot;</span>,{'\n'}
                    {'    '}<span className="text-emerald-400">&quot;Practical Problem Solving&quot;</span>{'\n'}
                    {'  '}],{'\n'}
                    {'  '}mindset: <span className="text-emerald-400">&quot;Build, iterate, and learn&quot;</span>{'\n'}
                    {'};'}
                  </code>
                </pre>
              )}

              {activeTab === 'projects.json' && (
                <pre className="space-y-1">
                  <code>
                    {'{\n'}
                    {'  '}<span className="text-blue-400">&quot;deployed&quot;</span>: [{'\n'}
                    {'    '}<span className="text-emerald-400">&quot;SNHOP — Highway Operations Sim&quot;</span>,{'\n'}
                    {'    '}<span className="text-emerald-400">&quot;AYUVA Health — OPD &amp; Records&quot;</span>,{'\n'}
                    {'    '}<span className="text-emerald-400">&quot;Ekadanta Digital Solutions&quot;</span>,{'\n'}
                    {'    '}<span className="text-amber-400">&quot;Aura HR — In Progress&quot;</span>{'\n'}
                    {'  '}],{'\n'}
                    {'  '}<span className="text-blue-400">&quot;hosting&quot;</span>:{' '}
                    <span className="text-emerald-400">&quot;Vercel&quot;</span>{'\n'}
                    {'}'}
                  </code>
                </pre>
              )}

              {activeTab === 'stack.sh' && (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-blue-400">
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span>cat skills.txt</span>
                  </div>
                  <div className="pl-4 text-[#9499A8] space-y-1.5">
                    <p>
                      <span className="text-white">languages:</span> Python, C, JavaScript
                    </p>
                    <p>
                      <span className="text-white">web:</span> HTML, CSS, Node.js, Express.js
                    </p>
                    <p>
                      <span className="text-white">data:</span> Pandas, NumPy, Matplotlib, Scikit-learn
                    </p>
                    <p>
                      <span className="text-white">tools:</span> Git, GitHub, VS Code, Colab, Vercel
                    </p>
                  </div>
                  <div className="pt-2 flex items-center gap-2 text-emerald-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Ready to collaborate.</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
