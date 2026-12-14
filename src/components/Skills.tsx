import { motion } from 'framer-motion';
import { Code2, Globe, BarChart3, Wrench, Cpu } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  languages: Code2,
  web: Globe,
  data: BarChart3,
  tools: Wrench,
} as const;

export function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/8">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-blue-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>// 03. Skills &amp; Technologies</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Technical Toolkit
          </h2>
          <p className="text-[#9499A8] text-sm sm:text-base">
            Languages, web technologies, data libraries, and platforms I use to build and ship projects.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ?? Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="p-6 sm:p-7 rounded-2xl bg-[#0D0F17] border border-white/8 hover:border-blue-500/35 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-[#9499A8]">{category.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-lg bg-[#131622] border border-white/10 hover:border-blue-400/50 hover:text-white text-xs sm:text-sm font-mono text-[#D1D5DB] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
