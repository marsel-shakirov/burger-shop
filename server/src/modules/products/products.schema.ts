import { z } from 'zod';

import { catalogLocaleQuerySchema } from '../../lib/catalog-locale.schema.ts';

const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const getProductsQuerySchema = z.object({
  ...catalogLocaleQuerySchema.shape,
  menu: slugSchema.optional(),
  category: slugSchema.optional(),
  sort: z.enum(['popularity', 'price', 'rating']).default('rating'),
  order: z.enum(['asc', 'desc']).default('desc'),
});

export type GetProductQuery = z.infer<typeof getProductsQuerySchema>;
