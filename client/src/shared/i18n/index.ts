import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import { en } from './locales/en';
import { ru } from './locales/ru';

export type { ErrorMessage, FormError } from './error-message.types';
export { useErrorTranslation } from './use-error-translation';

export const i18nReady = i18next.use(initReactI18next).init({
  resources: { ru, en },
  lng: 'ru',
  fallbackLng: 'ru',
  supportedLngs: ['ru', 'en'],
  ns: Object.keys(ru),
  defaultNS: 'common',
  interpolation: { escapeValue: false },
});
