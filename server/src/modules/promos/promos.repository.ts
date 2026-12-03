import { pool } from '../../db.ts';
import type { CatalogLocale } from '../../lib/catalog-locale.schema.ts';
import type { PromoRow } from './promos.types.ts';

export async function findActivePromos(locale: CatalogLocale): Promise<PromoRow[]> {
  const result = await pool.query<PromoRow>(
    `SELECT
       promos.id,
       promos.kind,
       promos.title,
       promos.description,
       promos.terms,
       promos.theme,
       promos.image_path,
       ARRAY(
         SELECT display_products.image_path
         FROM promo_display_products
         JOIN products AS display_products ON display_products.id = promo_display_products.product_id
         WHERE promo_display_products.promo_id = promos.id
           AND display_products.image_path IS NOT NULL
         ORDER BY promo_display_products.position
       ) AS display_image_paths,
       promos.value,
       promos.value_caption,
       promos.code,
       promos.cta_label,
       promos.product_id,
       CASE WHEN translation.promo_id IS NOT NULL THEN json_build_object(
         'title', translation.title,
         'description', translation.description,
         'terms', translation.terms,
         'value', translation.value,
         'value_caption', translation.value_caption,
         'cta_label', translation.cta_label
       ) END AS translation,
       COALESCE(menus.slug, category_menus.slug, product_menus.slug) AS menu_slug,
       COALESCE(categories.slug, product_categories.slug) AS category_slug
     FROM promos
     LEFT JOIN promo_translations AS translation
       ON translation.promo_id = promos.id AND translation.locale = $1
     LEFT JOIN products ON products.id = promos.product_id
     LEFT JOIN categories AS product_categories ON product_categories.id = products.category_id
     LEFT JOIN menus AS product_menus ON product_menus.id = product_categories.menu_id
     LEFT JOIN categories ON categories.id = promos.category_id
     LEFT JOIN menus AS category_menus ON category_menus.id = categories.menu_id
     LEFT JOIN menus ON menus.id = promos.menu_id
     WHERE promos.starts_at <= now()
       AND (promos.ends_at IS NULL OR promos.ends_at > now())
     ORDER BY promos.sort_order, promos.id`,
    [locale],
  );

  return result.rows;
}
