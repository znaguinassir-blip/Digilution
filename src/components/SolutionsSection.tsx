import { ArrowUpRight } from 'lucide-react';
import { Fragment, useState } from 'react';
import { Language, ProjectCategory, ProjectItem, TranslationDictionary } from '../i18n/types';
import { ProjectVisual } from './ProjectVisual';

interface SolutionsSectionProps {
  t: TranslationDictionary;
  lang: Language;
  onSelectProject: (project: ProjectItem) => void;
}

export function SolutionsSection({ t, lang, onSelectProject }: SolutionsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    activeFilter === 'all'
      ? t.solutions.items
      : t.solutions.items.filter((item) => item.category === activeFilter);

  return (
    <section id="solutions" className="border-t border-neutral-200 bg-[#FAFAFA] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
              {t.solutions.kicker}
            </p>
            <h2 className="headline-balance mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#0A0B0E] md:text-4xl">
              {t.solutions.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              {t.solutions.subtitle}
            </p>
          </div>

          {/* Interactive segmented filter control */}
          <div
            role="group"
            aria-label="Filter solutions"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-neutral-200 bg-neutral-100 p-1 lg:self-auto"
          >
            {t.solutions.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-[#0A0B0E] shadow-xs'
                      : 'text-neutral-600 hover:text-[#0A0B0E]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-column showcase grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white transition-colors duration-150 hover:border-neutral-300"
              >
                <div className="relative aspect-video w-full overflow-hidden border-b border-neutral-200 bg-[#010817]">
                  <ProjectVisual projectId={project.id} lang={lang} variant="card" />
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    {/* Unboxed 1-line text kicker with separator */}
                    <p className="text-xs font-medium text-neutral-500">
                      <span className="text-[#1D4ED8]">{project.classification}</span>
                      <span aria-hidden="true" className="mx-2 text-neutral-300">
                        ·
                      </span>
                      <span>{project.sector}</span>
                    </p>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0B0E]">
                      {project.name}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-neutral-800">
                      {project.tagline}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-neutral-200 pt-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs font-medium text-neutral-500">
                        {project.technologies.map((tech, idx) => (
                          <Fragment key={tech}>
                            <span>{tech}</span>
                            {idx < project.technologies.length - 1 && (
                              <span aria-hidden="true" className="mx-1.5 text-neutral-300">
                                /
                              </span>
                            )}
                          </Fragment>
                        ))}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0B0E] transition-colors duration-150 hover:text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                      >
                        <span>{t.solutions.viewDetails}</span>
                        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}
