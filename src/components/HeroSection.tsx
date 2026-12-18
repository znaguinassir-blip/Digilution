import { ArrowRight, Code2 } from 'lucide-react';
import { useState } from 'react';
import { Language, TranslationDictionary } from '../i18n/types';

interface HeroSectionProps {
  t: TranslationDictionary;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
}

const HERO_BANNER_SRC = '/assets/aistudio/WhatsApp_Image_2026-12-18_at_23.47.23_3e107843.jpeg';

export function HeroSection({ t, lang, onLanguageChange, onNavigate }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="bg-[#FAFAFA] pt-6 pb-16 md:pt-10 md:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Sub-header context strip with clean segmented language switcher */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <p className="text-xs font-medium tracking-wide text-neutral-500">
            {t.hero.kicker}
          </p>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-neutral-100 p-1"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] ${
                lang === 'en'
                  ? 'bg-white text-[#0A0B0E] shadow-xs'
                  : 'text-neutral-600 hover:text-[#0A0B0E]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              aria-pressed={lang === 'fr'}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] ${
                lang === 'fr'
                  ? 'bg-white text-[#0A0B0E] shadow-xs'
                  : 'text-neutral-600 hover:text-[#0A0B0E]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ar')}
              aria-pressed={lang === 'ar'}
              className={`rounded px-2.5 py-1 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1D4ED8] ${
                lang === 'ar'
                  ? 'bg-white text-[#0A0B0E] shadow-xs'
                  : 'text-neutral-600 hover:text-[#0A0B0E]'
              }`}
            >
              العربية
            </button>
          </div>
        </div>

        {/* Full-width panoramic Digilution official hero banner (natural 1600x595 ratio, zero clipping) */}
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-[#020A14]">
          {!imageError ? (
            <img
              src={HERO_BANNER_SRC}
              alt={t.hero.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="block h-auto w-full aspect-[1600/595] object-contain"
            />
          ) : (
            <div className="flex aspect-[1600/595] w-full flex-col items-center justify-center bg-linear-to-br from-[#0A0B0E] via-[#0B172A] to-[#1E3A8A] p-8 text-center text-white">
              <Code2 className="mb-3 h-8 w-8 text-blue-400" aria-hidden="true" />
              <p className="font-display text-2xl font-bold">{t.brand.name}</p>
              <p className="mt-1 text-sm text-neutral-300">{t.brand.tagline}</p>
            </div>
          )}
        </div>

        {/* Crisp positioning headline & conversion actions below the banner */}
        <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="headline-balance font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-tight text-[#0A0B0E]">
              {t.hero.headline}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
              {t.hero.subheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E40AF] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('solutions')}
              className="inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-5 py-3 text-sm font-medium text-[#0A0B0E] transition-colors duration-150 hover:border-neutral-400 hover:bg-neutral-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              {t.hero.secondaryCta}
            </button>
          </div>
        </div>

        {/* Full-width 4-column architectural strip */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
          {t.hero.highlights.map((item) => (
            <div key={item.index} className="bg-white p-6">
              <span className="font-mono text-xs font-medium tabular-nums text-[#1D4ED8]">
                {item.index}
              </span>
              <h2 className="mt-2 font-display text-base font-semibold text-[#0A0B0E]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
