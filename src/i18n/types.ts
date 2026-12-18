export type Language = 'en' | 'fr' | 'ar';

export type ProjectCategory = 'all' | 'product-family' | 'platform' | 'web';

export type TechCategory = 'all' | 'interfaces' | 'backend' | 'automation';

export interface NavItem {
  id: string;
  label: string;
}

export interface HeroHighlight {
  index: string;
  title: string;
  detail: string;
}

export interface AboutPrinciple {
  index: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  inquiryValue: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  classification: string;
  category: Exclude<ProjectCategory, 'all'>;
  sector: string;
  tagline: string;
  summary: string;
  architectureNote: string;
  capabilities: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
}

export interface TechLayer {
  id: string;
  category: Exclude<TechCategory, 'all'>;
  title: string;
  description: string;
  items: { name: string; role: string }[];
}

export interface TranslationDictionary {
  meta: {
    langCode: string;
    dir: 'ltr' | 'rtl';
    title: string;
    description: string;
  };
  brand: {
    name: string;
    tagline: string;
    descriptor: string;
  };
  nav: {
    items: NavItem[];
    cta: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    highlights: HeroHighlight[];
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    brandNoteTitle: string;
    brandNoteBody: string;
    approachTitle: string;
    principles: AboutPrinciple[];
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    inquireAction: string;
    items: ServiceItem[];
  };
  solutions: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: { id: ProjectCategory; label: string }[];
    viewDetails: string;
    modalClose: string;
    modalArchitectureLabel: string;
    modalCapabilitiesLabel: string;
    modalStackLabel: string;
    modalInquireCta: string;
    items: ProjectItem[];
  };
  technology: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: { id: TechCategory; label: string }[];
    layers: TechLayer[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    directLabel: string;
    emailValue: string;
    copyEmail: string;
    copiedEmail: string;
    responseNote: string;
    languagesNote: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submittingLabel: string;
      emailClientLabel: string;
      errors: {
        nameRequired: string;
        emailInvalid: string;
        messageRequired: string;
      };
      successTitle: string;
      successBody: string;
      openMailClient: string;
      sendAnother: string;
    };
  };
  footer: {
    navigationTitle: string;
    solutionsTitle: string;
    languageTitle: string;
    arabicRoadmap: string;
    copyright: string;
    builtFor: string;
  };
}
