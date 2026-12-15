// src/utils/i18n/index.ts

// ✅ Ré-exporte locales, defaultLocale, namespaces, etc. depuis config.ts
export * from './config';

import frCommon from './locales/fr/common.json';
import frHero from './locales/fr/hero.json';
import frTechnologies from './locales/fr/technologies.json';
import frExperience from './locales/fr/experience.json';
import frEducation from './locales/fr/education.json';
import frProjects from './locales/fr/projects.json';
import frProjectDetails from './locales/fr/project-details.json';
import frFooter from './locales/fr/footer.json';
import frContact from './locales/fr/contact.json';

import enCommon from './locales/en/common.json';
import enHero from './locales/en/hero.json';
import enTechnologies from './locales/en/technologies.json';
import enExperience from './locales/en/experience.json';
import enEducation from './locales/en/education.json';
import enProjects from './locales/en/projects.json';
import enProjectDetails from './locales/en/project-details.json';
import enFooter from './locales/en/footer.json';
import enContact from './locales/en/contact.json';

export const resources = {
  fr: {
    common: frCommon,
    hero: frHero,
    technologies: frTechnologies,
    experience: frExperience,
    education: frEducation,
    projects: frProjects,
    'project-details': frProjectDetails,  // ✅ clé sans "s", matche config.namespaces
    footer: frFooter,
    contact: frContact,
  },
  en: {
    common: enCommon,
    hero: enHero,
    technologies: enTechnologies,
    experience: enExperience,
    education: enEducation,
    projects: enProjects,
    'project-details': enProjectDetails,
    footer: enFooter,
    contact: enContact,
  },
} as const;

