import { type QueryClient, useQuery, useQueryClient } from '@tanstack/react-query';

import { type Language, useLanguage } from '@/shared/i18n';

import { productsQueryKey, productsQueryOptions } from '../api/products-query-options';
import { ALL_PRODUCTS_PARAMS } from '../config/product.constants';
import type { Product } from './product.types';

const getProductsFromLoadedCatalogs = (queryClient: QueryClient, locale: Language) =>
  queryClient
    .getQueriesData<Product[]>({ queryKey: productsQueryKey(locale) })
    .flatMap(([, products]) => products ?? []);

export const useProduct = (productId: number | undefined) => {
  const queryClient = useQueryClient();
  const locale = useLanguage();

  return useQuery({
    ...productsQueryOptions(ALL_PRODUCTS_PARAMS, locale),
    enabled: productId !== undefined,
    select: (products) => products.find((product) => product.id === productId),
    placeholderData: () => getProductsFromLoadedCatalogs(queryClient, locale),
  });
};
