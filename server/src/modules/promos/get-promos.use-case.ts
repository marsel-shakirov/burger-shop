import type { CatalogLocale } from '../../lib/catalog-locale.schema.ts';
import { toPromoResponse } from './promos.mapper.ts';
import { findActivePromos } from './promos.repository.ts';

export async function getPromosUseCase(locale: CatalogLocale) {
  const rows = await findActivePromos(locale);

  return rows.map(toPromoResponse);
}
