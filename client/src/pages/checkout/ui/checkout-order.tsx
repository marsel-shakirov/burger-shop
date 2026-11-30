import { useTranslation } from 'react-i18next';

import type { CartEntry } from '@/entities/cart';
import { useProductsById } from '@/entities/product';
import { useSessionUser } from '@/entities/session';
import { LoadError } from '@/shared/ui/load-error';

import type { OrderConfirmation } from '../model/use-checkout-submission';
import type { CheckoutDraft } from '../model/use-contact-fields';
import { CheckoutContacts } from './checkout-contacts';
import { type CheckoutLine, CheckoutSummary } from './checkout-summary';

interface CheckoutOrderProps {
  items: CartEntry[];
  onRefreshCart: () => void;
  confirmation: OrderConfirmation;
  draft: CheckoutDraft;
}

export const CheckoutOrder = ({
  items,
  onRefreshCart,
  confirmation,
  draft,
}: CheckoutOrderProps) => {
  const { t } = useTranslation('checkout');

  const user = useSessionUser();
  const products = useProductsById();

  if (products.isPending || (products.isError && products.isFetching)) {
    return <p role="status">{t('loadingOrderItems')}</p>;
  }

  if (products.isError) {
    return <LoadError message={t('loadItemsFailed')} onRetry={() => void products.refetch()} />;
  }

  const lines = items.flatMap(({ productId, quantity }): CheckoutLine[] => {
    const product = products.data.get(productId);

    return product ? [{ product, quantity, lineTotal: product.price * quantity }] : [];
  });

  if (lines.length !== items.length) {
    if (products.isFetching) return <p role="status">{t('refreshingOrderItems')}</p>;

    return (
      <LoadError
        message={t('itemsUnavailable')}
        onRetry={() => {
          onRefreshCart();
          void products.refetch();
        }}
      />
    );
  }

  return (
    <div className="grid w-full max-w-lg gap-5 md:max-w-5xl md:grid-cols-2 md:items-start md:gap-8">
      <CheckoutSummary lines={lines} />
      {user && (
        <CheckoutContacts
          key={user.id}
          userId={user.id}
          isPending={confirmation.isPending}
          needsRetry={confirmation.needsRetry}
          isBlocked={confirmation.isBlocked}
          draft={draft}
          onConfirm={(contacts) =>
            confirmation.submit({
              customerName: contacts.customerName,
              customerPhone: contacts.customerPhone,
              customerComment: contacts.customerComment || undefined,
              items: lines.map(({ product, quantity }) => ({
                productId: product.id,
                quantity,
                unitPrice: product.price,
              })),
            })
          }
        />
      )}
    </div>
  );
};
