import i18next from 'i18next';
import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllGlobals();
});

it('восстанавливает сохранённый язык при запуске приложения', async () => {
  const documentElement = { lang: 'ru' };
  const preference = new Map([['burger-shop-language', 'en']]);

  vi.stubGlobal('window', {
    document: { documentElement },
    localStorage: {
      getItem: (key: string) => preference.get(key) ?? null,
      setItem: (key: string, value: string) => preference.set(key, value),
    },
  });

  const { i18nReady } = await import('./index');
  const t = await i18nReady;

  expect(i18next.resolvedLanguage).toBe('en');
  expect(documentElement.lang).toBe('en');
  expect(t('loadingPage')).toBe('Loading page…');
});
