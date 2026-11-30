const birthDayOptions = {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
} satisfies Intl.DateTimeFormatOptions;

const formatDate = (value: string, locale: string, options: Intl.DateTimeFormatOptions) => {
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(date.valueOf())
    ? value
    : new Intl.DateTimeFormat(locale, options).format(date);
};

export const formatBirthDay = (birthDate: string, locale = 'ru') =>
  formatDate(birthDate, locale, birthDayOptions);

export const formatBirthDate = (birthDate: string, locale = 'ru') =>
  formatDate(birthDate, locale, { ...birthDayOptions, year: 'numeric' }).replace(/\s+г\.$/u, '');
