import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sun, Moon, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { useTheme } from '@/context/ThemeContext';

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
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 bg-[var(--paper)]/90 backdrop-blur-md border-b border-[var(--rule)] hidden md:block">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between gap-4"
      >
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
        >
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
                  className={`relative min-h-[40px] inline-flex items-center px-3.5 text-sm transition-colors ${
                    isActive
                      ? 'text-[var(--ink)] font-semibold'
                      : 'text-[var(--stone)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="core-nav-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute bottom-1.5 inset-x-3 h-[2px] bg-[var(--ochre)]"
                    />
                  )}
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to warm dark theme' : 'Switch to light paper theme'}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full border border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ochre)] transition-colors"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center gap-1 px-4 rounded-full bg-[var(--ink)] hover:bg-[var(--ochre)] text-[var(--paper)] text-xs font-semibold transition-colors"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>
    </header>
  );
}
