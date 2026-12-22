import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070709] text-[#F2EFE9] border-t border-white/10 py-10 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-base font-bold">{PERSONAL_INFO.name}</p>
          <p className="text-xs font-mono text-[#8C8A84]">
            &copy; {new Date().getFullYear()} The Digital Atelier. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-mono text-[#8C8A84]">
          <a href="#top" className="hover:text-[#F2EFE9] transition-colors">
            Home
          </a>
          <a href="#work" className="hover:text-[#F2EFE9] transition-colors">
            Work
          </a>
          <a href="#about" className="hover:text-[#F2EFE9] transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-[#F2EFE9] transition-colors">
            Experience
          </a>
          <a href="#contact" className="hover:text-[#F2EFE9] transition-colors">
            Contact
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="min-h-[40px] inline-flex items-center gap-1.5 text-[#F2EFE9] hover:text-[#E8522E] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
