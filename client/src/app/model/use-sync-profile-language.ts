import { useQuery } from '@tanstack/react-query';
import i18next from 'i18next';
import { useEffect } from 'react';

import { profileQueryOptions } from '@/entities/profile';
import { getSessionState, useSessionUser } from '@/entities/session';

export const useSyncProfileLanguage = () => {
  const userId = useSessionUser()?.id;
  const { data } = useQuery({
    ...profileQueryOptions(userId ?? ''),
    enabled: Boolean(userId),
  });
  const locale = data?.locale;

  useEffect(() => {
    if (
      userId &&
      locale &&
      getSessionState().user?.id === userId &&
      i18next.resolvedLanguage !== locale
    ) {
      void i18next.changeLanguage(locale);
    }
  }, [locale, userId]);
};
