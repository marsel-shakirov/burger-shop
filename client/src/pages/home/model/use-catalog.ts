import { useQuery } from '@tanstack/react-query';

import { menusQueryOptions } from '@/entities/menu';
import { ALL_PRODUCTS_PARAMS, productsQueryOptions } from '@/entities/product';
import { useLanguage } from '@/shared/i18n';

import { groupProductsByCatalog } from '../lib/group-products-by-catalog';

export const useCatalog = () => {
  const locale = useLanguage();
  const menus = useQuery(menusQueryOptions(locale));
  const products = useQuery(productsQueryOptions(ALL_PRODUCTS_PARAMS, locale));

  const groups =
    menus.data && products.data ? groupProductsByCatalog(menus.data, products.data) : undefined;

  return { menus, products, groups };
};

export type CatalogData = ReturnType<typeof useCatalog>;
