import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../types';
import { WorkCardVisual } from './WorkCardVisuals';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectAdjacent: (dir: -1 | 1) => void;
}

export function ProjectModal({ project, onClose, onSelectAdjacent }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onSelectAdjacent(-1);
      else if (e.key === 'ArrowRight') onSelectAdjacent(1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose, onSelectAdjacent]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8 bg-black/82 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={project.displayTitle}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0f1014] text-white border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0f1014]/95 border-b border-white/10">
          <div className="flex items-center gap-3 font-mono-hud text-xs">
            <span className="font-semibold tracking-wide">{project.title}</span>
            <span className="text-white/40">·</span>
            <span className="text-white/60">{project.timelineLabel ?? project.year}</span>
            {(project.badgeLabel || project.isCodingProject) && (
              <span className="ml-2 px-1.5 py-0.5 bg-[#d4ff00] text-[#0a0a0c] text-[10px] font-bold uppercase">
                {project.badgeLabel ?? 'CODING PROJECT'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectAdjacent(-1)}
              className="w-9 h-9 flex items-center justify-center border border-white/15 hover:bg-white hover:text-black transition-colors cursor-pointer"
              aria-label="Previous project"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectAdjacent(1)}
              className="w-9 h-9 flex items-center justify-center border border-white/15 hover:bg-white hover:text-black transition-colors cursor-pointer"
              aria-label="Next project"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center border border-white/15 hover:bg-[#d4ff00] hover:text-black hover:border-[#d4ff00] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero preview visual */}
        <div className="w-full border-b border-white/10 group">
          <WorkCardVisual id={project.id} />
        </div>

        {/* Case study body */}
        <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 space-y-5">
            <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
              {project.displayTitle}
            </h3>
            <p className="text-base sm:text-lg leading-relaxed text-white/75">
              {project.summary}
            </p>
            {project.highlights.length > 0 && (
              <ul className="space-y-2.5 pt-2 border-t border-white/10">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-white/80 leading-relaxed">
                    <span className="font-mono-hud text-[#d4ff00] mt-0.5 shrink-0">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="md:col-span-4 space-y-6 font-mono-hud text-xs">
            <div>
              <div className="text-white/40 uppercase mb-1.5">Role</div>
              <div className="text-white/90 leading-relaxed">{project.role}</div>
            </div>
            <div>
              <div className="text-white/40 uppercase mb-1.5">Timeline</div>
              <div className="text-white/90">{project.timelineLabel ?? project.year}</div>
            </div>
            {project.stack.length > 0 && (
              <div>
                <div className="text-white/40 uppercase mb-1.5">Craft &amp; Stack</div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 border border-white/15 text-white/80 text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {project.url && (
              <div className="pt-2">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-black font-semibold hover:bg-[#d4ff00] transition-colors"
                >
                  <span>VISIT PROJECT</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
