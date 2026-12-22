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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#141413]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${project.title}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[85vh] rounded-2xl bg-[#F7F5F0] border border-[#141413]/15 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#ECE8DF] border-b border-[#141413]/10">
          <div className="min-w-0">
            <h3 className="font-display text-sm sm:text-base font-semibold text-[#141413] truncate">
              {project.title}
            </h3>
            <p className="text-xs text-[#5E5C56] truncate">{project.liveUrl}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 rounded-full bg-[#141413] hover:bg-[#C84B31] text-[#F7F5F0] text-xs font-medium transition-colors"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close live preview"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full text-[#141413] hover:bg-[#141413]/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 px-5 py-2 bg-[#F7F5F0] border-b border-[#141413]/10 text-xs text-[#5E5C56]">
          <AlertCircle className="w-3.5 h-3.5 text-[#C84B31] shrink-0" />
          <span>
            Live embedded preview. If the site restricts framing, use &quot;Open in New Tab&quot;.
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
