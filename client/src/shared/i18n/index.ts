import i18next from 'i18next';
import { initReactI18next, useTranslation } from 'react-i18next';

import { en } from './locales/en';
import { ru } from './locales/ru';

export type { ErrorMessage, FormError } from './error-message.types';
export { useErrorTranslation } from './use-error-translation';

export const supportedLanguages = ['ru', 'en'] as const;
export type Language = (typeof supportedLanguages)[number];

const defaultLanguage = 'ru';
const languageStorageKey = 'burger-shop-language';

const resolveLanguage = (value: string | null | undefined): Language =>
  supportedLanguages.find((language) => language === value) ?? defaultLanguage;

export const useLanguage = (): Language => {
  const { i18n } = useTranslation();
  return resolveLanguage(i18n.resolvedLanguage);
};

const readLanguage = () => {
  if (typeof window === 'undefined') return defaultLanguage;

  try {
    return resolveLanguage(window.localStorage.getItem(languageStorageKey));
  } catch {
    return defaultLanguage;
  }
};

i18next.on('languageChanged', () => {
  if (typeof window === 'undefined') return;

  const language = resolveLanguage(i18next.resolvedLanguage);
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
