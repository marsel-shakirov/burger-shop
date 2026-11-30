import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { getOrderPath } from '@/shared/config';
import { cn, formatPrice } from '@/shared/lib';
import { Button, buttonClass } from '@/shared/ui/button';
import { FormAlert } from '@/shared/ui/form-alert';

import type { CreatedOrder } from '../api/create-order';
import type { useCheckoutSubmission } from '../model/use-checkout-submission';
import { PickupDetails } from './checkout-contacts';

type Submission = ReturnType<typeof useCheckoutSubmission>;

const getErrorKey = ({ confirmation, conflictCode, refreshStatus }: Submission) => {
  if (confirmation.needsRetry) {
    return 'noResponse';
  }
  if (conflictCode === 'cart_changed') {
    return refreshStatus === 'failed' ? 'refreshFailed' : 'cartChanged';
  }
  if (conflictCode === 'order_total_too_large') {
    return 'totalTooLarge';
  }
  return 'orderFailed';
};

export const CheckoutIssue = ({ submission }: { submission: Submission }) => {
  const { t } = useTranslation('checkout');

  const errorId = useId();

  if (submission.refreshStatus === 'pending') {
    return <p role="status">{t('refreshingOrder')}</p>;
  }

  if (!submission.isError || submission.conflictCode === 'cart_empty') return null;

  return (
    <>
      <FormAlert id={errorId}>{t(getErrorKey(submission))}</FormAlert>
      {submission.confirmation.needsRetry && (
        <Button onClick={submission.retry}>{t('retrySubmission')}</Button>
      )}
      {submission.refreshStatus === 'failed' && (
        <Button onClick={() => void submission.refreshOrder()}>{t('refreshOrder')}</Button>
      )}
    </>
  );
};

interface CheckoutResultProps {
  order: CreatedOrder;
  cartRefreshStatus: Submission['cartRefreshStatus'];
  onRefreshCart: () => void;
}

export const CheckoutResult = ({
  order,
  cartRefreshStatus,
  onRefreshCart,
}: CheckoutResultProps) => {
  const { t, i18n } = useTranslation(['checkout', 'common']);

  const cartErrorId = useId();

  return (
    <section className="flex w-full max-w-lg flex-col gap-4 rounded-xl bg-white p-5 shadow-(--shadow-base)">
      <h2 role="status" className="text-xl font-bold">
        {t('orderConfirmed', { number: order.orderNumber })}
      </h2>
      <p className="flex items-baseline justify-between gap-3">
        <span>{t('common:total')}</span>
        <data value={order.totalPrice} className="font-display text-2xl font-bold tabular-nums">
          {formatPrice(order.totalPrice, i18n.resolvedLanguage)}
        </data>
      </p>
      <PickupDetails />
      <Link to={getOrderPath(order.id)} className={cn(buttonClass, 'self-start')}>
        {t('viewOrder')}
      </Link>
      {cartRefreshStatus === 'pending' && <p role="status">{t('refreshingCart')}</p>}
      {cartRefreshStatus === 'failed' && (
        <>
          <FormAlert id={cartErrorId}>{t('confirmedCartRefreshFailed')}</FormAlert>
          <Button onClick={onRefreshCart}>{t('refreshCart')}</Button>
        </>
      )}
    </section>
  );
};
