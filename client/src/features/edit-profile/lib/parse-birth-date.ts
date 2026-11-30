import type { ErrorMessage } from '@/shared/i18n';

import { MIN_BIRTH_YEAR } from '../config/edit-profile.constants';

type BirthDateResult = { ok: true; value: string | null } | { ok: false; error: ErrorMessage };

const fail = (error: ErrorMessage): BirthDateResult => ({ ok: false, error });

const isEmpty = (value: string) => value === '';

const isIntegerInRange = (value: number, min: number, max: number) =>
  Number.isInteger(value) && value >= min && value <= max;

const pad = (value: number, length: number) => String(value).padStart(length, '0');

const toIsoDate = (year: number, month: number, day: number) =>
  `${pad(year, 4)}-${pad(month, 2)}-${pad(day, 2)}`;

const dateToIso = (date: Date) =>
  toIsoDate(date.getFullYear(), date.getMonth() + 1, date.getDate());

const getDaysInMonth = (year: number, month: number) =>
  new Date(Date.UTC(year, month, 0)).getUTCDate();

const validateDate = (day: number, month: number, year: number, today: Date): BirthDateResult => {
  const currentYear = today.getFullYear();

  if (!isIntegerInRange(year, MIN_BIRTH_YEAR, currentYear)) {
    return fail({ key: 'birthYearRange', params: { min: MIN_BIRTH_YEAR, max: currentYear } });
  }

  if (!isIntegerInRange(month, 1, 12)) {
    return fail({ key: 'birthMonthRange' });
  }

  if (!isIntegerInRange(day, 1, 31)) {
    return fail({ key: 'birthDayRange' });
  }

  const daysInMonth = getDaysInMonth(year, month);

  if (day > daysInMonth) {
    return month === 2
      ? fail({ key: 'birthFebruaryDays', params: { year, days: daysInMonth } })
      : fail({ key: 'birthMonthDays', params: { month, days: daysInMonth } });
  }

  const value = toIsoDate(year, month, day);

  if (value > dateToIso(today)) {
    return fail({ key: 'birthDateInFuture' });
  }

  return { ok: true, value };
};

export const parseBirthDate = (
  dayInput: string,
  monthInput: string,
  yearInput: string,
  today = new Date(),
): BirthDateResult => {
  const day = dayInput.trim();
  const month = monthInput;
  const year = yearInput.trim();
  const parts = [day, month, year];

  if (parts.every(isEmpty)) {
    return { ok: true, value: null };
  }

  if (parts.some(isEmpty)) {
    return fail({ key: 'birthDateIncomplete' });
  }

  return validateDate(Number(day), Number(month), Number(year), today);
};
