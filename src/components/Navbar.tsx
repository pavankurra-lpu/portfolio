import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/#skills', hash: 'skills' },
  { label: 'Projects', to: '/work' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleHashNav = (e: React.MouseEvent, hash?: string) => {
    if (!hash) return;
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-4 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-6xl rounded-full bg-[#0F1116]/80 backdrop-blur-xl border border-white/10 px-4 sm:px-6 py-2 flex items-center justify-between gap-4 pointer-events-auto shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
        >
          <Link
            to="/"
            className="min-h-[44px] inline-flex items-center gap-2.5 text-sm font-semibold text-[#F4F5F7] hover:text-[#F2643D] transition-colors whitespace-nowrap shrink-0 rounded-full px-2"
          >
            <span className="h-2 w-2 rounded-full bg-[#F2643D]" />
            <span>{PERSONAL_INFO.name}</span>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.hash
                ? location.pathname === '/' && location.hash === `#${item.hash}`
                : item.to === '/'
                  ? location.pathname === '/' && !location.hash
                  : location.pathname.startsWith(item.to);

              return (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    onClick={(e) => handleHashNav(e, item.hash)}
                    className={`relative min-h-[44px] inline-flex items-center px-3.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="agency-nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-y-1.5 inset-x-0 rounded-full bg-white/10 border border-white/10 -z-10"
                      />
                    )}
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>

          <div className="hidden md:flex items-center shrink-0">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#F2643D] hover:bg-white text-[#07080A] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#F4F5F7] hover:bg-white/10 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile Full-Screen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#07080A]/98 backdrop-blur-xl text-[#F4F5F7] flex flex-col justify-between px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive = item.hash
                  ? location.pathname === '/' && location.hash === `#${item.hash}`
                  : item.to === '/'
                    ? location.pathname === '/' && !location.hash
                    : location.pathname.startsWith(item.to);
                return (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={(e) => handleHashNav(e, item.hash)}
                    className={`min-h-[52px] flex items-center justify-between px-4 rounded-2xl font-display text-3xl font-bold transition-colors ${
                      isActive ? 'text-[#F2643D]' : 'text-[#F4F5F7] hover:text-[#F2643D]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F2643D] text-[#07080A] text-sm font-bold"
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
