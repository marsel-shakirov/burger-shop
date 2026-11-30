import type { ProfileResponse } from './profile.mapper.ts';

export const GENDERS = ['female', 'male'] as const;

export const EMPTY_PROFILE: ProfileResponse = {
  name: null,
  phone: null,
  birthDate: null,
  gender: null,
  locale: null,
};

export const MIN_BIRTH_DATE = '1900-01-01';

export const MAX_UTC_OFFSET_MS = 14 * 60 * 60 * 1000;

export const NAME_MAX_LENGTH = 50;

export const INVALID_FIELD_CODES = new Map<string, string>([
  ['name', 'invalid_name'],
  ['phone', 'invalid_phone'],
  ['birthDate', 'invalid_birth_date'],
  ['gender', 'invalid_gender'],
  ['locale', 'invalid_locale'],
]);
