import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PROJECTS } from '@/data/portfolioData';

const STRATA_COLORS = [
  '#B9785A', // Clay
  '#56636B', // Slate
  '#D8C3A0', // Sand
  '#A8641E', // Ochre
  '#B9785A', // Clay
  '#56636B', // Slate
  '#D8C3A0', // Sand
];

export function CoreSampleColumn() {
  const navigate = useNavigate();
  const location = useLocation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const activeIdx = Math.min(
    PROJECTS.length - 1,
    Math.floor(progress * PROJECTS.length)
  );
  const activeProject = PROJECTS[activeIdx];

  const handleJump = (slug: string) => {
    const el = document.getElementById(`project-${slug}`);
    if (el && location.pathname === '/') {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/work/${slug}`);
    }
  };

  return (
    <>
      {/* Desktop Slim Vertical Core Sample Column */}
      <aside
        aria-label="Core sample project navigation"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-2.5"
      >
        <div className="px-2.5 py-1 rounded bg-[var(--paper-alt)] border border-[var(--rule)] text-[11px] font-medium text-[var(--ink)] shadow-sm">
          {activeProject.shortTitle}
        </div>

        <div className="relative w-5 h-64 rounded-full overflow-hidden border border-[var(--rule)] bg-[var(--paper-alt)] flex flex-col">
          {/* Scroll-fill progress overlay */}
          <div
            aria-hidden="true"
            style={{ transform: `scaleY(${progress})`, transformOrigin: 'top' }}
            className="absolute inset-0 bg-[var(--ochre)]/25 pointer-events-none transition-transform duration-150"
          />

          {PROJECTS.map((project, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={project.slug}
                type="button"
                onClick={() => handleJump(project.slug)}
                title={project.title}
                aria-label={`Jump to ${project.title}`}
                style={{ backgroundColor: STRATA_COLORS[idx % STRATA_COLORS.length] }}
                className={`relative flex-1 w-full mineral-speckle border-b border-[var(--paper)]/30 last:border-b-0 transition-opacity focus-visible:outline-2 focus-visible:outline-[var(--ochre)] ${
                  isActive ? 'opacity-100 ring-1 ring-inset ring-[var(--ink)]/50' : 'opacity-60 hover:opacity-95'
                }`}
              />
            );
          })}
        </div>
      </aside>

      {/* Mobile Thin Horizontal Strata Bar */}
      <div
        aria-label="Mobile core sample progress"
        className="fixed top-0 inset-x-0 z-40 md:hidden bg-[var(--paper)]/90 backdrop-blur-sm border-b border-[var(--rule)]"
      >
        <div className="flex h-2 w-full">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => handleJump(project.slug)}
              aria-label={`Jump to ${project.title}`}
              style={{ backgroundColor: STRATA_COLORS[idx % STRATA_COLORS.length] }}
              className={`flex-1 h-full mineral-speckle transition-opacity ${
                idx <= activeIdx ? 'opacity-100' : 'opacity-35'
              }`}
            />
          ))}
        </div>
        <div className="px-4 py-1.5 flex items-center justify-between text-xs text-[var(--stone)]">
          <span className="font-medium text-[var(--ink)] truncate">{activeProject.shortTitle}</span>
          <span>{Math.round(progress * 100)}%</span>
        </div>
      </div>
    </>
  );
}
