import { useTranslation } from 'react-i18next';

import type { ErrorMessage } from './error-message.types';

export const useErrorTranslation = () => {
  const { t } = useTranslation('errors');

  return (error?: ErrorMessage | null) => {
    if (!error) return undefined;

    switch (error.key) {
      case 'passwordLength':
      case 'birthYearRange':
        return t(error.key, error.params);
      case 'nameTooLong':
      case 'commentTooLong':
        return t(error.key, error.params);
      case 'birthMonthDays':
        return t(error.key, error.params);
      case 'birthFebruaryDays':
        return t(error.key, error.params);
      default:
        return t(error.key);
    }
  };
};
