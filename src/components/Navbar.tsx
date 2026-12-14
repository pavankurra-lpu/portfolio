import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-5xl border transition-all duration-300 pointer-events-auto ${
          mobileOpen ? 'rounded-2xl bg-[#0D0F17]/95 backdrop-blur-xl border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.6)]' : 'rounded-full'
        } ${
          scrolled
            ? 'bg-[#0D0F17]/85 backdrop-blur-xl border-white/12 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-[#0D0F17]/60 backdrop-blur-md border-white/8'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 gap-2">
          <a
            href="#top"
            className="font-mono text-sm font-semibold tracking-wider text-white hover:text-blue-400 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_#3B82F6]" />
            <span>{PERSONAL_INFO.shortMark}</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-sm text-[#9499A8] hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#9499A8] hover:text-white border border-white/10 hover:border-white/20 transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500 hover:bg-blue-400 text-white transition-colors shadow-[0_0_20px_rgba(59,130,246,0.3)] whitespace-nowrap"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full text-[#9499A8] hover:text-white hover:bg-white/10 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-sm text-[#9499A8] hover:text-white hover:bg-white/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 flex items-center gap-2">
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 rounded-xl text-sm font-medium border border-white/10 text-white hover:bg-white/5"
              >
                View Resume
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-blue-500 text-white"
              >
                Let&apos;s Connect
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
