import { Language, TranslationDictionary } from './types';

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      langCode: 'en',
      dir: 'ltr',
      title: 'Digilution – Turning Ideas into Digital Solutions',
      description:
        'Digilution engineers custom software, business digitalization, AI automation, ERP/POS systems, and scalable web platforms for modern enterprises.',
    },
    brand: {
      name: 'Digilution',
      tagline: 'Turning Ideas into Digital Solutions.',
      descriptor: 'Software Engineering & Digital Transformation',
    },
    nav: {
      items: [
        { id: 'about', label: 'About' },
        { id: 'services', label: 'Services' },
        { id: 'solutions', label: 'Solutions' },
        { id: 'technology', label: 'Technology' },
        { id: 'contact', label: 'Contact' },
      ],
      cta: 'Start a Project',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      kicker: 'Software Engineering · Digital Transformation',
      headline: 'Turning Ideas into Digital Solutions.',
      subheadline:
        'Digilution partners with ambitious organizations to design, engineer, and deploy custom software, intelligent automation, and operational platforms built for long-term scale.',
      primaryCta: 'Start a Project',
      secondaryCta: 'Explore Solutions',
      imageAlt: 'Digilution official banner showcasing custom B2B platforms, business digitalization, enterprise software, web and mobile development, and AI automation',
      highlights: [
        {
          index: '01',
          title: 'Custom Engineering',
          detail: 'Web, desktop, and cross-platform business applications',
        },
        {
          index: '02',
          title: 'SMP Product Family',
          detail: 'Sector-ready management and point-of-sale software',
        },
        {
          index: '03',
          title: 'Automation & AI',
          detail: 'Connected APIs, workflows, and intelligent operations',
        },
        {
          index: '04',
          title: 'B2B Platforms',
          detail: 'Built for hospitality, maritime safety, and commerce',
        },
      ],
    },
    about: {
      kicker: 'About Digilution',
      title: 'Engineering clarity for complex business operations.',
      lead: 'We bridge the gap between operational ambition and reliable software execution, transforming manual processes and fragmented tools into unified digital systems.',
      visionTitle: 'Vision',
      visionBody:
        'To be a trusted technology partner that enables organizations of every scale to operate with modern, resilient, and intuitive digital infrastructure.',
      missionTitle: 'Mission',
      missionBody:
        'To translate real-world business challenges into clean, maintainable software—combining disciplined architecture, thoughtful interfaces, and practical automation.',
      brandNoteTitle: 'Digilution & Our Product Ecosystem',
      brandNoteBody:
        'Digilution is our core technology company and custom engineering studio. Alongside bespoke client platforms such as SeaSOS, Traveilgo, and Gowit, we develop and maintain SMP—our dedicated family of business management and point-of-sale solutions.',
      approachTitle: 'How We Deliver',
      principles: [
        {
          index: '01.',
          title: 'Operational Discovery & Architecture',
          description:
            'We map your actual workflows, constraints, and growth targets before writing code—ensuring the architecture matches how your teams work.',
        },
        {
          index: '02.',
          title: 'Modular, Maintainable Engineering',
          description:
            'Every platform is built with clean TypeScript, structured APIs, and documented data models so your software remains easy to extend for years.',
        },
        {
          index: '03.',
          title: 'Deployment, Training & Continuity',
          description:
            'From rollout to team onboarding and iterative improvements, we stay engaged to make sure your digital tools deliver measurable daily value.',
        },
      ],
    },
    services: {
      kicker: 'Core Services',
      title: 'End-to-end technical capabilities tailored to your operations.',
      subtitle:
        'Whether launching a specialized B2B platform or modernizing legacy workflows, Digilution delivers production software engineered for reliability.',
      inquireAction: 'Discuss this service',
      items: [
        {
          id: 'custom-software',
          index: '01.',
          title: 'Custom Software Development',
          summary:
            'Tailored web applications, desktop software, internal business portals, and mission-specific management systems engineered around your exact rules.',
          deliverables: [
            'Web Applications',
            'Desktop Software',
            'B2B Portals',
            'Role-Based Systems',
          ],
          featured: true,
          inquiryValue: 'Custom Software Development',
        },
        {
          id: 'business-digitalization',
          index: '02.',
          title: 'Business Digitalization',
          summary:
            'Structured digital transformation of paper-based workflows, disconnected spreadsheets, and manual approvals into traceable operational pipelines.',
          deliverables: [
            'Workflow Modernization',
            'Process Digitization',
            'Centralized Reporting',
          ],
          inquiryValue: 'Business Digitalization',
        },
        {
          id: 'automation-ai',
          index: '03.',
          title: 'Automation & AI',
          summary:
            'Intelligent process automation, third-party API integrations, and applied AI features that eliminate repetitive tasks and speed up decision-making.',
          deliverables: [
            'API Integrations',
            'Workflow Automation',
            'Applied AI Assistants',
          ],
          inquiryValue: 'Automation & AI',
        },
        {
          id: 'business-management',
          index: '04.',
          title: 'Business Management Solutions',
          summary:
            'Complete ERP, inventory control, invoicing, sales tracking, and point-of-sale ecosystems—powered by our modular SMP product family and custom extensions.',
          deliverables: [
            'ERP & Inventory',
            'Point of Sale (POS)',
            'Billing & Sales Analytics',
          ],
          featured: true,
          inquiryValue: 'Business Management Solutions',
        },
        {
          id: 'web-development',
          index: '05.',
          title: 'Web Development',
          summary:
            'Fast, accessible corporate websites, responsive web platforms, and conversion-focused digital presences built with modern frameworks or WordPress.',
          deliverables: [
            'Corporate Websites',
            'Responsive Platforms',
            'SEO & Performance',
          ],
          inquiryValue: 'Web Development',
        },
      ],
    },
    solutions: {
      kicker: 'Solutions & Projects',
      title: 'Proven software across industries and operational models.',
      subtitle:
        'Explore our proprietary SMP product family alongside custom platforms and digital experiences engineered by Digilution.',
      filters: [
        { id: 'all', label: 'All Work' },
        { id: 'product-family', label: 'Product Family' },
        { id: 'platform', label: 'Custom Platforms' },
        { id: 'web', label: 'Web Presence' },
      ],
      viewDetails: 'View Specifications',
      modalClose: 'Close specifications',
      modalArchitectureLabel: 'System Architecture & Scope',
      modalCapabilitiesLabel: 'Key Modules Delivered',
      modalStackLabel: 'Core Technologies',
      modalInquireCta: 'Inquire About a Similar Solution',
      items: [
        {
          id: 'smp',
          name: 'SMP',
          classification: 'Digilution Product Family',
          category: 'product-family',
          sector: 'Multi-Sector Business Management & POS',
          tagline:
            'A modular family of business management and point-of-sale software tailored to distinct commercial sectors.',
          summary:
            'Developed as a flagship product family within Digilution, SMP brings together a shared management core with sector-specific modules for restaurants, cafés, apparel & retail stores, craft workshops, and service operations.',
          architectureNote:
            'Built around one modular core engine connected to dedicated sector packages, allowing businesses to adopt reliable stock control, multi-cashier POS, and financial reporting without bloated enterprise complexity.',
          capabilities: [
            'Dedicated sector editions: restaurants, cafés, retail, craft & services',
            'Real-time inventory tracking and low-stock threshold alerts',
            'Fast point-of-sale checkout with multi-payment support',
            'Supplier purchasing, invoicing, and margin reporting',
          ],
          technologies: ['Desktop & Web', 'Relational SQL', 'POS Hardware Sync', 'Modular Core'],
          image: '/src/assets/images/smp_ecosystem_refined_1797635370771.jpg',
          imageAlt: 'SMP modular product family showing the core management engine connected to five sector-specific modules',
        },
        {
          id: 'seasos',
          name: 'SeaSOS',
          classification: 'Client Platform',
          category: 'platform',
          sector: 'Maritime Safety & Emergency Response',
          tagline:
            'A real-time maritime safety platform combining a Flutter mobile app and web control center.',
          summary:
            'SeaSOS connects boat owners, crew members, and maritime operators through a bilingual Flutter mobile application (French & Arabic) and a live web control center for distress alerting, position visibility, and audit trails.',
          architectureNote:
            'Powered by a Spring Boot backend deployed on Amazon Web Services (AWS) with a Flutter multiplatform mobile client, engineered for low-latency alerts, geospatial tracking, and high availability.',
          capabilities: [
            'Flutter mobile app (French & Arabic) for boat owners',
            'Web control center with live emergency map and heatmap',
            'Spring Boot API services hosted on Amazon Web Services (AWS)',
            'Complete incident audit trail and response timeline tracking',
          ],
          technologies: ['Spring Boot', 'Flutter', 'AWS (Amazon)', 'Live Map'],
          image: '/src/assets/images/seasos_clean_showcase_1797635207322.jpg',
          imageAlt: 'SeaSOS platform preview featuring the emergency map, operations dashboard, and mobile app',
        },
        {
          id: 'traveilgo',
          name: 'Traveilgo',
          classification: 'B2B Platform',
          category: 'platform',
          sector: 'Hospitality & Travel Distribution',
          tagline:
            'A B2B hotel management and wholesale booking platform built for travel agencies.',
          summary:
            'Traveilgo streamlines room allocation, contract rate management, and real-time reservation workflows between hospitality providers and B2B travel agencies from a single high-clarity workspace.',
          architectureNote:
            'Architected with Symfony on the backend and hosted on Amazon Web Services (AWS) to handle multi-property room calendars, dynamic seasonal pricing rules, agency credit limits, and instant voucher generation.',
          capabilities: [
            'Multi-property room inventory and allocation calendar',
            'B2B agency portal with contract rates and instant booking',
            'Automated confirmation vouchers and reservation tracking',
            'Occupancy and revenue reporting across travel partners',
          ],
          technologies: ['Symfony', 'React', 'AWS (Amazon)', 'PostgreSQL'],
          image: '/src/assets/images/project_rezbeds_hospitality_1797543293215.jpg',
          imageAlt: 'Traveilgo B2B hotel room allocation and reservation interface',
        },
        {
          id: 'gowit',
          name: 'Gowit',
          classification: 'Web Showcase',
          category: 'web',
          sector: 'Corporate Brand & Digital Presence',
          tagline:
            'A refined WordPress-based corporate showcase website engineered for clarity and speed.',
          summary:
            'Gowit delivers a crisp, responsive corporate presence that communicates brand credibility, structures service offerings cleanly, and enables effortless content updates by internal teams.',
          architectureNote:
            'Built with a custom-structured WordPress theme focused on clean semantic markup, fast page loads, mobile-first responsiveness, and search-engine visibility.',
          capabilities: [
            'Custom responsive corporate theme and editorial layout',
            'Structured service and portfolio presentation',
            'Search-engine-ready semantic markup and metadata',
            'Intuitive content management for non-technical editors',
          ],
          technologies: ['WordPress', 'Custom Theme', 'Responsive CSS', 'Technical SEO'],
          image: '/src/assets/images/project_dowit_web_1797543291147.jpg',
          imageAlt: 'Gowit responsive corporate showcase website',
        },
      ],
    },
    technology: {
      kicker: 'Technology Stack',
      title: 'Modern engineering foundations chosen for durability.',
      subtitle:
        'We select proven, maintainable technologies that match each project’s operational demands—avoiding unnecessary complexity while ensuring speed and security.',
      filters: [
        { id: 'all', label: 'All Layers' },
        { id: 'interfaces', label: 'Interfaces & Platforms' },
        { id: 'backend', label: 'Backend & Data' },
        { id: 'automation', label: 'Automation & Cloud' },
      ],
      layers: [
        {
          id: 'layer-interfaces',
          category: 'interfaces',
          title: 'Frontend & Multiplatform',
          description:
            'Responsive web interfaces, desktop management terminals, and cross-platform Flutter mobile applications designed for daily operational speed.',
          items: [
            { name: 'React & TypeScript', role: 'Web Applications' },
            { name: 'Flutter', role: 'iOS, Android & Cross-Platform' },
            { name: 'Tailwind CSS', role: 'Design Systems' },
            { name: 'WordPress', role: 'Editorial & Corporate CMS' },
          ],
        },
        {
          id: 'layer-backend',
          category: 'backend',
          title: 'Backend, APIs & Data',
          description:
            'Enterprise-grade backend frameworks, relational databases, and secure REST APIs built to safeguard critical operational records.',
          items: [
            { name: 'Spring Boot', role: 'Java Enterprise APIs' },
            { name: 'Symfony', role: 'PHP B2B Platforms' },
            { name: 'Node.js & Express', role: 'Service & Integration Layer' },
            { name: 'PostgreSQL & SQL', role: 'Transactional Data Integrity' },
          ],
        },
        {
          id: 'layer-automation',
          category: 'automation',
          title: 'Automation, AI & Cloud',
          description:
            'Connected workflows, intelligent document and data assistants, and resilient Amazon Web Services (AWS) and edge deployments.',
          items: [
            { name: 'Amazon Web Services (AWS)', role: 'Scalable Cloud Hosting' },
            { name: 'AI & LLM Integration', role: 'Intelligent Workflows' },
            { name: 'ERP / POS Connectors', role: 'Hardware & Payment Sync' },
            { name: 'Vercel & CI/CD', role: 'Fast Automated Delivery' },
          ],
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Let’s discuss your next digital solution.',
      subtitle:
        'Share your project goals, operational challenges, or interest in the SMP product family. We respond with practical next steps.',
      directLabel: 'Direct Business Inquiries',
      emailValue: 'contact.digilution@zohomail.com',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied to clipboard',
      responseNote: 'Typical response within one business day.',
      languagesNote: 'Consultations available in English, French, and Arabic.',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Nassim Benali',
        companyLabel: 'Company / Organization',
        companyPlaceholder: 'Optional',
        emailLabel: 'Work Email',
        emailPlaceholder: 'name@company.com',
        serviceLabel: 'Area of Interest',
        servicePlaceholder: 'Select a service or solution',
        messageLabel: 'Project Overview',
        messagePlaceholder:
          'Briefly describe what you want to build, modernize, or automate...',
        submitLabel: 'Send Inquiry',
        submittingLabel: 'Preparing Inquiry...',
        emailClientLabel: 'Or send directly via email',
        errors: {
          nameRequired: 'Please enter your name.',
          emailInvalid: 'Please enter a valid email address.',
          messageRequired: 'Please share a brief overview of your project.',
        },
        successTitle: 'Inquiry Prepared & Recorded',
        successBody:
          'Thank you. Your project brief is ready—you can also open your default email app below to dispatch it directly to contact.digilution@zohomail.com.',
        openMailClient: 'Open in Email Client',
        sendAnother: 'Submit Another Inquiry',
      },
    },
    footer: {
      navigationTitle: 'Navigation',
      solutionsTitle: 'Solutions',
      languageTitle: 'Language',
      arabicRoadmap: 'Available in English, French & Arabic',
      copyright: 'All rights reserved.',
      builtFor: 'Custom Software · Digitalization · SMP Product Family',
    },
  },
  fr: {
    meta: {
      langCode: 'fr',
      dir: 'ltr',
      title: 'Digilution – Transformer vos idées en solutions numériques',
      description:
        'Digilution conçoit des logiciels sur mesure, la digitalisation métier, l’automatisation IA, des systèmes ERP/POS et des plateformes web évolutives.',
    },
    brand: {
      name: 'Digilution',
      tagline: 'Transformer vos idées en solutions numériques.',
      descriptor: 'Ingénierie Logicielle & Transformation Digitale',
    },
    nav: {
      items: [
        { id: 'about', label: 'À propos' },
        { id: 'services', label: 'Services' },
        { id: 'solutions', label: 'Solutions' },
        { id: 'technology', label: 'Technologies' },
        { id: 'contact', label: 'Contact' },
      ],
      cta: 'Démarrer un projet',
      menuOpenLabel: 'Ouvrir le menu de navigation',
      menuCloseLabel: 'Fermer le menu de navigation',
    },
    hero: {
      kicker: 'Ingénierie Logicielle · Transformation Digitale',
      headline: 'Transformer vos idées en solutions numériques.',
      subheadline:
        'Digilution accompagne les entreprises ambitieuses pour concevoir, développer et déployer des logiciels sur mesure, des automatisations intelligentes et des plateformes de gestion durables.',
      primaryCta: 'Démarrer un projet',
      secondaryCta: 'Découvrir nos solutions',
      imageAlt: 'Bannière officielle Digilution présentant la digitalisation d’entreprise, les plateformes B2B sur mesure, les logiciels métiers, le développement web et mobile, et l’automatisation IA',
      highlights: [
        {
          index: '01',
          title: 'Développement Sur Mesure',
          detail: 'Applications web, bureau et plateformes métier dédiées',
        },
        {
          index: '02',
          title: 'Gamme SMP',
          detail: 'Solutions de gestion commerciale et points de vente',
        },
        {
          index: '03',
          title: 'Automatisation & IA',
          detail: 'Intégrations API, flux automatisés et outils intelligents',
        },
        {
          index: '04',
          title: 'Plateformes B2B',
          detail: 'Déployées en hôtellerie, sécurité maritime et commerce',
        },
      ],
    },
    about: {
      kicker: 'À propos de Digilution',
      title: 'La rigueur technique au service de vos opérations.',
      lead: 'Nous transformons vos enjeux opérationnels et processus manuels en systèmes numériques unifiés, fiables et évolutifs.',
      visionTitle: 'Vision',
      visionBody:
        'Devenir un partenaire technologique de référence permettant aux entreprises de s’appuyer sur une infrastructure numérique moderne, robuste et intuitive.',
      missionTitle: 'Mission',
      missionBody:
        'Traduire chaque besoin métier concret en logiciel maintenable et performant, en alliant architecture rigoureuse, ergonomie épurée et automatisation utile.',
      brandNoteTitle: 'Digilution & Notre Écosystème Produit',
      brandNoteBody:
        'Digilution est notre marque technologique principale et notre studio d’ingénierie sur mesure. En parallèle de plateformes dédiées comme SeaSOS, Traveilgo et Gowit, nous développons SMP, notre famille de solutions de gestion et de point de vente.',
      approachTitle: 'Notre Approche',
      principles: [
        {
          index: '01.',
          title: 'Analyse Métier & Architecture',
          description:
            'Nous cartographions vos flux réels, vos contraintes terrain et vos objectifs de croissance avant le développement afin d’aligner l’architecture sur vos équipes.',
        },
        {
          index: '02.',
          title: 'Ingénierie Modulaire & Pérenne',
          description:
            'Chaque solution repose sur un code TypeScript propre, des API structurées et des modèles de données clairs pour évoluer sereinement dans la durée.',
        },
        {
          index: '03.',
          title: 'Déploiement, Prise en Main & Suivi',
          description:
            'De la mise en production à la formation des équipes et aux évolutions continues, nous assurons l’impact quotidien de vos outils numériques.',
        },
      ],
    },
    services: {
      kicker: 'Services Clés',
      title: 'Une expertise technique complète adaptée à votre activité.',
      subtitle:
        'De la création d’une plateforme B2B spécialisée à la modernisation de vos processus internes, Digilution livre des logiciels fiables prêts pour la production.',
      inquireAction: 'Échanger sur ce service',
      items: [
        {
          id: 'custom-software',
          index: '01.',
          title: 'Développement Logiciel Sur Mesure',
          summary:
            'Applications web dédiées, logiciels desktop, portails d’entreprise et systèmes de gestion construits exactement selon vos règles métier.',
          deliverables: [
            'Applications Web',
            'Logiciels Desktop',
            'Portails B2B',
            'Gestion des Rôles',
          ],
          featured: true,
          inquiryValue: 'Développement Logiciel Sur Mesure',
        },
        {
          id: 'business-digitalization',
          index: '02.',
          title: 'Digitalisation d’Entreprise',
          summary:
            'Transformation numérique de vos flux papier, tableurs dispersés et validations manuelles vers des processus centralisés et traçables.',
          deliverables: [
            'Modernisation des Flux',
            'Dématérialisation',
            'Tableaux de Bord',
          ],
          inquiryValue: 'Digitalisation d’Entreprise',
        },
        {
          id: 'automation-ai',
          index: '03.',
          title: 'Automatisation & IA',
          summary:
            'Automatisation intelligente des tâches répétitives, interconnexion d’API tierces et intégration de briques d’IA appliquée aux opérations.',
          deliverables: [
            'Intégrations API',
            'Automatisation de Flux',
            'Assistants IA Appliqués',
          ],
          inquiryValue: 'Automatisation & IA',
        },
        {
          id: 'business-management',
          index: '04.',
          title: 'Solutions de Gestion d’Entreprise',
          summary:
            'Systèmes ERP, gestion de stock, facturation, suivi des ventes et points de vente (POS) — portés par notre gamme modulaire SMP et des modules sur mesure.',
          deliverables: [
            'ERP & Stocks',
            'Point de Vente (POS)',
            'Facturation & Ventes',
          ],
          featured: true,
          inquiryValue: 'Solutions de Gestion d’Entreprise',
        },
        {
          id: 'web-development',
          index: '05.',
          title: 'Développement Web',
          summary:
            'Sites vitrines professionnels, plateformes web responsives et interfaces B2B optimisées pour la performance, l’accessibilité et le référencement.',
          deliverables: [
            'Sites Institutionnels',
            'Plateformes Responsives',
            'SEO & Performance',
          ],
          inquiryValue: 'Développement Web',
        },
      ],
    },
    solutions: {
      kicker: 'Solutions & Projets',
      title: 'Des réalisations éprouvées sur le terrain.',
      subtitle:
        'Découvrez notre famille de produits SMP ainsi que les plateformes sur mesure et sites professionnels conçus par Digilution.',
      filters: [
        { id: 'all', label: 'Tous les projets' },
        { id: 'product-family', label: 'Gamme Produit' },
        { id: 'platform', label: 'Plateformes Sur Mesure' },
        { id: 'web', label: 'Présence Web' },
      ],
      viewDetails: 'Voir les détails',
      modalClose: 'Fermer la fiche',
      modalArchitectureLabel: 'Architecture & Périmètre',
      modalCapabilitiesLabel: 'Modules Clés Déployés',
      modalStackLabel: 'Technologies Principales',
      modalInquireCta: 'Demander une solution similaire',
      items: [
        {
          id: 'smp',
          name: 'SMP',
          classification: 'Famille de Produits Digilution',
          category: 'product-family',
          sector: 'Gestion Commerciale & Point de Vente Multi-Secteurs',
          tagline:
            'Une famille modulaire de logiciels de gestion commerciale et de caisse adaptée à différents secteurs d’activité.',
          summary:
            'Développée par Digilution comme gamme produit phare, la suite SMP réunit un noyau de gestion commun et des modules sectoriels dédiés à la restauration, aux cafés, au commerce textile, à l’artisanat et aux services.',
          architectureNote:
            'Conçue autour d’un moteur modulaire central connecté à des éditions métiers dédiées, permettant un contrôle fiable des stocks, une caisse rapide et un pilotage financier clair.',
          capabilities: [
            'Éditions dédiées : restauration, cafés, retail, artisanat et services',
            'Suivi des stocks en temps réel et alertes de seuil',
            'Encaissement point de vente rapide multi-paiements',
            'Achats fournisseurs, facturation et suivi des marges',
          ],
          technologies: ['Desktop & Web', 'SQL Relationnel', 'Matériel POS', 'Noyau Modulaire'],
          image: '/src/assets/images/smp_ecosystem_refined_1797635370771.jpg',
          imageAlt: 'Écosystème modulaire SMP présentant le noyau de gestion connecté à cinq modules sectoriels',
        },
        {
          id: 'seasos',
          name: 'SeaSOS',
          classification: 'Plateforme Client',
          category: 'platform',
          sector: 'Sécurité Maritime & Gestion d’Urgence',
          tagline:
            'Une solution de sécurité maritime en temps réel combinant application Flutter et centre de contrôle web.',
          summary:
            'SeaSOS relie les propriétaires de bateaux, les équipages et les opérateurs via une application mobile Flutter bilingue (français et arabe) et un centre web dédié aux alertes de détresse, à la carte en direct et à l’audit des interventions.',
          architectureNote:
            'Propulsée par un backend Spring Boot hébergé sur Amazon Web Services (AWS) et une application mobile multiplateforme Flutter pour garantir réactivité, suivi géospatial et haute disponibilité.',
          capabilities: [
            'Application mobile Flutter (français et arabe) pour les propriétaires',
            'Centre de contrôle web avec carte des urgences et suivi en direct',
            'API Spring Boot déployées sur Amazon Web Services (AWS)',
            'Journal d’audit complet et traçabilité chronologique des incidents',
          ],
          technologies: ['Spring Boot', 'Flutter', 'AWS (Amazon)', 'Carte en direct'],
          image: '/src/assets/images/seasos_clean_showcase_1797635207322.jpg',
          imageAlt: 'Aperçu de la plateforme SeaSOS : carte des urgences, tableau de bord et application mobile',
        },
        {
          id: 'traveilgo',
          name: 'Traveilgo',
          classification: 'Plateforme B2B',
          category: 'platform',
          sector: 'Hôtellerie & Distribution Touristique',
          tagline:
            'Une plateforme B2B de gestion hôtelière et de réservation dédiée aux agences de voyages.',
          summary:
            'Traveilgo centralise l’allocation des chambres, les tarifs contractuels et le traitement instantané des réservations entre établissements hôteliers et agences de voyages B2B.',
          architectureNote:
            'Développée avec Symfony côté backend et hébergée sur Amazon Web Services (AWS) pour gérer des plannings multi-hôtels, des grilles tarifaires saisonnières dynamiques, des plafonds d’agences et l’édition automatique de bons d’échange.',
          capabilities: [
            'Inventaire et calendrier d’allocation multi-établissements',
            'Portail agences B2B avec tarifs négociés et réservation directe',
            'Génération automatique des bons de réservation et factures',
            'Suivi du taux d’occupation et des performances partenaires',
          ],
          technologies: ['Symfony', 'React', 'AWS (Amazon)', 'PostgreSQL'],
          image: '/src/assets/images/project_rezbeds_hospitality_1797543293215.jpg',
          imageAlt: 'Interface B2B de réservation et d’allocation hôtelière Traveilgo',
        },
        {
          id: 'gowit',
          name: 'Gowit',
          classification: 'Site Vitrine',
          category: 'web',
          sector: 'Image Corporate & Présence Web',
          tagline:
            'Un site vitrine professionnel basé sur WordPress, pensé pour la clarté et la rapidité.',
          summary:
            'Gowit offre une présence en ligne épurée et responsive qui valorise l’image de marque, structure les services avec précision et simplifie la gestion autonome des contenus.',
          architectureNote:
            'Développé sur une base WordPress sur mesure optimisée pour le chargement rapide, le balisage sémantique et la visibilité sur les moteurs de recherche.',
          capabilities: [
            'Thème WordPress sur mesure et mise en page éditoriale',
            'Présentation structurée des services et réalisations',
            'Optimisation SEO technique et performance mobile',
            'Administration simple pour les équipes internes',
          ],
          technologies: ['WordPress', 'Thème Sur Mesure', 'CSS Responsive', 'SEO Technique'],
          image: '/src/assets/images/project_dowit_web_1797543291147.jpg',
          imageAlt: 'Site vitrine professionnel Gowit',
        },
      ],
    },
    technology: {
      kicker: 'Technologies',
      title: 'Des fondations techniques modernes choisies pour durer.',
      subtitle:
        'Nous sélectionnons des technologies éprouvées et maintenables, adaptées aux contraintes réelles de chaque projet.',
      filters: [
        { id: 'all', label: 'Toutes les couches' },
        { id: 'interfaces', label: 'Interfaces & Plateformes' },
        { id: 'backend', label: 'Backend & Données' },
        { id: 'automation', label: 'Automatisation & Cloud' },
      ],
      layers: [
        {
          id: 'layer-interfaces',
          category: 'interfaces',
          title: 'Frontend & Multiplateforme',
          description:
            'Interfaces web réactives, terminaux de gestion desktop et applications mobiles Flutter conçus pour la productivité quotidienne.',
          items: [
            { name: 'React & TypeScript', role: 'Applications Web' },
            { name: 'Flutter', role: 'iOS, Android & Multiplateforme' },
            { name: 'Tailwind CSS', role: 'Systèmes de Design' },
            { name: 'WordPress', role: 'Sites Corporate & CMS' },
          ],
        },
        {
          id: 'layer-backend',
          category: 'backend',
          title: 'Backend, APIs & Données',
          description:
            'Frameworks backend robustes, bases relationnelles fiables et API REST sécurisées pour vos données critiques.',
          items: [
            { name: 'Spring Boot', role: 'API Entreprise Java' },
            { name: 'Symfony', role: 'Plateformes B2B PHP' },
            { name: 'Node.js & Express', role: 'Services & Intégrations' },
            { name: 'PostgreSQL & SQL', role: 'Intégrité Transactionnelle' },
          ],
        },
        {
          id: 'layer-automation',
          category: 'automation',
          title: 'Automatisation, IA & Cloud',
          description:
            'Workflows connectés, assistants intelligents et hébergement résilient sur Amazon Web Services (AWS) et Edge.',
          items: [
            { name: 'Amazon Web Services (AWS)', role: 'Hébergement Cloud Évolutif' },
            { name: 'Intégration IA & LLM', role: 'Flux Intelligents' },
            { name: 'Connecteurs ERP / POS', role: 'Synchro Matériel & Paiement' },
            { name: 'Vercel & CI/CD', role: 'Déploiement Automatisé' },
          ],
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Parlons de votre prochain projet numérique.',
      subtitle:
        'Partagez vos objectifs, vos besoins en digitalisation ou votre intérêt pour la gamme SMP. Nous vous répondons avec des pistes concrètes.',
      directLabel: 'Contacts Professionnels Directs',
      emailValue: 'contact.digilution@zohomail.com',
      copyEmail: 'Copier l’e-mail',
      copiedEmail: 'Copié dans le presse-papiers',
      responseNote: 'Réponse habituelle sous un jour ouvré.',
      languagesNote: 'Échanges disponibles en français, en anglais et en arabe.',
      form: {
        nameLabel: 'Nom complet',
        namePlaceholder: 'Nassim Benali',
        companyLabel: 'Entreprise / Organisation',
        companyPlaceholder: 'Optionnel',
        emailLabel: 'E-mail professionnel',
        emailPlaceholder: 'nom@entreprise.com',
        serviceLabel: 'Domaine concerné',
        servicePlaceholder: 'Sélectionnez un service ou une solution',
        messageLabel: 'Description du besoin',
        messagePlaceholder:
          'Décrivez brièvement votre projet, vos objectifs ou les processus à digitaliser...',
        submitLabel: 'Envoyer la demande',
        submittingLabel: 'Préparation en cours...',
        emailClientLabel: 'Ou envoyer directement par e-mail',
        errors: {
          nameRequired: 'Veuillez renseigner votre nom.',
          emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
          messageRequired: 'Veuillez décrire brièvement votre projet.',
        },
        successTitle: 'Demande préparée et enregistrée',
        successBody:
          'Merci. Votre brief projet est prêt — vous pouvez également ouvrir votre messagerie ci-dessous pour l’envoyer directement à contact.digilution@zohomail.com.',
        openMailClient: 'Ouvrir dans la messagerie',
        sendAnother: 'Nouvelle demande',
      },
    },
    footer: {
      navigationTitle: 'Navigation',
      solutionsTitle: 'Solutions',
      languageTitle: 'Langue',
      arabicRoadmap: 'Disponible en français, anglais et arabe',
      copyright: 'Tous droits réservés.',
      builtFor: 'Logiciels Sur Mesure · Digitalisation · Gamme SMP',
    },
  },
  ar: {
    meta: {
      langCode: 'ar',
      dir: 'rtl',
      title: 'Digilution – نحوّل الأفكار إلى حلول رقمية',
      description:
        'تطوّر Digilution برمجيات مخصّصة، حلول رقمنة الأعمال، الأتمتة الذكية، أنظمة إدارة المؤسسات ونقاط البيع SMP، ومنصّات ويب وجوال قابلة للتوسّع.',
    },
    brand: {
      name: 'Digilution',
      tagline: 'نحوّل الأفكار إلى حلول رقمية.',
      descriptor: 'هندسة البرمجيات والتحوّل الرقمي',
    },
    nav: {
      items: [
        { id: 'about', label: 'من نحن' },
        { id: 'services', label: 'الخدمات' },
        { id: 'solutions', label: 'الحلول' },
        { id: 'technology', label: 'التقنيات' },
        { id: 'contact', label: 'تواصل معنا' },
      ],
      cta: 'ابدأ مشروعك',
      menuOpenLabel: 'فتح قائمة التنقّل',
      menuCloseLabel: 'إغلاق قائمة التنقّل',
    },
    hero: {
      kicker: 'هندسة البرمجيات · التحوّل الرقمي',
      headline: 'نحوّل الأفكار إلى حلول رقمية.',
      subheadline:
        'نرافق الشركات الطموحة لتصميم وتطوير ونشر برمجيات مخصّصة، وأنظمة أتمتة ذكية، ومنصّات تشغيلية متينة ومهيّأة للنمو المستدام.',
      primaryCta: 'ابدأ مشروعك',
      secondaryCta: 'استكشف حلولنا',
      imageAlt:
        'اللافتة الرسمية لشركة Digilution التي تعرض خدمات رقمنة الأعمال والمنصّات المخصّصة والبرمجيات المؤسسية وتطوير الويب والجوال والأتمتة بالذكاء الاصطناعي',
      highlights: [
        {
          index: '01',
          title: 'تطوير مخصّص',
          detail: 'تطبيقات ويب وسطح مكتب ومنصّات أعمال متكاملة',
        },
        {
          index: '02',
          title: 'مجموعة SMP',
          detail: 'حلول معيارية لإدارة الأعمال ونقاط البيع لمختلف القطاعات',
        },
        {
          index: '03',
          title: 'الأتمتة والذكاء الاصطناعي',
          detail: 'ربط واجهات API وأتمتة ذكية للعمليات اليومية',
        },
        {
          index: '04',
          title: 'منصّات B2B',
          detail: 'حلول موجهة للضيافة، السلامة البحرية، والتجارة',
        },
      ],
    },
    about: {
      kicker: 'عن Digilution',
      title: 'وضوح هندسي لإدارة العمليات التجارية المعقّدة.',
      lead: 'نردم الفجوة بين طموحك التشغيلي والتنفيذ البرمجي الموثوق، عبر تحويل الإجراءات اليدوية والأدوات المتفرّقة إلى أنظمة رقمية موحّدة وسهلة الإدارة.',
      visionTitle: 'الرؤية',
      visionBody:
        'أن نكون الشريك التقني الموثوق الذي يمكّن المؤسسات من العمل ببنية رقمية حديثة، مرنة، وسلسة الاستخدام.',
      missionTitle: 'الرسالة',
      missionBody:
        'تحويل التحدّيات الواقعية للأعمال إلى برمجيات نظيفة وقابلة للصيانة، تجمع بين متانة المعمارية ووضوح الواجهات والأتمتة العملية.',
      brandNoteTitle: 'Digilution ومنظومة منتجاتنا',
      brandNoteBody:
        'Digilution هي علامتنا التقنية الرئيسية واستوديو الهندسة المخصّصة. وإلى جانب المنصّات المطوّرة للعملاء مثل SeaSOS وTraveilgo وGowit، نطوّر ونشغّل SMP بوصفها عائلة منتجاتنا المخصّصة لإدارة الأعمال ونقاط البيع.',
      approachTitle: 'منهجية العمل',
      principles: [
        {
          index: '01.',
          title: 'التحليل التشغيلي وتصميم المعمارية',
          description:
            'ندرس سير عملك الفعلي والتحدّيات الميدانية وأهداف النمو قبل كتابة أي سطر برمجي، لضمان توافق النظام تماماً مع فرقك.',
        },
        {
          index: '02.',
          title: 'هندسة معيارية قابلة للتطوير',
          description:
            'نبني كل منصة ببنية برمجية واضحة وواجهات API منظّمة وقواعد بيانات موثّقة ليسهل تطويرها وتوسيعها على المدى الطويل.',
        },
        {
          index: '03.',
          title: 'النشر والتدريب والمتابعة المستمرة',
          description:
            'نرافقك من لحظة الإطلاق إلى تدريب الفرق وإدخال التحسينات الدورية لضمان قيمة عملية يومية وملموسة.',
        },
      ],
    },
    services: {
      kicker: 'الخدمات الأساسية',
      title: 'قدرات تقنية متكاملة مصمّمة حول عملياتك.',
      subtitle:
        'سواء كنت تطلق منصة B2B متخصّصة أو تحدّث أنظمتك الحالية، تقدّم Digilution برمجيات جاهزة للإنتاج ومبنية للموثوقية.',
      inquireAction: 'ناقش هذه الخدمة',
      items: [
        {
          id: 'custom-software',
          index: '01.',
          title: 'تطوير البرمجيات المخصّصة',
          summary:
            'تطبيقات ويب مصمّمة حسب الطلب، برامج سطح مكتب، بوابات أعمال داخلية، وأنظمة إدارة متخصّصة تتوافق مع قواعد عملك الدقيقة.',
          deliverables: [
            'تطبيقات ويب',
            'برامج سطح مكتب',
            'بوابات B2B',
            'صلاحيات متعدّدة الأدوار',
          ],
          featured: true,
          inquiryValue: 'تطوير البرمجيات المخصّصة',
        },
        {
          id: 'business-digitalization',
          index: '02.',
          title: 'رقمنة الأعمال والمؤسسات',
          summary:
            'تحويل منظم للإجراءات الورقية، والجداول المتفرّقة، والموافقات اليدوية إلى مسارات رقمية مركزية قابلة للتتبّع.',
          deliverables: [
            'تحديث سير العمل',
            'رقمنة العمليات',
            'تقارير مركزية',
          ],
          inquiryValue: 'رقمنة الأعمال والمؤسسات',
        },
        {
          id: 'automation-ai',
          index: '03.',
          title: 'الأتمتة والذكاء الاصطناعي',
          summary:
            'أتمتة ذكية للمهام المتكرّرة، وربط الأنظمة عبر واجهات API، وإدماج مزايا الذكاء الاصطناعي لتسريع اتخاذ القرار.',
          deliverables: [
            'تكامل واجهات API',
            'أتمتة العمليات',
            'مساعدات ذكاء اصطناعي',
          ],
          inquiryValue: 'الأتمتة والذكاء الاصطناعي',
        },
        {
          id: 'business-management',
          index: '04.',
          title: 'حلول إدارة الأعمال',
          summary:
            'أنظمة متكاملة للمخزون، الفوترة، المبيعات، ونقاط البيع (POS) — تعتمد على عائلة منتجاتنا المعيارية SMP وتخصيصات إضافية.',
          deliverables: [
            'إدارة المخزون والـ ERP',
            'نقاط البيع (POS)',
            'الفوترة وتحليل المبيعات',
          ],
          featured: true,
          inquiryValue: 'حلول إدارة الأعمال',
        },
        {
          id: 'web-development',
          index: '05.',
          title: 'تطوير مواقع ومنصّات الويب',
          summary:
            'مواقع تعريفية احترافية، ومنصّات متجاوبة سريعة التحميل مبنية بأحدث تقنيات الويب أو WordPress ومهيّأة لمحرّكات البحث.',
          deliverables: [
            'مواقع مؤسسية',
            'منصّات متجاوبة',
            'SEO والأداء العالي',
          ],
          inquiryValue: 'تطوير مواقع ومنصّات الويب',
        },
      ],
    },
    solutions: {
      kicker: 'الحلول والمشاريع',
      title: 'حلول برمجية عملية عبر قطاعات متعدّدة.',
      subtitle:
        'تعرّف على عائلة منتجاتنا SMP إلى جانب المنصّات المخصّصة والمواقع الاحترافية التي طوّرتها Digilution.',
      filters: [
        { id: 'all', label: 'جميع الأعمال' },
        { id: 'product-family', label: 'عائلة المنتجات' },
        { id: 'platform', label: 'منصّات مخصّصة' },
        { id: 'web', label: 'الحضور الرقمي' },
      ],
      viewDetails: 'عرض المواصفات',
      modalClose: 'إغلاق التفاصيل',
      modalArchitectureLabel: 'المعمارية ونطاق النظام',
      modalCapabilitiesLabel: 'أهم الوحدات المنجزة',
      modalStackLabel: 'التقنيات الأساسية',
      modalInquireCta: 'اطلب حلاً مشابهاً',
      items: [
        {
          id: 'smp',
          name: 'SMP',
          classification: 'عائلة منتجات Digilution',
          category: 'product-family',
          sector: 'إدارة الأعمال ونقاط البيع لعدّة قطاعات',
          tagline:
            'منظومة معيارية لبرامج إدارة الأعمال ونقاط البيع مخصّصة لقطاعات تجارية متنوّعة.',
          summary:
            'تجمع SMP بين نواة إدارة مركزية موحّدة ووحدات قطاعية مخصّصة للمطاعم، المقاهي، متاجر الملابس والتجزئة، الحرف، وشركات الخدمات ضمن تجربة سريعة ومتكاملة.',
          architectureNote:
            'مبنية حول محرّك إدارة معياري مركزي متصل بنسخ قطاعية مخصّصة، ما يوفّر ضبطاً دقيقاً للمخزون ونقاط البيع والتقارير المالية دون تعقيد الأنظمة الضخمة.',
          capabilities: [
            'إصدارات قطاعية مخصّصة: المطاعم، المقاهي، التجزئة، الحرف والخدمات',
            'متابعة فورية للمخزون وتنبيهات الحد الأدنى',
            'نقطة بيع سريعة بدعم وسائل دفع متعدّدة',
            'إدارة المشتريات والمورّدين والفوترة والهوامش',
          ],
          technologies: ['سطح مكتب وويب', 'SQL علائقية', 'مزامنة أجهزة POS', 'نواة معيارية'],
          image: '/src/assets/images/smp_ecosystem_refined_1797635370771.jpg',
          imageAlt: 'منظومة SMP المعيارية التي تضمّ النواة المركزية المتصلة بخمس وحدات قطاعية',
        },
        {
          id: 'seasos',
          name: 'SeaSOS',
          classification: 'منصّة عميل',
          category: 'platform',
          sector: 'السلامة البحرية والاستجابة للطوارئ',
          tagline:
            'منصّة سلامة بحرية في الوقت الفعلي تجمع بين تطبيق Flutter ومركز تحكّم ويب.',
          summary:
            'تربط SeaSOS بين أصحاب القوارب والطواقم ومراكز المتابعة عبر تطبيق جوال Flutter ثنائي اللغة (العربية والفرنسية) ومركز ويب حي لإدارة نداءات الاستغاثة والخريطة وسجل التدقيق.',
          architectureNote:
            'تعمل عبر واجهة خلفية مبنية بـ Spring Boot ومستضافة على Amazon Web Services (AWS)، مع تطبيق Flutter متعدّد المنصّات لضمان سرعة الاستجابة والتتبّع الجغرافي والاعتمادية العالية.',
          capabilities: [
            'تطبيق جوال Flutter (عربي وفرنسي) لأصحاب القوارب',
            'مركز تحكّم ويب مع خريطة طوارئ حية وخريطة حرارية',
            'خدمات Spring Boot مستضافة على Amazon Web Services (AWS)',
            'سجل تدقيق كامل وتتبع زمني للحوادث والتدخلات',
          ],
          technologies: ['Spring Boot', 'Flutter', 'AWS (Amazon)', 'خريطة حية'],
          image: '/src/assets/images/seasos_clean_showcase_1797635207322.jpg',
          imageAlt: 'واجهة منصة SeaSOS وتضم خريطة الطوارئ ولوحة العمليات وتطبيق الجوال',
        },
        {
          id: 'traveilgo',
          name: 'Traveilgo',
          classification: 'منصّة B2B',
          category: 'platform',
          sector: 'الضيافة وتوزيع السفر',
          tagline:
            'منصّة B2B لإدارة الفنادق وحجوزات الجملة مخصّصة لوكالات الأسفار.',
          summary:
            'تسهّل Traveilgo تخصيص الغرف وإدارة الأسعار التعاقدية وعمليات الحجز الفوري بين المؤسسات الفندقية ووكالات الأسفار من مساحة عمل واحدة واضحة.',
          architectureNote:
            'مطوّرة بإطار العمل Symfony في الواجهة الخلفية ومستضافة على Amazon Web Services (AWS) لإدارة تقاويم الغرف وقواعد التسعير الموسمية وحدود ائتمان الوكالات وإصدار القسائم تلقائياً.',
          capabilities: [
            'مخزون وتقويم تخصيص غرف متعدّد الفنادق',
            'بوابة وكالات B2B بأسعار تعاقدية وحجز فوري',
            'إصدار تلقائي لقسائم التأكيد وتتبع الحجوزات',
            'تقارير الإشغال والإيرادات عبر شركاء السفر',
          ],
          technologies: ['Symfony', 'React', 'AWS (Amazon)', 'PostgreSQL'],
          image: '/src/assets/images/project_rezbeds_hospitality_1797543293215.jpg',
          imageAlt: 'واجهة Traveilgo لإدارة الغرف وحجوزات الفنادق B2B',
        },
        {
          id: 'gowit',
          name: 'Gowit',
          classification: 'موقع تعريفي',
          category: 'web',
          sector: 'الهوية المؤسسية والحضور الرقمي',
          tagline:
            'موقع تعريفي احترافي مبني على WordPress ومصمّم للوضوح والسرعة.',
          summary:
            'يقدّم Gowit حضوراً رقمياً متجاوباً وأنيقاً يعكس موثوقية العلامة التجارية، وينظّم الخدمات بوضوح، ويمكّن الفريق الداخلي من تحديث المحتوى بسهولة تامة.',
          architectureNote:
            'مطوّر بقالب WordPress مخصّص يركّز على الشيفرة الدلالية النظيفة، وسرعة التحميل، والتوافق الكامل مع الجوال ومحرّكات البحث.',
          capabilities: [
            'قالب مؤسسي مخصّص وتصميم تحريري متجاوب',
            'عرض منظّم للخدمات والأعمال المنجزة',
            'بنية دلالية وبيانات وصفية مهيّأة للـ SEO',
            'لوحة إدارة محتوى سهلة لغير التقنيين',
          ],
          technologies: ['WordPress', 'قالب مخصّص', 'CSS متجاوب', 'SEO تقني'],
          image: '/src/assets/images/project_dowit_web_1797543291147.jpg',
          imageAlt: 'الموقع التعريفي المتجاوب Gowit',
        },
      ],
    },
    technology: {
      kicker: 'التقنيات',
      title: 'أسس هندسية حديثة مختارة للاستدامة والموثوقية.',
      subtitle:
        'نختار تقنيات راسخة وسهلة الصيانة تتناسب مع متطلبات كل مشروع، بما يضمن السرعة والأمان وتقليل التعقيد غير الضروري.',
      filters: [
        { id: 'all', label: 'جميع الطبقات' },
        { id: 'interfaces', label: 'الواجهات والمنصّات' },
        { id: 'backend', label: 'الخلفية والبيانات' },
        { id: 'automation', label: 'الأتمتة والسحابة' },
      ],
      layers: [
        {
          id: 'layer-interfaces',
          category: 'interfaces',
          title: 'الواجهات والتطبيقات متعدّدة المنصّات',
          description:
            'واجهات ويب متجاوبة وأنظمة إدارة سطح مكتب وتطبيقات Flutter للجوال مصمّمة لسرعة العمل اليومي.',
          items: [
            { name: 'React & TypeScript', role: 'تطبيقات الويب' },
            { name: 'Flutter', role: 'iOS وAndroid ومتعدّد المنصّات' },
            { name: 'Tailwind CSS', role: 'أنظمة التصميم' },
            { name: 'WordPress', role: 'المواقع المؤسسية وإدارة المحتوى' },
          ],
        },
        {
          id: 'layer-backend',
          category: 'backend',
          title: 'الأنظمة الخلفية وواجهات API والبيانات',
          description:
            'أطر عمل مؤسسية قوية وقواعد بيانات علائقية وواجهات API آمنة لحماية السجلات والعمليات الحساسة.',
          items: [
            { name: 'Spring Boot', role: 'واجهات Java المؤسسية' },
            { name: 'Symfony', role: 'منصّات PHP للأعمال B2B' },
            { name: 'Node.js & Express', role: 'طبقة الخدمات والتكامل' },
            { name: 'PostgreSQL & SQL', role: 'سلامة البيانات والمعاملات' },
          ],
        },
        {
          id: 'layer-automation',
          category: 'automation',
          title: 'الأتمتة والذكاء الاصطناعي والسحابة',
          description:
            'سير عمل متصل ومساعدات ذكية واستضافة عالية الاعتمادية على Amazon Web Services (AWS) والمنصّات الحديثة.',
          items: [
            { name: 'Amazon Web Services (AWS)', role: 'استضافة سحابية قابلة للتوسّع' },
            { name: 'AI & LLM Integration', role: 'مسارات عمل ذكية' },
            { name: 'ERP / POS Connectors', role: 'مزامنة الأجهزة والمدفوعات' },
            { name: 'Vercel & CI/CD', role: 'نشر سريع ومؤتمت' },
          ],
        },
      ],
    },
    contact: {
      kicker: 'تواصل معنا',
      title: 'لنناقش حلك الرقمي القادم.',
      subtitle:
        'شاركنا أهداف مشروعك أو تحدّياتك التشغيلية أو اهتمامك بمجموعة SMP، وسنعود إليك بخطوات عملية واضحة.',
      directLabel: 'للاستفسارات التجارية المباشرة',
      emailValue: 'contact.digilution@zohomail.com',
      copyEmail: 'نسخ البريد الإلكتروني',
      copiedEmail: 'تم النسخ',
      responseNote: 'متوسط الرد خلال يوم عمل واحد.',
      languagesNote: 'الاستشارات متاحة باللغات العربية والفرنسية والإنجليزية.',
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'نسيم بن علي',
        companyLabel: 'الشركة / المؤسسة',
        companyPlaceholder: 'اختياري',
        emailLabel: 'البريد الإلكتروني المهني',
        emailPlaceholder: 'name@company.com',
        serviceLabel: 'مجال الاهتمام',
        servicePlaceholder: 'اختر خدمة أو حلاً',
        messageLabel: 'نبذة عن المشروع',
        messagePlaceholder:
          'صف بإيجاز ما ترغب في تطويره أو تحديثه أو أتمتته...',
        submitLabel: 'إرسال الطلب',
        submittingLabel: 'جارٍ تجهيز الطلب...',
        emailClientLabel: 'أو أرسل مباشرة عبر البريد الإلكتروني',
        errors: {
          nameRequired: 'يرجى إدخال اسمك الكامل.',
          emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
          messageRequired: 'يرجى كتابة نبذة مختصرة عن مشروعك.',
        },
        successTitle: 'تم تجهيز طلبك وتسجيله',
        successBody:
          'شكراً لك. ملخّص مشروعك جاهز — يمكنك أيضاً فتح تطبيق البريد لديك أدناه لإرساله مباشرة إلى contact.digilution@zohomail.com.',
        openMailClient: 'فتح في تطبيق البريد',
        sendAnother: 'إرسال طلب جديد',
      },
    },
    footer: {
      navigationTitle: 'التنقّل',
      solutionsTitle: 'الحلول',
      languageTitle: 'اللغة',
      arabicRoadmap: 'متاح بالعربية والفرنسية والإنجليزية',
      copyright: 'جميع الحقوق محفوظة.',
      builtFor: 'برمجيات مخصّصة · رقمنة · مجموعة SMP',
    },
  },
};
