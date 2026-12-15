// src/utils/i18n/config.ts

export const locales = ['fr', 'en'] as const;
export const defaultLocale = 'fr' as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
};

export const localeFlags: Record<Locale, string> = {
  fr: '🇫🇷',
  en: '🇬🇧',
};

// ✅ Source unique de vérité — doit matcher EXACTEMENT les clés de `resources` dans index.ts
export const namespaces = [
  'common',
  'hero',
  'technologies',
  'experience',
  'education',
  'projects',
  'project-details', 
  'contact',
] as const;

export type Namespace = (typeof namespaces)[number];