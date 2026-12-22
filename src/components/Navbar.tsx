import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-8 pt-4 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-6xl rounded-full bg-[#0C0E14]/75 backdrop-blur-xl border border-white/10 px-4 sm:px-6 h-14 flex items-center justify-between gap-4 pointer-events-auto shadow-[0_16px_48px_rgba(0,0,0,0.45)]"
        >
          <a
            href="#top"
            className="min-h-[44px] inline-flex items-center gap-2.5 text-sm font-semibold text-[#F4F3EF] hover:text-[#F2643D] transition-colors px-2"
          >
            <span className="w-2 h-2 rounded-full bg-[#F2643D]" />
            <span>{PERSONAL_INFO.name}</span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {SECTIONS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`relative min-h-[40px] inline-flex items-center px-3.5 rounded-full text-sm transition-colors ${
                      isActive ? 'text-white font-medium' : 'text-[#989AA6] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="studio-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-white/10 border border-white/10 -z-10"
                      />
                    )}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center px-3 text-xs font-medium text-[#989AA6] hover:text-white transition-colors"
            >
              Resume
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 rounded-full bg-[#F2643D] hover:bg-white text-[#06070B] text-xs font-semibold transition-colors"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#F4F3EF]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 bg-[#06070B]/98 backdrop-blur-xl text-[#F4F3EF] flex flex-col justify-between px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="space-y-2">
              {SECTIONS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[52px] flex items-center px-4 rounded-2xl font-display text-3xl font-bold ${
                    activeId === item.id ? 'text-[#F2643D]' : 'text-[#F4F3EF]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="min-h-[52px] flex items-center px-4 rounded-2xl font-display text-2xl font-semibold text-[#989AA6]"
              >
                Resume (PDF)
              </a>
            </nav>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F2643D] text-[#06070B] text-sm font-bold"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
