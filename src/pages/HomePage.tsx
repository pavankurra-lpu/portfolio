import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LiquidWipe } from '@/components/LiquidWipe';
import { PerspectiveCard } from '@/components/PerspectiveCard';
import { HeroSection } from '@/sections/HeroSection';
import { PERSONAL_INFO } from '@/data/portfolioData';

const TILES = [
  { to: '/work', title: 'Work', text: 'Storefronts, simulations and ML', glow: '#FFB224' },
  { to: '/about', title: 'About', text: 'Who I am and how I build', glow: '#4B3FD6' },
  { to: '/skills', title: 'Skills', text: 'Tools and where I used them', glow: '#8FD3FF' },
];

export function HomePage() {
  return (
    <LiquidWipe title="Kurra Pavan — Creative Developer & Software Engineer" description={PERSONAL_INFO.description}>
      <HeroSection />
      <section className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4 sm:px-8 py-28">
        {TILES.map((t, i) => (
          <motion.div
            key={t.to}
            initial={{ opacity: 0, y: 90, rotateX: 35 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1000 }}
          >
            <PerspectiveCard>
              <Link to={t.to} data-cursor="view" className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-xl">
                <span aria-hidden="true" className="mesh absolute inset-[-50%] opacity-50 group-hover:opacity-90 transition-opacity duration-500" style={{ background: `radial-gradient(circle at 35% 35%, ${t.glow}, transparent 45%)` }} />
                <span className="relative font-display text-6xl font-extrabold">{t.title}</span>
                <span className="relative mt-2 text-[#D9DEE8]">{t.text}</span>
              </Link>
            </PerspectiveCard>
          </motion.div>
        ))}
      </section>
    </LiquidWipe>
  );
}
