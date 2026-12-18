import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import { SolutionsSection } from './components/SolutionsSection';
import { TechnologySection } from './components/TechnologySection';
import { translations } from './i18n/translations';
import { Language, ProjectItem } from './i18n/types';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem('digilution_lang');
  if (stored === 'en' || stored === 'fr' || stored === 'ar') return stored;
  const browserLang = window.navigator.language.toLowerCase();
  if (browserLang.startsWith('fr')) return 'fr';
  if (browserLang.startsWith('ar')) return 'ar';
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('');

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = t.meta.langCode;
    document.documentElement.dir = t.meta.dir;
    document.title = t.meta.title;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('digilution_lang', lang);
    }
  }, [lang, t.meta.dir, t.meta.langCode, t.meta.title]);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceInquiry = (serviceName: string) => {
    setPreselectedService(serviceName);
    scrollToSection('contact');
  };

  const handleInquireFromModal = (projectName: string) => {
    setSelectedProject(null);
    setPreselectedService(projectName);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0B0E]">
      <Navbar t={t} onNavigate={scrollToSection} />

      <main>
        <HeroSection
          t={t}
          lang={lang}
          onLanguageChange={setLang}
          onNavigate={scrollToSection}
        />

        <AboutSection t={t} />

        <ServicesSection
          t={t}
          onSelectServiceInquiry={handleSelectServiceInquiry}
        />

        <SolutionsSection
          t={t}
          lang={lang}
          onSelectProject={setSelectedProject}
        />

        <TechnologySection t={t} />

        <ContactSection t={t} preselectedService={preselectedService} />
      </main>

      <Footer
        t={t}
        lang={lang}
        onLanguageChange={setLang}
        onNavigate={scrollToSection}
        onSelectProject={setSelectedProject}
      />

      <ProjectModal
        project={selectedProject}
        lang={lang}
        t={t}
        onClose={() => setSelectedProject(null)}
        onInquireProject={handleInquireFromModal}
      />
    </div>
  );
}
