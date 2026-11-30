import type { CatalogLocale } from '../../lib/catalog-locale.schema.ts';
import { findMenus } from './menus.repository.ts';

export async function getMenusUseCase(locale: CatalogLocale) {
  const menus = await findMenus(locale);

  return menus.map(({ id, slug, name, translatedName, categories }) => ({
    id,
    slug,
    name: translatedName ?? name,
    categories: categories.map(({ id, slug, name, translatedName }) => ({
      id,
      slug,
      name: translatedName ?? name,
    })),
  }));
}
