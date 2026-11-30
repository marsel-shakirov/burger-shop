import { describe, expect, it } from 'vitest';

import { toProductImage } from '../../lib/product-image.ts';
import { toProductResponse } from './products.mapper.ts';

const product = {
  id: 1,
  name: 'Классический',
  description: 'Говядина, сыр, соус',
  price: 390,
  amount: 250,
  unit: 'g',
  rating: 4.8,
  popularity: 120,
  category_id: 3,
  image_path: 'burgers/classic',
} as const;

describe('toProductResponse', () => {
  it('возвращает исходный текст и картинки при отсутствии перевода', () => {
    expect(
      toProductResponse({
        ...product,
        translated_name: null,
        translated_description: null,
      }),
    ).toEqual({
      id: 1,
      name: 'Классический',
      description: 'Говядина, сыр, соус',
      price: 390,
      amount: 250,
      unit: 'g',
      rating: 4.8,
      popularity: 120,
      categoryId: 3,
      ...toProductImage('burgers/classic'),
    });
  });

  it('подставляет переведённое название и описание', () => {
    expect(
      toProductResponse({
        ...product,
        translated_name: 'Classic',
        translated_description: 'Beef, cheese, sauce',
      }),
    ).toMatchObject({ id: 1, name: 'Classic', description: 'Beef, cheese, sauce', price: 390 });
  });
});
