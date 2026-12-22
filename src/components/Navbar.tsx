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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });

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

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#070709]/85 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-6xl px-4 sm:px-8 h-16 flex items-center justify-between gap-4"
        >
          <a
            href="#top"
            className="min-h-[44px] inline-flex items-center gap-2.5 text-sm font-semibold text-[#F2EFE9] hover:text-[#E8522E] transition-colors"
          >
            <span className="w-1.5 h-1.5 bg-[#E8522E]" />
            <span>{PERSONAL_INFO.name}</span>
          </a>

          <ul className="hidden md:flex items-center gap-7">
            {SECTIONS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`relative min-h-[44px] inline-flex items-center text-sm transition-colors ${
                      isActive ? 'text-[#F2EFE9] font-medium' : 'text-[#8C8A84] hover:text-[#F2EFE9]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="atelier-nav-line"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute bottom-2 inset-x-0 h-[1.5px] bg-[#E8522E]"
                      />
                    )}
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
              className="min-h-[40px] inline-flex items-center px-4 border border-white/15 hover:border-[#E8522E] text-xs font-mono text-[#F2EFE9] hover:text-[#E8522E] transition-colors"
            >
              Resume
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#F2EFE9]"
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
            className="fixed inset-0 z-30 bg-[#070709]/98 backdrop-blur-xl text-[#F2EFE9] flex flex-col justify-between px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="space-y-3">
              {SECTIONS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[52px] flex items-center border-b border-white/8 font-display text-3xl font-bold ${
                    activeId === item.id ? 'text-[#E8522E]' : 'text-[#F2EFE9]'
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
                className="min-h-[52px] flex items-center font-editorial italic text-3xl text-[#8C8A84]"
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
