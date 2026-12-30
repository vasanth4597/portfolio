import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ArrowLeft, ArrowRight, Lock } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import type { ProjectItem } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  allProjects: ProjectItem[];
}

export default function ProjectDrawer({
  project,
  onClose,
  onSelectProject,
  allProjects,
}: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const currentIdx = project ? allProjects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0
      ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex justify-end no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="absolute inset-0 bg-forest-deep/80 backdrop-blur-sm"
          />

          {/* Slide-over Soft Ivory Architectural Case Study Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-ivory text-charcoal shadow-2xl"
          >
            {/* Sticky top bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-stone-border bg-ivory/95 px-6 py-5 backdrop-blur-md md:px-10">
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mutedLabel">
                <span className="text-forest-muted font-medium">Case Study {project.index}</span>
                <span>·</span>
                <span>{project.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-border text-charcoal transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-10 px-6 py-10 md:px-10 md:py-12">
              <div className="space-y-4 border-b border-stone-border pb-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest-muted">
                  {project.category}
                </p>
                <h2
                  id="project-drawer-title"
                  className="font-display-serif text-[clamp(2.3rem,5vw,3.6rem)] font-light leading-[0.98] text-charcoal"
                >
                  {project.title}
                </h2>
                <p className="text-[16px] font-light text-mutedText">{project.subtitle}</p>
              </div>

              {/* Overview & Verified Links */}
              <div className="space-y-5">
                <p className="text-[15px] font-light leading-[1.82] text-charcoal/90">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-muted"
                    >
                      <span>{project.liveLabel ?? 'Live Demo'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-champagne" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-charcoal/25 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-forest hover:bg-stone-warm"
                    >
                      <FaGithub className="h-3.5 w-3.5" />
                      <span>{project.githubLabel ?? 'Source Repository'}</span>
                    </a>
                  )}
                  {project.secondaryLiveUrl && (
                    <a
                      href={project.secondaryLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border-b border-charcoal/30 pb-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mutedText hover:text-charcoal"
                    >
                      <span>{project.secondaryLiveLabel}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {!project.liveUrl && !project.githubUrl && (
                    <span className="inline-flex items-center gap-2 border border-stone-border bg-stone-warm/60 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mutedText">
                      <Lock className="h-3 w-3" />
                      <span>Private / Unlisted Repository</span>
                    </span>
                  )}
                </div>

                <p className="font-mono text-[10px] leading-relaxed text-mutedLabel">
                  {project.availabilityNote}
                </p>
              </div>

              {/* Problem */}
              <div className="space-y-2.5 border-t border-stone-border pt-7">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
                  The Problem
                </h3>
                <p className="text-[14px] font-light leading-[1.8] text-charcoal/85">
                  {project.problem}
                </p>
              </div>

              {/* Key Features */}
              <div className="space-y-3 border-t border-stone-border pt-7">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
                  Core Features
                </h3>
                <ul className="divide-y divide-stone-border/80">
                  {project.features.map((feature, i) => (
                    <li
                      key={feature}
                      className="flex items-start gap-4 py-3 text-[14px] font-light text-charcoal"
                    >
                      <span className="mt-0.5 font-mono text-[10px] text-forest-muted">
                        0{i + 1}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Role & Contribution */}
              <div className="space-y-2.5 border-t border-stone-border pt-7">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
                  Role &amp; Contribution
                </h3>
                <p className="text-[14px] font-light leading-[1.8] text-charcoal/85">
                  {project.role}
                </p>
              </div>

              {/* Technologies */}
              <div className="space-y-3 border-t border-stone-border pt-7">
                <h3 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-stone-border bg-stone-warm/65 px-3 py-1.5 font-mono text-[11px] text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Next / Previous Project Navigation */}
            <div className="flex items-center justify-between border-t border-stone-border bg-stone-warm/65 px-6 py-5 md:px-10">
              {prevProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="group inline-flex items-center gap-2 text-left text-xs text-charcoal transition-colors hover:text-forest-muted"
                >
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    {prevProject.index} · Prev
                  </span>
                </button>
              )}
              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="group inline-flex items-center gap-2 text-right text-xs text-charcoal transition-colors hover:text-forest-muted"
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    Next · {nextProject.index}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
