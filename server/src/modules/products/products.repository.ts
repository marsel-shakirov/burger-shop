import { pool } from '../../db.ts';
import type { CatalogLocale } from '../../lib/catalog-locale.schema.ts';
import type { ProductRow } from './products.types.ts';

interface FindProductsParams {
  locale: CatalogLocale;
  menu?: string;
  category?: string;
  orderColumn: string;
  order: 'asc' | 'desc';
}

export async function findProducts({
  locale,
  menu,
  category,
  orderColumn,
  order,
}: FindProductsParams): Promise<ProductRow[]> {
  const conditions: string[] = [];
  const values: string[] = [locale];

  if (menu) {
    values.push(menu);
    conditions.push(`menus.slug = $${values.length}`);
  }

  if (category) {
    values.push(category);
    conditions.push(`categories.slug = $${values.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const results = await pool.query<ProductRow>(
    `SELECT products.*,
         translation.name AS translated_name,
         translation.description AS translated_description
       FROM products
       JOIN categories ON products.category_id = categories.id
       JOIN menus ON categories.menu_id = menus.id
       LEFT JOIN product_translations AS translation
         ON translation.product_id = products.id AND translation.locale = $1
       ${whereClause}
       ORDER BY products.${orderColumn} ${order}, products.id`,
    values,
  );

  return results.rows;
}
