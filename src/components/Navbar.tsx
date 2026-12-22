import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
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
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F5F0]/92 backdrop-blur-md border-b border-[#141413]/10'
          : 'bg-[#F7F5F0]'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-6xl px-4 sm:px-8 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#top"
          className="min-h-[44px] inline-flex items-center text-sm font-semibold text-[#141413] hover:text-[#C84B31] transition-colors"
        >
          {PERSONAL_INFO.name}
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {SECTIONS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative min-h-[44px] inline-flex items-center text-sm transition-colors ${
                    isActive
                      ? 'text-[#141413] font-medium'
                      : 'text-[#5E5C56] hover:text-[#141413]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-2 inset-x-0 h-[1.5px] bg-[#C84B31]" />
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
            className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#141413] hover:text-[#C84B31] transition-colors"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#141413]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F7F5F0] border-b border-[#141413]/10 px-4 pb-6 pt-2 space-y-1">
          {SECTIONS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className={`min-h-[44px] flex items-center px-3 rounded-lg text-base ${
                activeId === item.id
                  ? 'text-[#C84B31] font-medium'
                  : 'text-[#141413]'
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
            className="min-h-[44px] flex items-center px-3 text-base font-medium text-[#5E5C56]"
          >
            Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
