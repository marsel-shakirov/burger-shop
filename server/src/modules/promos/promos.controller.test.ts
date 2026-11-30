import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';

import app from '../../app.ts';
import { getPromosUseCase } from './get-promos.use-case.ts';

vi.mock('./get-promos.use-case.ts', () => ({ getPromosUseCase: vi.fn() }));

describe('GET /api/promos', () => {
  it('отдаёт акции без сессии', async () => {
    const promos = [{ id: 1, title: 'Скидка', kind: 'coupon', code: 'BURGER20' }];
    vi.mocked(getPromosUseCase).mockResolvedValue(
      promos as Awaited<ReturnType<typeof getPromosUseCase>>,
    );

    const response = await request(app).get('/api/promos');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(promos);
    expect(getPromosUseCase).toHaveBeenCalledWith('ru');
  });

  it('передаёт английскую локаль и возвращает переведённую акцию', async () => {
    const promos = [
      {
        id: 1,
        title: 'Burger offer',
        description: 'Save on burgers',
        terms: 'Weekdays only',
        theme: 'mustard',
        kind: 'coupon',
        value: '-20%',
        valueCaption: 'off burgers',
        code: 'BURGER20',
      },
    ] as Awaited<ReturnType<typeof getPromosUseCase>>;
    vi.mocked(getPromosUseCase).mockResolvedValue(promos);

    const response = await request(app).get('/api/promos?locale=en');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(promos);
    expect(getPromosUseCase).toHaveBeenCalledWith('en');
  });

  it.each(['?locale=de', '?locale=ru&locale=en'])('отклоняет локаль %s', async (query) => {
    const response = await request(app).get(`/api/promos${query}`);

    expect(response.status).toBe(400);
    expect(getPromosUseCase).not.toHaveBeenCalled();
  });
});
