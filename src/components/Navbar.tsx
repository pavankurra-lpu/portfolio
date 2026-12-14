import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-5xl border transition-all duration-300 pointer-events-auto ${
          mobileOpen ? 'rounded-2xl' : 'rounded-full'
        } ${
          scrolled || mobileOpen
            ? 'bg-[#F4F2ED]/92 backdrop-blur-xl border-[#0C0C0E]/12 shadow-[0_8px_32px_rgba(12,12,14,0.08)]'
            : 'bg-[#F4F2ED]/75 backdrop-blur-md border-[#0C0C0E]/8'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 gap-3">
          <Link
            to="/"
            className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-[#0C0C0E] hover:text-[#FF4D29] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF4D29]" />
            <span>{PERSONAL_INFO.monogram}</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);

              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive ? 'text-[#F4F2ED]' : 'text-[#5A5852] hover:text-[#0C0C0E]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#0C0C0E] -z-10"
                      />
                    )}
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* Right CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="group inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FF4D29] hover:bg-[#e53e1c] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full text-[#0C0C0E] hover:bg-[#0C0C0E]/5 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-[#0C0C0E]/10"
            >
              <div className="px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive =
                    item.to === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(item.to);
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#0C0C0E] text-[#F4F2ED]'
                          : 'text-[#5A5852] hover:text-[#0C0C0E] hover:bg-[#0C0C0E]/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D29]" />}
                    </NavLink>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
