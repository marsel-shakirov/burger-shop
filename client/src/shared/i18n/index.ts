import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import { en } from './locales/en';
import { ru } from './locales/ru';

export type { ErrorMessage, FormError } from './error-message.types';
export { useErrorTranslation } from './use-error-translation';

export const supportedLanguages = ['ru', 'en'] as const;

const defaultLanguage = 'ru';
const languageStorageKey = 'burger-shop-language';

const readLanguage = () => {
  if (typeof window === 'undefined') return defaultLanguage;

  try {
    const storedLanguage = window.localStorage.getItem(languageStorageKey);
    return supportedLanguages.find((language) => language === storedLanguage) ?? defaultLanguage;
  } catch {
    return defaultLanguage;
  }
};

i18next.on('languageChanged', () => {
  if (typeof window === 'undefined') return;

  const language = i18next.resolvedLanguage ?? defaultLanguage;
  window.document.documentElement.lang = language;

  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch {
    return;
  }
});

export const i18nReady = i18next.use(initReactI18next).init({
  resources: { ru, en },
  lng: readLanguage(),
  fallbackLng: defaultLanguage,
  supportedLngs: supportedLanguages,
  ns: Object.keys(ru),
  defaultNS: 'common',
  interpolation: { escapeValue: false },
});
