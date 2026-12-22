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
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-4 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="mx-auto max-w-6xl rounded-full bg-[#0B0D17]/85 backdrop-blur-md px-4 sm:px-6 py-2 flex items-center justify-between gap-4 pointer-events-auto"
        >
          <Link
            to="/"
            className="min-h-[44px] inline-flex items-center gap-2.5 text-sm font-bold text-[#F5F3EE] hover:text-[#FF6A3D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6A3D] rounded-full px-2"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6A3D]" />
            <span>{PERSONAL_INFO.name}</span>
          </Link>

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
                    className={`relative min-h-[44px] inline-flex items-center px-4 rounded-full text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#FF6A3D] ${
                      isActive ? 'text-[#0B0D17]' : 'text-[#F5F3EE]/80 hover:text-[#F5F3EE]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="studio-nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-y-1.5 inset-x-0 rounded-full bg-[#F5F3EE] -z-10"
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
              className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full bg-[#FF6A3D] hover:bg-[#F5F3EE] text-[#0B0D17] text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-white"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full text-[#F5F3EE] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6A3D]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#0B0D17] text-[#F5F3EE] flex flex-col justify-between px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={`min-h-[52px] flex items-center justify-between px-4 rounded-2xl font-display text-3xl font-bold transition-colors ${
                      isActive ? 'text-[#FF6A3D]' : 'text-[#F5F3EE] hover:text-[#FF6A3D]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="space-y-4">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6A3D] text-[#0B0D17] text-base font-bold"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
