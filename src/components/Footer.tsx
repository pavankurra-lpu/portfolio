import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#06070B] text-[#F4F3EF] border-t border-white/8 py-12 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-base font-semibold">{PERSONAL_INFO.name}</p>
          <p className="text-xs text-[#989AA6]">
            &copy; {new Date().getFullYear()} Kurra Pavan. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#989AA6]">
          <a href="#work" className="hover:text-white transition-colors">
            Work
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#experience" className="hover:text-white transition-colors">
            Experience
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="min-h-[40px] inline-flex items-center gap-1.5 text-[#F4F3EF] hover:text-[#F2643D] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
