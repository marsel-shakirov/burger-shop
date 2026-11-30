import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { BrowserRouter, Route, Routes } from 'react-router';

import { CartPage } from '@/pages/cart';
import { FavoritePage } from '@/pages/favorite';
import { HomePage } from '@/pages/home';
import { LoginPage } from '@/pages/login';
import { NotFoundPage } from '@/pages/not-found';
import { RegisterPage } from '@/pages/register';
import { routes } from '@/shared/config';

import { AppLayout } from '../layouts/app-layout';
import { RequireAuth } from './require-auth';
import { RequireGuest } from './require-guest';

const CheckoutPage = lazy(() =>
  import('@/pages/checkout').then(({ CheckoutPage }) => ({ default: CheckoutPage })),
);

const OrderHistoryPage = lazy(() =>
  import('@/pages/order-history').then(({ OrderHistoryPage }) => ({ default: OrderHistoryPage })),
);

const OrderDetailsPage = lazy(() =>
  import('@/pages/order-details').then(({ OrderDetailsPage }) => ({ default: OrderDetailsPage })),
);

const ProfilePage = lazy(() =>
  import('@/pages/profile').then(({ ProfilePage }) => ({ default: ProfilePage })),
);

const ProfileEditPage = lazy(() =>
  import('@/pages/profile').then(({ ProfileEditPage }) => ({ default: ProfileEditPage })),
);

const ProfileSettingsPage = lazy(() =>
  import('@/pages/profile').then(({ ProfileSettingsPage }) => ({ default: ProfileSettingsPage })),
);

const PageFallback = () => {
  const { t } = useTranslation();

  return (
    <p className="p-5" role="status">
      {t('loadingPage')}
    </p>
  );
};

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path={routes.cart} element={<CartPage />} />
          <Route path={routes.favorites} element={<FavoritePage />} />
          <Route element={<RequireAuth />}>
            <Route
              path={routes.checkout}
              element={
                <Suspense fallback={<PageFallback />}>
                  <CheckoutPage />
                </Suspense>
              }
            />
            <Route
              path={routes.profile}
              element={
                <Suspense fallback={<PageFallback />}>
                  <ProfilePage />
                </Suspense>
              }
            />
            <Route
              path={routes.edit}
              element={
                <Suspense fallback={<PageFallback />}>
                  <ProfileEditPage />
                </Suspense>
              }
            />
            <Route
              path={routes.profileSettings}
              element={
                <Suspense fallback={<PageFallback />}>
                  <ProfileSettingsPage />
                </Suspense>
              }
            />
            <Route
              path={routes.orders}
              element={
                <Suspense fallback={<PageFallback />}>
                  <OrderHistoryPage />
                </Suspense>
              }
            />
            <Route
              path={routes.orderDetails}
              element={
                <Suspense fallback={<PageFallback />}>
                  <OrderDetailsPage />
                </Suspense>
              }
            />
          </Route>
          <Route element={<RequireGuest />}>
            <Route path={routes.login} element={<LoginPage />} />
            <Route path={routes.register} element={<RegisterPage />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
