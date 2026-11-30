import { queryOptions } from '@tanstack/react-query';

import { createApiError, readJson, type RequestOptions } from '@/shared/api';
import type { Language } from '@/shared/i18n';

import type { Menu } from '../model/menu.types';

const MENU_STALE_TIME_MS = 1000 * 60 * 60;

const getMenus = async (locale: Language, { signal }: RequestOptions): Promise<Menu[]> => {
  const response = await fetch(`/api/menu?locale=${locale}`, { signal });

  if (!response.ok) {
    throw await createApiError(response);
  }

  return readJson<Menu[]>(response);
};

export const menusQueryOptions = (locale: Language) =>
  queryOptions({
    queryKey: ['menus', locale],
    queryFn: ({ signal }) => getMenus(locale, { signal }),
    staleTime: MENU_STALE_TIME_MS,
  });
