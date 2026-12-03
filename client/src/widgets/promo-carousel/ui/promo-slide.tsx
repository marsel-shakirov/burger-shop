import { CATALOG_SCROLL_STATE } from '@/entities/menu';
import { type Promo, PromoCard } from '@/entities/promo';
import { CopyPromoCodeButton } from '@/features/copy-promo-code';
import { routes } from '@/shared/config';
import { cn } from '@/shared/lib';

import { getPromoLink } from '../lib/get-promo-link';

interface PromoSlideProps {
  promo: Promo;
  priority: boolean;
}

const PromoCode = ({ code }: { code: string }) => (
  <span className="rounded-md border-[1.5px] border-current px-2 py-0.5 text-[0.9375rem] font-extrabold tracking-[0.08em] select-all">
    {code}
  </span>
);

const PromoCta = ({ label, compact }: { label: string; compact: boolean }) => (
  <span
    aria-hidden="true"
    className={cn(
      'rounded-full bg-stone-900 py-2.5 leading-none font-bold text-paper',
      compact
        ? 'max-w-full px-2.5 text-center text-xs sm:px-3.5 sm:text-sm'
        : 'px-3.5 text-sm whitespace-nowrap',
    )}
  >
    {label}
  </span>
);

export const PromoSlide = ({ promo, priority }: PromoSlideProps) => {
  const { to, stub } =
    promo.kind === 'coupon'
      ? {
          to: getPromoLink(promo.link),
          stub: (
            <div className="relative z-10 flex flex-col items-end gap-1.5 sm:items-start">
              <PromoCode code={promo.code} />
              <CopyPromoCodeButton code={promo.code} />
            </div>
          ),
        }
      : {
          to: promo.kind === 'bonus' ? routes.register : getPromoLink(promo.link),
          stub: <PromoCta label={promo.ctaLabel} compact={promo.kind === 'showcase'} />,
        };

  const linkState =
    promo.kind === 'showcase' && promo.link && !promo.link.productId
      ? CATALOG_SCROLL_STATE
      : undefined;

  return <PromoCard promo={promo} to={to} linkState={linkState} priority={priority} stub={stub} />;
};
