import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070D] text-[#F3F5FA] border-t border-[#D9DEE8]/10 pt-14 pb-24 md:pb-12 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-1.5">
          <p className="font-display text-lg font-bold text-[#F3F5FA]">{PERSONAL_INFO.name}</p>
          <p className="text-xs text-[#8E97AD]">
            &copy; {new Date().getFullYear()} Kurra Pavan. Computer Science &amp; Engineering, LPU.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[#8E97AD]">
          <Link to="/work" className="hover:text-[#F3F5FA] transition-colors">
            Work
          </Link>
          <Link to="/about" className="hover:text-[#F3F5FA] transition-colors">
            About
          </Link>
          <Link to="/experience" className="hover:text-[#F3F5FA] transition-colors">
            Experience
          </Link>
          <Link to="/contact" className="hover:text-[#F3F5FA] transition-colors">
            Contact
          </Link>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#FFB224] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#FFB224] transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="min-h-[40px] inline-flex items-center gap-1.5 text-[#F3F5FA] hover:text-[#FFB224] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
