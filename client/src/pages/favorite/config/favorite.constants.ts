import { PRODUCT_SORT_BY } from '@/entities/product';

import type { FavoriteSorting, SortOption } from '../model/favorite-sorting.types';

export const FAVORITE_SORT_BY = ['added', ...PRODUCT_SORT_BY] as const;

export const DEFAULT_FAVORITE_SORTING: FavoriteSorting = { sort: 'added', order: 'desc' };

export const FAVORITE_SORT_OPTIONS = [
  { sort: 'added', order: 'desc', labelKey: 'recent' },
  { sort: 'popularity', order: 'desc', labelKey: 'popular' },
  { sort: 'rating', order: 'desc', labelKey: 'topRated' },
  { sort: 'price', order: 'asc', labelKey: 'lowPrice' },
  { sort: 'price', order: 'desc', labelKey: 'highPrice' },
] as const satisfies readonly SortOption[];
