import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--paper)] text-[var(--ink)] border-t border-[var(--rule)] pt-12 pb-24 md:pb-12 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-lg font-semibold">{PERSONAL_INFO.name}</p>
          <p className="text-xs text-[var(--stone)]">
            &copy; {new Date().getFullYear()} Kurra Pavan. Lovely Professional University.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-[var(--stone)]">
          <Link to="/work" className="hover:text-[var(--ink)] transition-colors">
            Work
          </Link>
          <Link to="/about" className="hover:text-[var(--ink)] transition-colors">
            About
          </Link>
          <Link to="/skills" className="hover:text-[var(--ink)] transition-colors">
            Skills
          </Link>
          <Link to="/experience" className="hover:text-[var(--ink)] transition-colors">
            Experience
          </Link>
          <Link to="/contact" className="hover:text-[var(--ink)] transition-colors">
            Contact
          </Link>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--ochre)] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--ochre)] transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="min-h-[40px] inline-flex items-center gap-1.5 text-[var(--ink)] hover:text-[var(--ochre)] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
