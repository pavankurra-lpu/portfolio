import { motion } from 'framer-motion';
import { Compass, Layers, Hospital, Globe, Briefcase } from 'lucide-react';
import { ABOUT_DOMAINS } from '../data/portfolioData';

const DOMAIN_ICONS = [Compass, Hospital, Globe, Briefcase];

export function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400">
              <Layers className="w-3.5 h-3.5" />
              <span>// 01. About Me</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              Driven by curiosity, structured thinking, and practical implementation.
            </h2>
            <div className="space-y-4 text-[#9499A8] leading-relaxed text-sm sm:text-base">
              <p>
                I am a B.Tech Computer Science and Engineering graduate from Lovely Professional
                University (2023–2026) with a strong interest in software development and building
                practical web applications.
              </p>
              <p>
                Rather than limiting myself to theory, I enjoy taking real-world operational
                challenges—whether it&apos;s fragmented hospital records or highway toll
                workflows—and turning them into clean, interactive digital experiences.
              </p>
              <p>
                Every project I build is an opportunity to sharpen my engineering fundamentals,
                explore new tools, and ship solutions that are intuitive to use.
              </p>
            </div>
          </div>

          {/* Right Domain Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {ABOUT_DOMAINS.map((domain, idx) => {
              const Icon = DOMAIN_ICONS[idx % DOMAIN_ICONS.length];
              return (
                <div
                  key={domain.title}
                  className="group p-6 rounded-2xl bg-[#0D0F17] border border-white/8 hover:border-blue-500/35 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-2">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-[#9499A8] leading-relaxed">{domain.description}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
