import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('top');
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
          className="mx-auto max-w-5xl rounded-full bg-[#0C0E14]/75 backdrop-blur-xl border border-white/10 px-4 sm:px-6 h-13 flex items-center justify-between gap-4 pointer-events-auto shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
        >
          <a
            href="#top"
            className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#F4F3EF] hover:text-[#F2643D] transition-colors px-2"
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
                        layoutId="studio-nav-active"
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

          <div className="hidden md:flex items-center">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center px-3.5 rounded-full border border-white/10 hover:border-white/30 text-xs font-medium text-[#F4F3EF] transition-colors"
            >
              Resume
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
            transition={{ duration: 0.22 }}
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
