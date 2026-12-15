// src/components/I18nProvider.tsx
'use client';

import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { Locale, defaultLocale } from '@/utils/i18n/config';
import { resources, namespaces } from '@/utils/i18n';

const i18nInstance = i18n.createInstance();
let initialized = false;

function ensureInit(locale: Locale) {
  if (!initialized) {
    i18nInstance.use(initReactI18next).init({
      lng: locale,
      fallbackLng: defaultLocale,
      ns: namespaces,
      defaultNS: 'common',
      resources,
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
      initImmediate: false,
    });
    initialized = true;
  }
  return i18nInstance;
}

export default function I18nProvider({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const instance = ensureInit(locale);

  // ✅ changeLanguage dans un useEffect → pas pendant le rendu
  useEffect(() => {
    if (instance.language !== locale) {
      instance.changeLanguage(locale);
    }
  }, [locale, instance]);

  return <I18nextProvider i18n={instance}>{children}</I18nextProvider>;
}