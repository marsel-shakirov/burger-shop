export const formatOrderDate = (createdAt: string, locale = 'ru') =>
  new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(createdAt));
