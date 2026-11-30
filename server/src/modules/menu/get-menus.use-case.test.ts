import { describe, expect, it, vi } from 'vitest';

import { getMenusUseCase } from './get-menus.use-case.ts';
import { findMenus } from './menus.repository.ts';

vi.mock('./menus.repository.ts', () => ({ findMenus: vi.fn() }));

describe('getMenusUseCase', () => {
  it('переводит меню и категории, используя русские названия при отсутствии перевода', async () => {
    vi.mocked(findMenus).mockResolvedValue([
      {
        id: 1,
        slug: 'burgers',
        name: 'Бургеры',
        translatedName: 'Burgers',
        categories: [
          { id: 1, slug: 'classic', name: 'Классические', translatedName: 'Classic' },
          { id: 2, slug: 'fish', name: 'Рыба', translatedName: null },
        ],
      },
      { id: 2, slug: 'drinks', name: 'Напитки', translatedName: null, categories: [] },
    ]);

    await expect(getMenusUseCase('en')).resolves.toEqual([
      {
        id: 1,
        slug: 'burgers',
        name: 'Burgers',
        categories: [
          { id: 1, slug: 'classic', name: 'Classic' },
          { id: 2, slug: 'fish', name: 'Рыба' },
        ],
      },
      { id: 2, slug: 'drinks', name: 'Напитки', categories: [] },
    ]);
    expect(findMenus).toHaveBeenCalledWith('en');
  });
});
