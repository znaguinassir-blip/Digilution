import { ArrowRight, Check, X } from 'lucide-react';
import { Fragment, useEffect } from 'react';
import { Language, ProjectItem, TranslationDictionary } from '../i18n/types';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  t: TranslationDictionary;
  onClose: () => void;
  onInquireProject: (projectName: string) => void;
}

export function ProjectModal({
  project,
  lang,
  t,
  onClose,
  onInquireProject,
}: ProjectModalProps) {

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0B0E]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-neutral-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 px-6 py-5 md:px-8">
          <div>
            <p className="text-xs font-medium text-neutral-500">
              <span className="text-[#1D4ED8]">{project.classification}</span>
              <span aria-hidden="true" className="mx-2 text-neutral-300">
                ·
              </span>
              <span>{project.sector}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0A0B0E]"
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.solutions.modalClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-[#0A0B0E] shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 md:p-8">
          <div className="aspect-16/9 w-full overflow-hidden rounded-md border border-neutral-200 bg-neutral-100">
            <ProjectVisual projectId={project.id} lang={lang} variant="modal" />
          </div>

          <p className="mt-6 text-base font-medium leading-relaxed text-[#0A0B0E]">
            {project.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">
            {project.summary}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-neutral-200 pt-6 md:grid-cols-2">
            <div>
              <h4 className="text-xs font-medium tracking-wide text-neutral-500">
                {t.solutions.modalArchitectureLabel}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-700">
                {project.architectureNote}
              </p>

              <h4 className="mt-6 text-xs font-medium tracking-wide text-neutral-500">
                {t.solutions.modalStackLabel}
              </h4>
              <p className="mt-2 text-sm font-medium text-[#0A0B0E]">
                {project.technologies.map((tech, idx) => (
                  <Fragment key={tech}>
                    <span>{tech}</span>
                    {idx < project.technologies.length - 1 && (
                      <span aria-hidden="true" className="mx-2 text-neutral-300">
                        ·
                      </span>
                    )}
                  </Fragment>
                ))}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-medium tracking-wide text-neutral-500">
                {t.solutions.modalCapabilitiesLabel}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-neutral-700">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-neutral-200 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 cursor-pointer"
            >
              {t.solutions.modalClose}
            </button>
            <button
              type="button"
              onClick={() => onInquireProject(project.name)}
              className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <span>{t.solutions.modalInquireCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
