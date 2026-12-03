import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import i18next from 'i18next';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { Product } from '@/entities/product';
import type { Promo } from '@/entities/promo';
import { setSessionUser } from '@/entities/session';
import { routes } from '@/shared/config';
import { type ApiHandlers, json, stubApi } from '@/shared/testing';

import { App } from './app';

const user = { id: 'user-1', email: 'user@example.com' };

const guestApi: ApiHandlers = {
  'GET /api/auth/session': json({ user: null }),
  'GET /api/products': json([]),
};

const emptyProfile = { name: null, phone: null, birthDate: null, gender: null, locale: null };

const renderAt = (path: string) => {
  window.history.replaceState(null, '', path);

  return render(<App />);
};

afterEach(async () => {
  setSessionUser(null);
  vi.unstubAllGlobals();
  await act(async () => {
    await i18next.changeLanguage('ru');
  });
});

describe('App', () => {
  it('открывает карточку бургера по клику на витринный слайд', async () => {
    const burger: Product = {
      id: 1,
      name: 'Тройной Чизбургер Три Сыра',
      description: 'Три говяжьи котлеты и три сыра.',
      price: 300,
      amount: 200,
      rating: 5,
      popularity: 1,
      categoryId: 1,
      imageUrl: '/burger.webp',
      imageSrcSet: '',
      unit: 'g',
    };
    const showcase: Promo = {
      id: 2,
      kind: 'showcase',
      title: 'Тройной. С тремя сырами',
      description: burger.description,
      terms: '',
      theme: 'mustard',
      ctaLabel: 'Открыть бургер',
      link: { menu: 'burgers', category: 'beef', productId: burger.id },
    };
    stubApi({
      ...guestApi,
      'GET /api/menu': json([
        {
          id: 1,
          slug: 'burgers',
          name: 'Бургеры',
          categories: [{ id: 1, slug: 'beef', name: 'Говядина' }],
        },
      ]),
      'GET /api/products': json([burger]),
      'GET /api/promos': json([showcase]),
    });

    renderAt(routes.home);

    const slide = await screen.findByRole('link', { name: showcase.title });
    expect(screen.getByText('Открыть бургер')).toBeDefined();
    fireEvent.click(slide);

    expect(await screen.findByRole('dialog', { name: burger.name })).toBeDefined();
  });

  it('показывает шапку, навигацию и страницу по адресу', async () => {
    stubApi(guestApi);

    renderAt(routes.cart);

    expect(screen.getByRole('link', { name: /burger shop/ }).getAttribute('href')).toBe(
      routes.home,
    );
    expect(screen.getAllByRole('navigation', { name: 'Основная навигация' })).toHaveLength(2);
    expect(await screen.findByText('Пока пусто')).toBeDefined();
  });

  it('неизвестный адрес показывает 404 со ссылкой на главную и без шапки', () => {
    stubApi(guestApi);

    renderAt('/unknown');

    expect(screen.getByRole('heading', { name: 'Ошибка 404' })).toBeDefined();
    expect(
      screen.getByRole('link', { name: 'Перейти на главную страницу' }).getAttribute('href'),
    ).toBe(routes.home);
    expect(screen.queryByRole('link', { name: /burger shop/ })).toBeNull();
  });

  it('гостя из профиля перенаправляет на вход', async () => {
    stubApi(guestApi);

    renderAt(routes.profile);

    expect(await screen.findByRole('heading', { name: 'Вход в профиль' })).toBeDefined();
    expect(window.location.pathname).toBe(routes.login);
    expect(screen.getByRole('link', { name: 'Создать профиль' }).getAttribute('href')).toBe(
      routes.register,
    );
  });

  it('после входа открывает профиль на сохранённом языке пользователя', async () => {
    stubApi({
      ...guestApi,
      'POST /api/auth/sign-in': json({ user }),
      'GET /api/profile': json({ ...emptyProfile, name: 'Анна', locale: 'en' }),
      'GET /api/favorites': json({ productIds: [] }),
      'GET /api/cart': json({ items: [] }),
      'GET /api/bonus': json({ balance: 0, transactions: [] }),
    });
    renderAt(routes.login);

    fireEvent.change(await screen.findByLabelText('Email'), { target: { value: user.email } });
    fireEvent.change(screen.getByLabelText('Пароль'), { target: { value: 'secret' } });
    fireEvent.submit(screen.getByRole('button', { name: 'Войти' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Анна' })).toBeDefined();
    expect(await screen.findByRole('link', { name: 'Edit personal details' })).toBeDefined();
    expect(window.location.pathname).toBe(routes.profile);
  });
});

describe('App: выбор языка', () => {
  it('применяет язык аккаунта при открытии любой страницы', async () => {
    stubApi({
      ...guestApi,
      'GET /api/auth/session': json({ user: { ...user, id: 'saved-language' } }),
      'GET /api/profile': json({ ...emptyProfile, locale: 'en' }),
      'GET /api/favorites': json({ productIds: [] }),
      'GET /api/cart': json({ items: [] }),
    });
    renderAt(routes.cart);

    expect(await screen.findByRole('heading', { level: 1, name: 'Cart' })).toBeDefined();
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('burger-shop-language')).toBe('en');
  });

  it.each([
    ['гостя', null],
    ['аккаунта без настройки', { ...user, id: 'no-saved-language' }],
  ] as const)('сохраняет язык устройства для %s', async (_scenario, sessionUser) => {
    await act(async () => {
      await i18next.changeLanguage('en');
    });
    const loadProfile = vi.fn(json(emptyProfile));
    stubApi({
      ...guestApi,
      'GET /api/auth/session': json({ user: sessionUser }),
      'GET /api/profile': loadProfile,
      'GET /api/favorites': json({ productIds: [] }),
      'GET /api/cart': json({ items: [] }),
    });
    renderAt(routes.cart);

    expect(
      await screen.findByRole('heading', { name: 'You haven’t picked anything yet' }),
    ).toBeDefined();
    if (sessionUser) await waitFor(() => expect(loadProfile).toHaveBeenCalled());
    else expect(loadProfile).not.toHaveBeenCalled();
    expect(await screen.findByRole('heading', { level: 1, name: 'Cart' })).toBeDefined();
    expect(document.documentElement.lang).toBe('en');
  });
});
