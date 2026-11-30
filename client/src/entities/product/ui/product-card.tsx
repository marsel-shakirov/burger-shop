import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { getImagePriorityProps } from '@/shared/lib';
import { RatingStarIcon } from '@/shared/ui/icon';

import type { Product } from '../model/product.types';
import { useProductDetailsLink } from '../model/use-product-details-link';

export interface ProductCardProps {
  product: Product;
  priority: boolean;
  favoriteAction: ReactNode;
  cartAction: ReactNode;
}

export const ProductCard = ({
  product,
  priority,
  favoriteAction,
  cartAction,
}: ProductCardProps) => {
  const { t } = useTranslation('product');

  const detailsLink = useProductDetailsLink(product.id);

  return (
    <article className="relative flex h-full flex-col rounded-xl bg-white p-2 shadow-(--shadow-base) md:p-4 lg:p-5">
      <div className="flex justify-between">
        <div className="flex items-center gap-x-1">
          <RatingStarIcon className="size-3 text-yellow-400" />
          <span className="text-sm font-bold opacity-60">{product.rating}</span>
        </div>
        <div className="relative z-10 flex">{favoriteAction}</div>
      </div>
      <div className="mx-auto aspect-square w-full">
        <img
          width={194}
          height={194}
          src={product.imageUrl}
          srcSet={product.imageSrcSet}
          sizes="(min-width: 80rem) 256px, (min-width: 64rem) 20vw, (min-width: 30rem) 28vw, 43vw"
          alt=""
          className="h-auto w-full object-contain"
          {...getImagePriorityProps(priority)}
        />
      </div>

      <div className="flex grow flex-col gap-y-1.5">
        <h3 className="line-clamp-3 text-sm leading-tight font-bold xs:text-base">
          <Link
            {...detailsLink}
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:underline focus-visible:decoration-1 focus-visible:underline-offset-2 focus-visible:after:ring-2 focus-visible:after:ring-amber-600 focus-visible:after:ring-offset-2"
          >
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-xs leading-4 text-stone-500 xs:text-sm">
          {product.description}
        </p>
      </div>

      <div className="mt-2 flex flex-col gap-y-1.5">
        <span className="text-xs font-bold text-stone-600">
          {t('amount', { amount: product.amount, unit: t(`units.${product.unit}`) })}
        </span>
        <div className="relative z-10">{cartAction}</div>
      </div>
    </article>
  );
};
