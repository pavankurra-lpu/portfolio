import { useEffect } from 'react';
import { X, ExternalLink, AlertTriangle, Check } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onOpenLive: (project: ProjectCaseStudy) => void;
}

export function CaseStudyModal({ project, onClose, onOpenLive }: CaseStudyModalProps) {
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
      className="fixed inset-0 z-50 flex justify-end bg-[#141413]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl h-full overflow-y-auto bg-[#F7F5F0] text-[#141413] p-6 sm:p-10 space-y-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#141413]/10 pb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#C84B31]">
              {project.type === 'client' ? 'Client Work' : 'Personal Project'} — {project.status}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
              {project.title}
            </h2>
            {project.location && (
              <p className="text-sm text-[#5E5C56]">
                {project.location} {project.role ? `• ${project.role}` : ''}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#141413]/15 hover:bg-[#141413] hover:text-[#F7F5F0] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <img
          src={project.desktopImage}
          alt={project.title}
          className="w-full rounded-xl border border-[#141413]/10 object-cover"
        />

        {project.disclaimer && (
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#ECE8DF] text-xs sm:text-sm text-[#141413]">
            <AlertTriangle className="w-4 h-4 text-[#C84B31] shrink-0 mt-0.5" />
            <p className="leading-relaxed">{project.disclaimer}</p>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold">Problem</h3>
            <p className="text-sm text-[#5E5C56] leading-relaxed">{project.problem}</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold">Solution</h3>
            <p className="text-sm text-[#5E5C56] leading-relaxed">{project.solution}</p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-lg font-semibold">Key Capabilities</h3>
          <ul className="grid sm:grid-cols-2 gap-3">
            {project.features.map((feat) => (
              <li key={feat.title} className="flex items-start gap-2 text-sm text-[#5E5C56]">
                <Check className="w-4 h-4 text-[#C84B31] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#141413] font-medium">{feat.title}:</strong> {feat.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {project.galleryImages && (
          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold">Additional Views</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {project.galleryImages.slice(1).map((img) => (
                <img
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full rounded-xl border border-[#141413]/10 object-cover"
                />
              ))}
            </div>
          </div>
        )}

        <div className="space-y-3">
          <h3 className="font-display text-lg font-semibold">Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full bg-[#ECE8DF] text-xs font-medium text-[#141413]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#141413]/10">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full bg-[#141413] hover:bg-[#C84B31] text-[#F7F5F0] text-sm font-medium transition-colors"
          >
            <span>Visit Live Site</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => onOpenLive(project)}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full border border-[#141413]/20 hover:border-[#141413] text-sm font-medium transition-colors"
          >
            <span>Interactive Preview</span>
          </button>
        </div>
      </div>
    </div>
  );
}
