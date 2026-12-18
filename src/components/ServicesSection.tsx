import { ArrowUpRight } from 'lucide-react';
import { Fragment } from 'react';
import { TranslationDictionary } from '../i18n/types';

interface ServicesSectionProps {
  t: TranslationDictionary;
  onSelectServiceInquiry: (serviceName: string) => void;
}

export function ServicesSection({ t, onSelectServiceInquiry }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
            {t.services.kicker}
          </p>
          <h2 className="headline-balance mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#0A0B0E] md:text-4xl">
            {t.services.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            {t.services.subtitle}
          </p>
        </div>

        {/* Asymmetric Bento Grid for 5 Core Services */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {t.services.items.map((service, idx) => {
            const colSpanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                  ? 'lg:col-span-5'
                  : 'lg:col-span-4';

            const isHighlighted = idx === 0 || idx === 3;

            return (
              <article
                key={service.id}
                className={`${colSpanClass} flex flex-col justify-between rounded-lg border p-7 transition-colors duration-150 ${
                  isHighlighted
                    ? 'border-neutral-300 bg-[#FAFAFA]'
                    : 'border-neutral-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-sm font-medium tabular-nums text-[#1D4ED8]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#0A0B0E]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 md:text-base">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-neutral-200 pt-5">
                  {/* Unboxed inline metadata with typographic separators (zero pills) */}
                  <p className="text-xs font-medium leading-relaxed text-neutral-500">
                    {service.deliverables.map((item, itemIdx) => (
                      <Fragment key={item}>
                        <span>{item}</span>
                        {itemIdx < service.deliverables.length - 1 && (
                          <span aria-hidden="true" className="mx-2 text-neutral-300">
                            ·
                          </span>
                        )}
                      </Fragment>
                    ))}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectServiceInquiry(service.inquiryValue)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0A0B0E] transition-colors duration-150 hover:text-[#1D4ED8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                  >
                    <span>{t.services.inquireAction}</span>
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
