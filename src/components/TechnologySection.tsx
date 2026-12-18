import { useState } from 'react';
import { TechCategory, TranslationDictionary } from '../i18n/types';

interface TechnologySectionProps {
  t: TranslationDictionary;
}

export function TechnologySection({ t }: TechnologySectionProps) {
  const [selectedLayer, setSelectedLayer] = useState<TechCategory>('all');

  const visibleLayers =
    selectedLayer === 'all'
      ? t.technology.layers
      : t.technology.layers.filter((layer) => layer.category === selectedLayer);

  return (
    <section id="technology" className="border-t border-neutral-200 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
              {t.technology.kicker}
            </p>
            <h2 className="headline-balance mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#0A0B0E] md:text-4xl">
              {t.technology.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              {t.technology.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter technology layers"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-neutral-200 bg-neutral-100 p-1 lg:self-auto"
          >
            {t.technology.filters.map((filter) => {
              const isActive = selectedLayer === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedLayer(filter.id)}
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

        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            visibleLayers.length === 1
              ? 'lg:grid-cols-1'
              : visibleLayers.length === 2
                ? 'lg:grid-cols-2'
                : 'lg:grid-cols-3'
          }`}
        >
          {visibleLayers.map((layer) => (
            <div
              key={layer.id}
              className="flex flex-col justify-between rounded-lg border border-neutral-200 bg-[#FAFAFA] p-7"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-[#0A0B0E]">
                  {layer.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                  {layer.description}
                </p>
              </div>

              <dl className="mt-8 divide-y divide-neutral-200 border-t border-neutral-200">
                {layer.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-baseline justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="font-medium text-[#0A0B0E]">{tech.name}</dt>
                    <dd className="text-end text-xs text-neutral-500">{tech.role}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
