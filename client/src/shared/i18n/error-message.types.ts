import type { ParseKeysWithoutVariables } from 'i18next';

import type { errors } from './locales/ru/errors';

type StaticErrorKey = Extract<ParseKeysWithoutVariables<'errors'>, keyof typeof errors>;

export type ErrorMessage =
  | { key: StaticErrorKey }
  | { key: 'passwordLength' | 'birthYearRange'; params: { min: number; max: number } }
  | { key: 'nameTooLong' | 'commentTooLong'; params: { max: number } }
  | { key: 'birthMonthDays'; params: { month: number; days: number } }
  | { key: 'birthFebruaryDays'; params: { year: number; days: number } };

export type FormError<Field extends string> = ErrorMessage & { field?: Field };
