import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, Layers, UserCheck, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#0B0D12] shadow-2xl"
          >
            {/* Top sticky bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0B0D12]/95 px-6 py-4 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <span className="font-mono-tech text-xs text-[#60A5FA]">
                  PROJECT {project.index}
                </span>
                <span className="text-[#646D80]">/</span>
                <span className="font-mono-tech text-xs tracking-wider text-[#9CA3B4] uppercase">
                  {project.status}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-[#9CA3B4] transition-colors hover:border-white/35 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-8 p-6 sm:p-8">
              {/* Header */}
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl font-bold text-[#F4F6FA] sm:text-4xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1.5 font-serif-accent text-xl text-[#9CA3B4] italic">
                  {project.subtitle}
                </p>

                {/* Role & Links */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 border border-white/12 bg-white/[0.03] px-3 py-1.5 font-mono-tech text-xs text-[#D4D8E0]">
                    <UserCheck className="h-3.5 w-3.5 text-[#60A5FA]" />
                    {project.role}
                  </span>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono-tech text-xs text-[#F4F6FA] transition-colors hover:border-[#3B82F6] hover:text-[#60A5FA]"
                    >
                      <span>Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#3B82F6] bg-[#3B82F6]/15 px-3.5 py-1.5 font-mono-tech text-xs text-[#60A5FA] transition-colors hover:bg-[#3B82F6] hover:text-white"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Genuine Screenshot Preview */}
              {project.screenshotUrl && (
                <div className="overflow-hidden border border-white/10 bg-[#07080B]">
                  <img
                    src={project.screenshotUrl}
                    alt={project.screenshotAlt || project.title}
                    className="h-auto w-full object-cover"
                  />
                  {project.previewNote && (
                    <p className="border-t border-white/[0.08] px-4 py-2.5 font-mono-tech text-[11px] text-[#9CA3B4]">
                      {project.previewNote}
                    </p>
                  )}
                </div>
              )}

              {/* Overview & Problem Addressed */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="border border-white/[0.08] bg-white/[0.015] p-5">
                  <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#60A5FA] uppercase">
                    Overview
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#D4D8E0]">{project.overview}</p>
                </div>
                <div className="border border-white/[0.08] bg-white/[0.015] p-5">
                  <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#60A5FA] uppercase">
                    Problem Addressed
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#D4D8E0]">{project.problem}</p>
                </div>
              </div>

              {/* Implemented Features / Team Contributions */}
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] text-[#9CA3B4] uppercase">
                  <Layers className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>
                    {project.isTeamInformational
                      ? 'Documented Role & Context'
                      : 'Key Implemented Features'}
                  </span>
                </div>
                <ul className="mt-4 space-y-3">
                  {project.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#D4D8E0]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" />
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Highlights for Zero Day */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="border border-[#3B82F6]/30 bg-[#3B82F6]/[0.06] p-5">
                  <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#60A5FA] uppercase">
                    Recognition &amp; Presentations
                  </p>
                  <ul className="mt-3 space-y-2">
                    {project.highlights.map((h) => (
                      <li key={h} className="text-sm font-medium text-[#F4F6FA]">
                        — {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Verified Tech Stack */}
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] text-[#9CA3B4] uppercase">
                  <Code2 className="h-3.5 w-3.5 text-[#60A5FA]" />
                  <span>Verified Technologies</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/12 bg-white/[0.03] px-3 py-1 font-mono-tech text-xs text-[#D4D8E0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
