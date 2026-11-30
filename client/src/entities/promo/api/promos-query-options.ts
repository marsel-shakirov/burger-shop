import { queryOptions } from '@tanstack/react-query';

import { createApiError, readJson, type RequestOptions } from '@/shared/api';
import type { Language } from '@/shared/i18n';

import type { Promo } from '../model/promo.types';

const PROMOS_STALE_TIME_MS = 1000 * 60 * 60;

const getPromos = async (locale: Language, { signal }: RequestOptions): Promise<Promo[]> => {
  const response = await fetch(`/api/promos?locale=${locale}`, { signal });

  if (!response.ok) {
    throw await createApiError(response);
  }

  return readJson<Promo[]>(response);
};

export const promosQueryOptions = (locale: Language) =>
  queryOptions({
    queryKey: ['promos', locale],
    queryFn: ({ signal }) => getPromos(locale, { signal }),
    staleTime: PROMOS_STALE_TIME_MS,
  });
