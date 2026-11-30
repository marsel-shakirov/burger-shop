import { useQuery } from '@tanstack/react-query';

import { ALL_PRODUCTS_PARAMS, productsQueryOptions } from '@/entities/product';
import { useLanguage } from '@/shared/i18n';

import { getCategoryLeaders } from '../lib/get-category-leaders';

const SUGGESTIONS_COUNT = 6;

export const useCartSuggestions = () => {
  const locale = useLanguage();
  const { data: products = [] } = useQuery(productsQueryOptions(ALL_PRODUCTS_PARAMS, locale));
  return getCategoryLeaders(products, SUGGESTIONS_COUNT);
};
