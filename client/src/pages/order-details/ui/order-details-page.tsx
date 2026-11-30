import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router';

import { formatOrderDate, type OrderDetails, orderDetailsQueryOptions } from '@/entities/order';
import { useSessionUser } from '@/entities/session';
import { isApiError } from '@/shared/api';
import { routes } from '@/shared/config';
import { useLanguage } from '@/shared/i18n';
import { formatPrice } from '@/shared/lib';
import { Button } from '@/shared/ui/button';
import { Container } from '@/shared/ui/container';
import { ArrowIcon } from '@/shared/ui/icon';
import { PageMeta } from '@/shared/ui/page-meta';
import { Receipt } from '@/shared/ui/receipt';

import { isOrderId } from '../lib/is-order-id';

const headingClassName = 'font-display text-3xl font-bold wrap-anywhere sm:text-4xl';

const OrderNotFound = () => {
  const { t } = useTranslation('orders');

  return <h1 className={headingClassName}>{t('notFound')}</h1>;
};

const OrderReceipt = ({ order }: { order: OrderDetails }) => {
  const { t, i18n } = useTranslation(['orders', 'common']);

  return (
    <div className="max-w-2xl space-y-6">
      <header className="space-y-2">
        <h1 className={headingClassName}>{t('number', { number: order.orderNumber })}</h1>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <time dateTime={order.createdAt} className="text-stone-600">
            {formatOrderDate(order.createdAt, i18n.resolvedLanguage)}
          </time>
          <span className="rounded-md bg-pickle/60 px-2.5 py-1 font-semibold">
            {t(`status.${order.status}`)}
          </span>
        </div>
      </header>
      <Receipt.Root>
        <Receipt.Body className="pt-5 pb-7">
          <h2 className="text-lg font-bold">{t('items')}</h2>
          <ul role="list" className="divide-y divide-stone-200">
            {order.items.map((item) => (
              <li
                key={item.lineNumber}
                className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 py-3 first:pt-0 last:pb-0"
              >
                <span className="min-w-0 flex-1 basis-40 font-semibold wrap-anywhere">
                  {item.productName}
                </span>
                <span className="text-sm whitespace-nowrap text-stone-600 tabular-nums">
                  {item.quantity} × {formatPrice(item.unitPrice, i18n.resolvedLanguage)}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-dashed border-stone-300 pt-4">
            <span className="font-bold">{t('common:total')}</span>
            <data value={order.totalPrice} className="font-display text-2xl font-bold tabular-nums">
              {formatPrice(order.totalPrice, i18n.resolvedLanguage)}
            </data>
          </div>
        </Receipt.Body>
      </Receipt.Root>
    </div>
  );
};

const OrderDetailsContent = ({ userId, orderId }: { userId: string; orderId: string }) => {
  const { t } = useTranslation(['orders', 'common']);
  const locale = useLanguage();

  const query = useQuery(orderDetailsQueryOptions(userId, orderId, locale));

  if (query.isPending) {
    return (
      <div className="space-y-3">
        <h1 className={headingClassName}>{t('order')}</h1>
        <p role="status">{t('loadingOrder')}</p>
      </div>
    );
  }

  if (query.isError) {
    if (isApiError(query.error) && query.error.status === 404) return <OrderNotFound />;

    return (
      <div className="space-y-3">
        <h1 className={headingClassName}>{t('order')}</h1>
        <p role="alert">{t('loadOrderFailed')}</p>
        <Button
          pending={query.isFetching}
          onClick={() => void query.refetch({ cancelRefetch: false })}
        >
          {t('common:retry')}
        </Button>
      </div>
    );
  }

  return <OrderReceipt order={query.data} />;
};

export const OrderDetailsPage = () => {
  const { t } = useTranslation('orders');

  const user = useSessionUser();
  const { id } = useParams<'id'>();

  if (!user) return null;

  return (
    <main className="flex flex-1 bg-paper text-stone-900">
      <PageMeta title={t('order')} noindex />
      <Container className="max-w-260 space-y-3 px-4 pt-7 pb-10 sm:px-8 md:pt-16 md:pb-20">
        <Link
          to={routes.orders}
          className="inline-flex min-h-10 items-center gap-x-2 rounded-sm text-sm font-bold text-stone-600 focus-ring transition-colors duration-150 hover:text-stone-900"
        >
          <ArrowIcon className="size-3" />
          {t('backToHistory')}
        </Link>
        {isOrderId(id) ? <OrderDetailsContent userId={user.id} orderId={id} /> : <OrderNotFound />}
      </Container>
    </main>
  );
};
