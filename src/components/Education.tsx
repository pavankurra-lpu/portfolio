import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { EDUCATION, CERTIFICATIONS } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/8">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>// 05. Education &amp; Certifications</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Academic Foundation &amp; Credentials
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#9499A8]">Education</h3>
            <div className="relative pl-6 border-l border-white/12 space-y-8">
              {EDUCATION.map((item, idx) => (
                <div key={item.degree} className="relative">
                  <span
                    className={`absolute -left-[29px] top-1.5 w-3 h-3 rounded-full border-2 border-[#07080D] ${
                      idx === 0 ? 'bg-blue-500 shadow-[0_0_10px_#3B82F6]' : 'bg-white/30'
                    }`}
                  />
                  <div className="p-5 rounded-2xl bg-[#0D0F17] border border-white/8 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base sm:text-lg font-semibold text-white">
                        {item.degree}
                      </h4>
                      {item.period && (
                        <span className="font-mono text-xs text-blue-400">{item.period}</span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-[#D1D5DB]">{item.institution}</p>
                    <p className="text-xs sm:text-sm text-[#9499A8] leading-relaxed pt-1">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Grid */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#9499A8]">
              Certifications
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="p-5 rounded-2xl bg-[#0D0F17] border border-white/8 hover:border-blue-500/35 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                      <Award className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#131622] text-[#9499A8] border border-white/8">
                      {cert.category}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display text-sm font-semibold text-white leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-mono text-blue-400">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
