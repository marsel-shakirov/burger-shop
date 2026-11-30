import type { Language } from '@/shared/i18n';

import type { GENDERS } from '../config/profile.constants';

export type Gender = (typeof GENDERS)[number];

export interface Profile {
  name: string | null;
  phone: string | null;
  birthDate: string | null;
  gender: Gender | null;
  locale: Language | null;
}
