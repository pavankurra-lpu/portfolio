import { useEffect } from 'react';
import { X, ExternalLink, AlertCircle } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface LivePreviewModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function LivePreviewModal({ project, onClose }: LivePreviewModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${project.title}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[85vh] rounded-2xl bg-[#0C0C0E] border border-white/15 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 bg-[#151519] border-b border-white/10">
          <div className="min-w-0">
            <h3 className="font-display text-sm sm:text-base font-semibold text-[#F4F2ED] truncate">
              {project.title}
            </h3>
            <p className="font-mono text-[11px] text-[#A19E96] truncate">{project.liveUrl}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF4D29] hover:bg-[#e53e1c] text-white text-xs font-semibold transition-colors"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close live preview"
              className="p-2 rounded-full text-[#A19E96] hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 sm:px-6 py-2 bg-[#0C0C0E] border-b border-white/8 text-[11px] text-[#A19E96]">
          <AlertCircle className="w-3.5 h-3.5 text-[#FF4D29] shrink-0" />
          <span>
            Interactive embedded preview. If the site restricts framing in your browser, use &quot;Open in New Tab&quot; above.
          </span>
        </div>

        <div className="flex-1 bg-white">
          <iframe
            src={project.liveUrl}
            title={project.title}
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
