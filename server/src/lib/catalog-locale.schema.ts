import { z } from 'zod';

export const catalogLocaleQuerySchema = z.object({
  locale: z
    .enum(['ru', 'en'])
    .default('ru')
    .describe('Язык текстов каталога. При отсутствии перевода возвращается русский текст.'),
});

export type CatalogLocale = z.infer<typeof catalogLocaleQuerySchema>['locale'];
