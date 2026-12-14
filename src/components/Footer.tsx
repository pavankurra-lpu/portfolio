import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0C0C0E] text-[#F4F2ED] border-t border-white/10 pt-16 pb-10 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-6 space-y-4">
            <span className="font-mono text-xs text-[#FF4D29] uppercase tracking-widest">
              {PERSONAL_INFO.monogram}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Let&apos;s build something thoughtful.
            </h2>
            <p className="text-sm text-[#A19E96] max-w-md leading-relaxed">
              Computer Science graduate focused on practical web applications, clean user
              interfaces, and continuous technical growth.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#A19E96]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="link-underline text-[#F4F2ED]/85 hover:text-[#FF4D29]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/work" className="link-underline text-[#F4F2ED]/85 hover:text-[#FF4D29]">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link to="/about" className="link-underline text-[#F4F2ED]/85 hover:text-[#FF4D29]">
                  About Me
                </Link>
              </li>
              <li>
                <Link
                  to="/experience"
                  className="link-underline text-[#F4F2ED]/85 hover:text-[#FF4D29]"
                >
                  Experience &amp; Education
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="link-underline text-[#F4F2ED]/85 hover:text-[#FF4D29]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#A19E96]">
              Connect
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-[#F4F2ED]/85 hover:text-[#FF4D29] transition-colors"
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
                  className="inline-flex items-center gap-1.5 text-[#F4F2ED]/85 hover:text-[#FF4D29] transition-colors"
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
                  className="inline-flex items-center gap-1.5 text-[#F4F2ED]/85 hover:text-[#FF4D29] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#A19E96]">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.displayName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-[#FF4D29] text-xs font-mono text-[#F4F2ED] hover:text-[#FF4D29] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
