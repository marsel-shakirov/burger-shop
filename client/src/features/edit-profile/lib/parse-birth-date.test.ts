import { describe, expect, it } from 'vitest';

import { parseBirthDate } from './parse-birth-date';

const today = new Date(2026, 4, 15);

describe('parseBirthDate: заполнение полей', () => {
  it('возвращает null, если все поля пустые', () => {
    expect(parseBirthDate('', '', '', today)).toEqual({ ok: true, value: null });
  });

  it('считает поля из пробелов пустыми', () => {
    expect(parseBirthDate('  ', '', '   ', today)).toEqual({ ok: true, value: null });
  });

  it.each([
    ['день', '', '3', '1990'],
    ['месяц', '7', '', '1990'],
    ['год', '7', '3', ''],
  ])('требует заполнить все поля, если не указан %s', (_field, day, month, year) => {
    expect(parseBirthDate(day, month, year, today)).toEqual({
      ok: false,
      error: { key: 'birthDateIncomplete' },
    });
  });

  it('возвращает дату в формате ISO с ведущими нулями', () => {
    expect(parseBirthDate('7', '3', '1990', today)).toEqual({ ok: true, value: '1990-03-07' });
  });

  it('обрезает пробелы вокруг дня и года', () => {
    expect(parseBirthDate(' 7 ', '3', ' 1990 ', today)).toEqual({
      ok: true,
      value: '1990-03-07',
    });
  });
});

describe('parseBirthDate: диапазоны года, месяца и дня', () => {
  it.each(['1899', '2027', '19a0', '1990.5'])('отклоняет год %s', (year) => {
    expect(parseBirthDate('7', '3', year, today)).toEqual({
      ok: false,
      error: { key: 'birthYearRange', params: { min: 1900, max: 2026 } },
    });
  });

  it('принимает минимальную дату 1 января 1900 года', () => {
    expect(parseBirthDate('1', '1', '1900', today)).toEqual({ ok: true, value: '1900-01-01' });
  });

  it.each(['0', '13', 'abc', '1.5'])('отклоняет месяц %s', (month) => {
    expect(parseBirthDate('7', month, '1990', today)).toEqual({
      ok: false,
      error: { key: 'birthMonthRange' },
    });
  });

  it.each(['0', '32', 'abc', '1.5'])('отклоняет день %s', (day) => {
    expect(parseBirthDate(day, '3', '1990', today)).toEqual({
      ok: false,
      error: { key: 'birthDayRange' },
    });
  });

  it('проверяет год раньше месяца и дня', () => {
    expect(parseBirthDate('40', '13', '1800', today)).toEqual({
      ok: false,
      error: { key: 'birthYearRange', params: { min: 1900, max: 2026 } },
    });
  });

  it('проверяет месяц раньше дня', () => {
    expect(parseBirthDate('40', '13', '1990', today)).toEqual({
      ok: false,
      error: { key: 'birthMonthRange' },
    });
  });
});

describe('parseBirthDate: календарь', () => {
  it('отклоняет 31-е число в месяце из 30 дней', () => {
    expect(parseBirthDate('31', '4', '1990', today)).toEqual({
      ok: false,
      error: { key: 'birthMonthDays', params: { month: 4, days: 30 } },
    });
  });

  it('отклоняет 29 февраля в невисокосный год и называет год', () => {
    expect(parseBirthDate('29', '2', '2023', today)).toEqual({
      ok: false,
      error: { key: 'birthFebruaryDays', params: { year: 2023, days: 28 } },
    });
  });

  it('принимает 29 февраля в високосный год', () => {
    expect(parseBirthDate('29', '2', '2024', today)).toEqual({ ok: true, value: '2024-02-29' });
  });

  it('принимает сегодняшнюю дату', () => {
    expect(parseBirthDate('15', '5', '2026', today)).toEqual({ ok: true, value: '2026-05-15' });
  });

  it('отклоняет дату в будущем в текущем году', () => {
    expect(parseBirthDate('16', '5', '2026', today)).toEqual({
      ok: false,
      error: { key: 'birthDateInFuture' },
    });
  });
});
