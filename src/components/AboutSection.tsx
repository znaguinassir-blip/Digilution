import { TranslationDictionary } from '../i18n/types';

interface AboutSectionProps {
  t: TranslationDictionary;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section id="about" className="bg-[#0A0B0E] py-20 text-neutral-100 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Positioning & Brand Architecture */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wide text-blue-400">
              {t.about.kicker}
            </p>
            <h2 className="headline-balance mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
              {t.about.title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-neutral-300 md:text-lg">
              {t.about.lead}
            </p>

            {/* Clear architectural distinction: Digilution vs SMP product family */}
            <div className="mt-8 rounded-lg border border-white/12 bg-[#111318] p-6">
              <h3 className="font-display text-base font-semibold text-white">
                {t.about.brandNoteTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                {t.about.brandNoteBody}
              </p>
            </div>
          </div>

          {/* Right column: Vision & Mission */}
          <div className="flex flex-col justify-center gap-8 lg:col-span-6">
            <div className="border-b border-white/12 pb-8">
              <h3 className="font-display text-lg font-semibold text-white">
                {t.about.visionTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-neutral-300">
                {t.about.visionBody}
              </p>
            </div>

            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                {t.about.missionTitle}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-neutral-300">
                {t.about.missionBody}
              </p>
            </div>
          </div>
        </div>

        {/* 3-step engineering methodology */}
        <div className="mt-16 border-t border-white/12 pt-12">
          <h3 className="text-xs font-medium tracking-wide text-neutral-400">
            {t.about.approachTitle}
          </h3>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.about.principles.map((principle) => (
              <div key={principle.index} className="space-y-3">
                <span className="font-mono text-sm font-medium tabular-nums text-blue-400">
                  {principle.index}
                </span>
                <h4 className="font-display text-lg font-semibold text-white">
                  {principle.title}
                </h4>
                <p className="text-sm leading-relaxed text-neutral-300">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
