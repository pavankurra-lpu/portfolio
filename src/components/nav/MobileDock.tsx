import { NavLink, useLocation } from 'react-router-dom';
import { Home, Briefcase, User, Mail, Menu, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { useTheme } from '@/context/ThemeContext';

const DOCK_ITEMS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Work', to: '/work', icon: Briefcase },
  { label: 'About', to: '/about', icon: User },
  { label: 'Contact', to: '/contact', icon: Mail },
];

export function MobileDock() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="fixed bottom-4 inset-x-4 z-40 md:hidden flex justify-center pointer-events-none">
      <nav
        aria-label="Mobile Navigation Dock"
        className="pointer-events-auto flex items-center gap-1 rounded-full bg-[var(--paper)]/95 backdrop-blur-md border border-[var(--rule)] px-2.5 py-1.5 shadow-lg"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.to === '/'
              ? location.pathname === '/'
              : location.pathname.startsWith(item.to);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              aria-label={item.label}
              className={`min-h-[44px] min-w-[44px] px-3 rounded-full inline-flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                isActive
                  ? 'bg-[var(--ochre)] text-[var(--ochre-ink)]'
                  : 'text-[var(--stone)] hover:text-[var(--ink)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <Sheet>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="More navigation links"
              className="min-h-[44px] min-w-[44px] px-3 rounded-full inline-flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[var(--stone)] hover:text-[var(--ink)]"
            >
              <Menu className="w-4 h-4" />
              <span>More</span>
            </button>
          </SheetTrigger>
          <SheetContent>
            <div className="pt-10 space-y-6">
              <div className="flex items-center justify-between">
                <p className="font-display text-2xl font-semibold text-[var(--ink)]">
                  {PERSONAL_INFO.name}
                </p>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[var(--rule)] text-[var(--ink)]"
                >
                  {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                </button>
              </div>

              <nav aria-label="Additional Links" className="space-y-2">
                <SheetClose asChild>
                  <NavLink
                    to="/skills"
                    className="min-h-[48px] flex items-center px-3 rounded-lg text-lg font-medium text-[var(--ink)] hover:bg-[var(--paper-alt)]"
                  >
                    Skills Index
                  </NavLink>
                </SheetClose>
                <SheetClose asChild>
                  <NavLink
                    to="/experience"
                    className="min-h-[48px] flex items-center px-3 rounded-lg text-lg font-medium text-[var(--ink)] hover:bg-[var(--paper-alt)]"
                  >
                    Experience &amp; Certificates
                  </NavLink>
                </SheetClose>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] flex items-center justify-between px-3 rounded-lg text-lg font-medium text-[var(--ochre)] hover:bg-[var(--paper-alt)]"
                >
                  <span>Download Resume</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] flex items-center justify-between px-3 rounded-lg text-base text-[var(--stone)] hover:text-[var(--ink)]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] flex items-center justify-between px-3 rounded-lg text-base text-[var(--stone)] hover:text-[var(--ink)]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </div>
  );
}
