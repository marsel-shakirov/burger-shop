import i18next from 'i18next';
import { describe, expect, it } from 'vitest';

import { i18nReady } from './index';

await i18nReady;

describe('русские формы количества', () => {
  const t = i18next.getFixedT('ru', ['common', 'profile']);

  it.each([1, 21, 101])('выбирает форму one для %i', (count) => {
    expect(t('itemCount', { count })).toBe(`${count} товар`);
    expect(t('profile:bonusUnit', { count })).toBe('бонус');
  });

  it.each([2, 3, 4, 22, 104, 1.5, 0.5, 2.25])('выбирает форму few или other для %s', (count) => {
    expect(t('itemCount', { count })).toBe(`${count} товара`);
    expect(t('profile:bonusUnit', { count })).toBe('бонуса');
  });

  it.each([0, 5, 20, 100, 11, 12, 14, 111])('выбирает форму many для %i', (count) => {
    expect(t('itemCount', { count })).toBe(`${count} товаров`);
    expect(t('profile:bonusUnit', { count })).toBe('бонусов');
  });
});

describe('английские формы количества', () => {
  const t = i18next.getFixedT('en', ['common', 'profile']);

  it.each([
    [1, '1 item', 'point'],
    [0, '0 items', 'points'],
    [2, '2 items', 'points'],
    [21, '21 items', 'points'],
  ])('форматирует %i как «%s» и «%s»', (count, items, bonus) => {
    expect(t('itemCount', { count })).toBe(items);
    expect(t('profile:bonusUnit', { count })).toBe(bonus);
  });
});
