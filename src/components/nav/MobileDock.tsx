import { NavLink, useLocation } from 'react-router-dom';
import { Home, Briefcase, User, Mail, Menu, ArrowUpRight } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { PERSONAL_INFO } from '@/data/portfolioData';

const DOCK_ITEMS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Work', to: '/work', icon: Briefcase },
  { label: 'About', to: '/about', icon: User },
  { label: 'Contact', to: '/contact', icon: Mail },
];

export function MobileDock() {
  const location = useLocation();

  return (
    <div className="fixed bottom-4 inset-x-4 z-40 md:hidden flex justify-center pointer-events-none">
      <nav
        aria-label="Mobile Navigation Dock"
        className="pointer-events-auto flex items-center gap-1 rounded-full bg-[#101624]/92 backdrop-blur-xl border border-[#D9DEE8]/15 px-2.5 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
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
                isActive ? 'bg-[#FFB224] text-[#05070D]' : 'text-[#8E97AD] hover:text-[#F3F5FA]'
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
              className="min-h-[44px] min-w-[44px] px-3 rounded-full inline-flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-[#8E97AD] hover:text-[#F3F5FA]"
            >
              <Menu className="w-4 h-4" />
              <span>More</span>
            </button>
          </SheetTrigger>
          <SheetContent>
            <div className="pt-10 space-y-6">
              <p className="font-display text-2xl font-bold text-[#F3F5FA]">{PERSONAL_INFO.name}</p>
              <nav aria-label="Additional Links" className="space-y-2">
                <SheetClose asChild>
                  <NavLink to="/skills" className="min-h-[48px] flex items-center px-3 rounded-xl text-lg font-medium text-[#F3F5FA] hover:bg-[#101624]">
                    Skills
                  </NavLink>
                </SheetClose>
                <SheetClose asChild>
                  <NavLink
                    to="/experience"
                    className="min-h-[48px] flex items-center px-3 rounded-xl text-lg font-medium text-[#F3F5FA] hover:bg-[#101624]"
                  >
                    Experience &amp; Certificates
                  </NavLink>
                </SheetClose>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] flex items-center justify-between px-3 rounded-xl text-lg font-medium text-[#FFB224] hover:bg-[#101624]"
                >
                  <span>Download Resume</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] flex items-center justify-between px-3 rounded-xl text-base text-[#8E97AD] hover:text-[#F3F5FA]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] flex items-center justify-between px-3 rounded-xl text-base text-[#8E97AD] hover:text-[#F3F5FA]"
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
