import { z } from 'zod';

export const localeSchema = z.enum(['ru', 'en']).default('ru');

export type Locale = z.infer<typeof localeSchema>;
