import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import i18next from 'i18next';
import { Route, Routes } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { Profile } from '@/entities/profile';
import { setSessionUser } from '@/entities/session';
import { routes } from '@/shared/config';
import { type ApiHandlers, createWrapper, json, pending, stubApi } from '@/shared/testing';

import { ProfileSettingsPage } from '../settings/profile-settings-page';
import { ProfilePage } from './profile-page';

const user = { id: 'user-1', email: 'user@example.com' };

const profile: Profile = { name: 'Анна', phone: null, birthDate: null, gender: null, locale: null };

const bonus = {
  balance: 150,
  transactions: [
    { id: 't1', amount: 100, title: 'Приветственный бонус', createdAt: '2026-01-01' },
    { id: 't2', amount: 50, title: 'За отзыв', createdAt: '2026-02-01' },
  ],
};

const api: ApiHandlers = {
  'GET /api/profile': json(profile),
  'GET /api/bonus': json(bonus),
  'GET /api/favorites': json({ productIds: [1, 2] }),
};

const renderPage = () => render(<ProfilePage />, { wrapper: createWrapper() });

beforeEach(() => {
  setSessionUser(user);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ProfilePage', () => {
  it('пока профиль загружается, показывает скелетон', () => {
    stubApi({ ...api, 'GET /api/profile': pending });

    renderPage();

    expect(screen.getByLabelText('Загрузка профиля')).toBeDefined();
    expect(screen.getByRole('button', { name: 'Выйти из профиля' })).toBeDefined();
  });

  it('показывает имя и отдельную ссылку на редактирование', async () => {
    stubApi(api);

    renderPage();

    expect(await screen.findByRole('heading', { level: 1, name: 'Анна' })).toBeDefined();
    const editLink = screen.getByRole('link', { name: 'Изменить личные данные' });
    expect(editLink.getAttribute('href')).toBe(routes.edit);
  });

  it('без имени предлагает его указать', async () => {
    stubApi({ ...api, 'GET /api/profile': json({ ...profile, name: null }) });

    renderPage();

    expect(await screen.findByRole('heading', { level: 1, name: 'Как вас зовут?' })).toBeDefined();
    const editLink = screen.getByRole('link', { name: 'Добавить личные данные' });
    expect(editLink.getAttribute('href')).toBe(routes.edit);
  });

  it('показывает количество избранного', async () => {
    stubApi(api);

    renderPage();

    expect(await screen.findByRole('link', { name: /Избранное.*2 товара/ })).toBeDefined();
  });

  it('ссылается на историю заказов', async () => {
    stubApi(api);

    renderPage();

    const link = await screen.findByRole('link', { name: 'Покупки' });
    expect(link.getAttribute('href')).toBe(routes.orders);
  });

  it('переключает и сохраняет язык из настроек профиля', async () => {
    let resolveSave!: (response: Response) => void;
    const save = vi.fn<ApiHandlers[string]>(
      () => new Promise((resolve) => (resolveSave = resolve)),
    );
    stubApi({ ...api, 'PATCH /api/profile': save });
    render(
      <Routes>
        <Route path={routes.profile} element={<ProfilePage />} />
        <Route path={routes.profileSettings} element={<ProfileSettingsPage />} />
      </Routes>,
      { wrapper: createWrapper({ initialEntries: [routes.profile] }) },
    );

    fireEvent.click(await screen.findByRole('link', { name: 'Настройки' }));
    expect(screen.getByRole('radio', { name: 'Русский' })).toHaveProperty('checked', true);

    try {
      fireEvent.click(screen.getByRole('radio', { name: 'English' }));
      await waitFor(() => expect(save).toHaveBeenCalledOnce());
      expect(save.mock.calls[0]?.[1]?.body).toBe(JSON.stringify({ locale: 'en' }));
      expect(screen.getByRole('radio', { name: 'Русский' })).toHaveProperty('checked', true);
      expect(document.documentElement.lang).toBe('ru');
      act(() => resolveSave(Response.json({ ...profile, locale: 'en' })));

      expect(await screen.findByRole('heading', { name: 'Settings', level: 1 })).toBeDefined();
      expect(screen.getByRole('radio', { name: 'English' })).toHaveProperty('checked', true);
      expect(document.documentElement.lang).toBe('en');
      expect(localStorage.getItem('burger-shop-language')).toBe('en');

      fireEvent.click(screen.getByRole('link', { name: 'Back to profile' }));
      expect(await screen.findByRole('link', { name: 'Purchases' })).toBeDefined();
    } finally {
      await act(async () => {
        await i18next.changeLanguage('ru');
      });
    }
  });

  it('показывает бонусы: начисления и баланс', async () => {
    stubApi(api);

    renderPage();

    await screen.findByText('Приветственный бонус');
    const bonusSection = screen.getByRole('region', { name: 'Бонусы' });
    expect(bonusSection.textContent).toMatch(/Приветственный бонус.*\+100/);
    expect(bonusSection.textContent).toMatch(/За отзыв.*\+50/);
    expect(bonusSection.querySelector('data')?.getAttribute('value')).toBe('150');
  });

  it('без начислений сообщает об этом и показывает нулевой баланс', async () => {
    stubApi({ ...api, 'GET /api/bonus': json({ balance: 0, transactions: [] }) });

    renderPage();

    expect(await screen.findByText('Пока нет начислений')).toBeDefined();
    expect(
      screen.getByRole('region', { name: 'Бонусы' }).querySelector('data')?.getAttribute('value'),
    ).toBe('0');
  });

  it('если бонусы не загрузились, остальной профиль показывается', async () => {
    stubApi({ ...api, 'GET /api/bonus': json(null, 500) });

    renderPage();

    expect(await screen.findByText('Не удалось загрузить')).toBeDefined();
    expect(screen.getByRole('heading', { level: 1, name: 'Анна' })).toBeDefined();
  });

  it('если профиль не загрузился, показывает ошибку и загружает снова', async () => {
    stubApi({ ...api, 'GET /api/profile': json(null, 500) });
    renderPage();

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toMatch(/Профиль не загрузился/);

    stubApi(api);
    fireEvent.click(screen.getByRole('button', { name: 'Загрузить снова' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Анна' })).toBeDefined();
  });
});

describe('ProfileSettingsPage', () => {
  const renderSettings = () =>
    render(<ProfileSettingsPage />, {
      wrapper: createWrapper({ initialEntries: [routes.profileSettings] }),
    });

  it('при ошибке сохранения оставляет прежний язык и показывает сообщение', async () => {
    stubApi({ ...api, 'PATCH /api/profile': json(null, 500) });
    renderSettings();

    const english = screen.getByRole('radio', { name: 'English' });
    await waitFor(() => expect(english.matches(':disabled')).toBe(false));
    fireEvent.click(english);

    expect((await screen.findByRole('alert')).textContent).toBe(
      'Не удалось сохранить язык. Попробуйте ещё раз.',
    );
    expect(screen.getByRole('radio', { name: 'Русский' })).toHaveProperty('checked', true);
    expect(document.documentElement.lang).toBe('ru');
  });

  it('позволяет записать в аккаунт язык, уже выбранный на устройстве', async () => {
    const save = vi.fn(json({ ...profile, locale: 'ru' }));
    stubApi({ ...api, 'PATCH /api/profile': save });
    renderSettings();

    const russian = screen.getByRole('radio', { name: 'Русский' });
    await waitFor(() => expect(russian.matches(':disabled')).toBe(false));
    expect(russian).toHaveProperty('checked', true);
    fireEvent.click(russian);

    await waitFor(() => expect(save).toHaveBeenCalledOnce());
    expect(save.mock.calls[0]?.[1]?.body).toBe(JSON.stringify({ locale: 'ru' }));
  });

  it('игнорирует ответ на сохранение для предыдущего аккаунта', async () => {
    let resolveSave!: (response: Response) => void;
    const response = new Promise<Response>((resolve) => (resolveSave = resolve));
    const save = vi.fn(() => response);
    stubApi({ ...api, 'PATCH /api/profile': save });
    renderSettings();

    const english = screen.getByRole('radio', { name: 'English' });
    await waitFor(() => expect(english.matches(':disabled')).toBe(false));
    fireEvent.click(english);
    await waitFor(() => expect(save).toHaveBeenCalledOnce());

    act(() => setSessionUser({ id: 'other-user', email: 'other@example.com' }));
    await act(async () => {
      resolveSave(Response.json({ ...profile, locale: 'en' }));
      await response;
    });

    expect(await screen.findByRole('heading', { name: 'Настройки' })).toBeDefined();
    expect(screen.getByRole('radio', { name: 'Русский' })).toHaveProperty('checked', true);
    expect(document.documentElement.lang).toBe('ru');
  });
});
