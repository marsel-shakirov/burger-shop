import { pool } from '../../db.ts';
import type { CatalogLocale } from '../../lib/catalog-locale.schema.ts';

interface MenuRow {
  id: number;
  slug: string;
  name: string;
  translatedName: string | null;
  categories: { id: number; slug: string; name: string; translatedName: string | null }[];
}

export async function findMenus(locale: CatalogLocale): Promise<MenuRow[]> {
  const result = await pool.query<MenuRow>(
    `SELECT
       menus.id,
       menus.slug,
       menus.name,
       menu_translation.name AS "translatedName",
       COALESCE(
         json_agg(
           json_build_object(
             'id', categories.id,
             'slug', categories.slug,
             'name', categories.name,
             'translatedName', category_translation.name
           )
           ORDER BY categories.id
         ) FILTER (WHERE categories.id IS NOT NULL),
         '[]'
       ) AS categories
     FROM menus
     LEFT JOIN menu_translations AS menu_translation
       ON menu_translation.menu_id = menus.id AND menu_translation.locale = $1
     LEFT JOIN categories ON categories.menu_id = menus.id
     LEFT JOIN category_translations AS category_translation
       ON category_translation.category_id = categories.id AND category_translation.locale = $1
     GROUP BY menus.id, menu_translation.name
     ORDER BY menus.id`,
    [locale],
  );

  return result.rows;
}
