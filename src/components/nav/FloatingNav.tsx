import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
];

export function FloatingNav() {
  const location = useLocation();

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-8 pt-4 pointer-events-none hidden md:block">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-5xl rounded-full bg-[#101624]/80 backdrop-blur-xl border border-[#D9DEE8]/12 px-5 h-14 flex items-center justify-between gap-4 pointer-events-auto shadow-[0_14px_40px_rgba(0,0,0,0.5)]"
      >
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center gap-2.5 text-sm font-semibold text-[#F3F5FA] hover:text-[#FFB224] transition-colors px-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#FFB224]" />
          <span>{PERSONAL_INFO.name}</span>
        </Link>

        <ul className="flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);

            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={`relative min-h-[40px] inline-flex items-center px-3.5 rounded-full text-sm transition-colors ${
                    isActive ? 'text-[#05070D] font-semibold' : 'text-[#8E97AD] hover:text-[#F3F5FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-amber"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#FFB224] -z-10"
                    />
                  )}
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center gap-1 px-3.5 rounded-full border border-[#D9DEE8]/15 hover:border-[#8FD3FF] text-xs font-medium text-[#F3F5FA] hover:text-[#8FD3FF] transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>
    </header>
  );
}
