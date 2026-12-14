import { motion } from 'framer-motion';
import { Briefcase, Calendar, Check } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400">
              <Briefcase className="w-3.5 h-3.5" />
              <span>// 04. Experience</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Industry Exposure
            </h2>
            <p className="text-sm text-[#9499A8] leading-relaxed">
              Practical communication, outreach, and client-facing experience alongside my software development focus.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0D0F17] border border-white/10 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/8 pb-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {EXPERIENCE.role}
                  </h3>
                  <p className="text-blue-400 font-medium text-sm mt-0.5">{EXPERIENCE.company}</p>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#131622] border border-white/10 text-xs font-mono text-[#9499A8]">
                  <Calendar className="w-3.5 h-3.5 text-blue-400" />
                  <span>{EXPERIENCE.period}</span>
                </div>
              </div>

              <ul className="space-y-2.5">
                {EXPERIENCE.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#D1D5DB]">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
