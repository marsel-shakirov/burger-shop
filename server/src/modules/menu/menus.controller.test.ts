import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

import app from '../../app.ts';
import { getMenusUseCase } from './get-menus.use-case.ts';

vi.mock('./get-menus.use-case.ts', () => ({ getMenusUseCase: vi.fn() }));

describe('GET /api/menu', () => {
  it('отдаёт меню без сессии', async () => {
    const menus = [{ id: 1, slug: 'burgers', name: 'Бургеры', categories: [] }];
    vi.mocked(getMenusUseCase).mockResolvedValue(menus);

    const response = await request(app).get('/api/menu');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(menus);
    expect(getMenusUseCase).toHaveBeenCalledWith('ru');
  });

  it('передаёт английскую локаль и возвращает переведённое меню', async () => {
    const menus = [
      {
        id: 1,
        slug: 'burgers',
        name: 'Burgers',
        categories: [{ id: 1, slug: 'beef', name: 'Beef' }],
      },
    ];
    vi.mocked(getMenusUseCase).mockResolvedValue(menus);

    const response = await request(app).get('/api/menu?locale=en');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(menus);
    expect(getMenusUseCase).toHaveBeenCalledWith('en');
  });

  it.each(['?locale=de', '?locale=ru&locale=en'])('отклоняет локаль %s', async (query) => {
    const response = await request(app).get(`/api/menu${query}`);

    expect(response.status).toBe(400);
    expect(getMenusUseCase).not.toHaveBeenCalled();
  });
});
