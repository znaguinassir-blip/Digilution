import { Language, ProjectItem, TranslationDictionary } from '../i18n/types';

interface FooterProps {
  t: TranslationDictionary;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function Footer({
  t,
  lang,
  onLanguageChange,
  onNavigate,
  onSelectProject,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-[#0A0B0E] py-14 text-neutral-300">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('top');
              }}
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              {t.brand.name}
            </a>
            <p className="mt-2 text-sm text-neutral-300">{t.brand.tagline}</p>
            <p className="mt-4 text-xs text-neutral-400">{t.footer.builtFor}</p>
          </div>

          {/* Navigation mirror */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-wide text-neutral-400">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {t.nav.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-neutral-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured solutions quick access */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-wide text-neutral-400">
              {t.footer.solutionsTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {t.solutions.items.map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-start text-neutral-300 transition-colors hover:text-white cursor-pointer"
                  >
                    {project.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Language selector & future Arabic roadmap */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-wide text-neutral-400">
              {t.footer.languageTitle}
            </h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#0A0B0E]'
                    : 'border border-white/15 text-neutral-300 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('fr')}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-white text-[#0A0B0E]'
                    : 'border border-white/15 text-neutral-300 hover:text-white'
                }`}
              >
                Français
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('ar')}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-white text-[#0A0B0E]'
                    : 'border border-white/15 text-neutral-300 hover:text-white'
                }`}
              >
                العربية
              </button>
            </div>
            <p className="mt-3 text-xs text-neutral-400">{t.footer.arabicRoadmap}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-neutral-400">
          <p>
            © {year} {t.brand.name}. {t.footer.copyright}
          </p>
          <a
            href={`mailto:${t.contact.emailValue}`}
            dir="ltr"
            className="text-neutral-300 transition-colors hover:text-white"
          >
            {t.contact.emailValue}
          </a>
        </div>
      </div>
    </footer>
  );
}
