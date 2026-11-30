import { z } from 'zod';

import { localeSchema } from './locale.schema.ts';

export const catalogLocaleQuerySchema = z.object({
  locale: localeSchema
    .default('ru')
    .describe('Язык текстов каталога. При отсутствии перевода возвращается русский текст.'),
});

export type CatalogLocale = z.infer<typeof catalogLocaleQuerySchema>['locale'];
