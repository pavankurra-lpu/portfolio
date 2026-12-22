import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07080A] text-[#F4F5F7] border-t border-white/8 pt-16 pb-10 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-6 space-y-4">
            <span className="text-sm font-semibold text-[#F2643D]">{PERSONAL_INFO.name}</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Building digital products with precision &amp; purpose
            </h2>
            <p className="text-sm text-[#9CA3AF] max-w-md leading-relaxed">
              Computer Science student at Lovely Professional University focused on practical web
              applications, client storefronts, and clean user interfaces.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium text-[#9CA3AF]">Navigation</p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="link-underline text-[#F4F5F7]/85 hover:text-[#F2643D]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="link-underline text-[#F4F5F7]/85 hover:text-[#F2643D]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/work" className="link-underline text-[#F4F5F7]/85 hover:text-[#F2643D]">
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/experience"
                  className="link-underline text-[#F4F5F7]/85 hover:text-[#F2643D]"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="link-underline text-[#F4F5F7]/85 hover:text-[#F2643D]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium text-[#9CA3AF]">Connect</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-[#F4F5F7]/85 hover:text-[#F2643D] transition-colors"
                >
                  <span>Email</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F4F5F7]/85 hover:text-[#F2643D] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F4F5F7]/85 hover:text-[#F2643D] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F4F5F7]/85 hover:text-[#F2643D] transition-colors"
                >
                  <span>Resume (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#9CA3AF]">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.displayName}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 rounded-full border border-white/12 hover:border-[#F2643D] text-xs text-[#F4F5F7] hover:text-[#F2643D] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
