import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { routes } from '@/shared/config';
import { formatPrice, useLastSearch } from '@/shared/lib';
import { buttonClass } from '@/shared/ui/button';
import { DotLeaderRow } from '@/shared/ui/dot-leader-row';
import { ArrowIcon } from '@/shared/ui/icon';
import { Receipt } from '@/shared/ui/receipt';

import type { CartLine } from '../model/cart.types';

interface CartSummaryProps {
  lines: CartLine[];
  totalPrice: number;
}

export const CartSummary = ({ lines, totalPrice }: CartSummaryProps) => {
  const { t, i18n } = useTranslation(['cart', 'common', 'menu']);

  const homeSearch = useLastSearch(routes.home);
  const titleId = useId();

  return (
    <aside aria-labelledby={titleId} className="flex flex-col gap-y-5 lg:sticky lg:top-6">
      <Receipt.Root>
        <Receipt.Body className="pt-5 pb-7">
          <h2 id={titleId} className="text-lg font-bold">
            {t('yourOrder')}
          </h2>

          <ul role="list" className="flex flex-col gap-y-2.5 text-sm">
            {lines.map(({ product, entry }) => (
              <li key={entry.productId}>
                <DotLeaderRow
                  label={
                    <>
                      <span className="min-w-0 truncate">{product.name}</span>
                      <span className="shrink-0 text-stone-500 tabular-nums">
                        ×{entry.quantity}
                      </span>
                    </>
                  }
                  value={
                    <span className="shrink-0 font-bold tabular-nums">
                      {formatPrice(product.price * entry.quantity, i18n.resolvedLanguage)}
                    </span>
                  }
                />
              </li>
            ))}
          </ul>

          <div className="flex items-baseline justify-between gap-x-4 border-t border-dashed border-stone-300 pt-4">
            <span className="font-bold">{t('common:total')}</span>
            <data
              value={totalPrice}
              className="font-display text-2xl font-extrabold tabular-nums sm:text-3xl"
            >
              {formatPrice(totalPrice, i18n.resolvedLanguage)}
            </data>
          </div>

          {lines.length > 0 && (
            <Link to={routes.checkout} className={buttonClass}>
              {t('checkout')}
            </Link>
          )}
        </Receipt.Body>
      </Receipt.Root>

      <Link
        to={{ pathname: routes.home, search: homeSearch }}
        className="flex items-center gap-x-2 self-center rounded-md px-2 py-1 text-sm font-bold text-stone-500 focus-ring transition-colors duration-150 hover:text-stone-900"
      >
        <ArrowIcon className="size-3" />
        {t('menu:back')}
      </Link>
    </aside>
  );
};
