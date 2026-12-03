import type { ReactNode } from 'react';

import { cn, getImagePriorityProps } from '@/shared/lib';

import type { Promo } from '../model/promo.types';

interface PromoShowcaseContentProps {
  promo: Extract<Promo, { kind: 'showcase' }>;
  titleId: string;
  priority: boolean;
  action: ReactNode;
}

export const PromoShowcaseContent = ({
  promo,
  titleId,
  priority,
  action,
}: PromoShowcaseContentProps) => {
  const isFrappe = promo.theme === 'frappe';
  const displayImages = promo.displayImages ?? [];
  const hasLineup = displayImages.length > 0;
  const frappeBackground =
    isFrappe &&
    hasLineup &&
    'bg-[linear-gradient(to_right,#f7d8e6_50%,#f1c890_50%)] sm:bg-[linear-gradient(to_right,transparent_50%,#f6d6a4_50%)]';
  const isIce = promo.theme === 'ice';
  const imagePriority = getImagePriorityProps(priority);

  return (
    <>
      <div
        className={cn(
          'flex min-w-0 flex-col items-start justify-between gap-2 max-sm:row-start-2 max-sm:min-h-33 max-sm:px-3.5 max-sm:py-2.5 max-sm:text-stone-900 sm:justify-center sm:gap-3 sm:py-4 sm:pl-8',
          isIce ? 'max-sm:bg-[#f8fdff]' : 'max-sm:bg-paper',
        )}
      >
        <div className="flex min-w-0 flex-col gap-1 sm:gap-3">
          <h3
            id={titleId}
            className="font-display text-[clamp(0.9375rem,5.25cqi,1.125rem)] leading-[1.12] font-extrabold text-pretty sm:text-[clamp(1.25rem,4.2cqi,2rem)] sm:leading-[1.1] sm:text-balance"
          >
            {promo.title}
          </h3>
          <p className="text-xs leading-snug opacity-85 sm:max-w-[34ch] sm:text-sm lg:text-base">
            {promo.description}
          </p>
          {promo.terms && <p className="text-xs font-semibold">{promo.terms}</p>}
        </div>
        {action}
      </div>

      <div
        className={cn(
          'pointer-events-none relative grid min-w-0 place-items-center overflow-hidden max-sm:row-start-1',
          isIce && 'max-sm:bg-[#cce9f4]',
          frappeBackground,
        )}
      >
        {hasLineup ? (
          <div className="absolute inset-0 flex items-center justify-center">
            {displayImages.map(({ imageUrl, imageSrcSet }) => (
              <img
                key={imageUrl}
                width={256}
                height={256}
                src={imageUrl}
                srcSet={imageSrcSet}
                sizes="(min-width: 64rem) 228px, (min-width: 40rem) 27vw, 45vw"
                alt=""
                className={cn(
                  'aspect-square shrink-0 object-contain',
                  isFrappe
                    ? 'w-[min(49%,9rem)] max-w-57 not-first:-ml-[5%] max-sm:-translate-y-1 sm:w-[70%] sm:not-first:-ml-[20%]'
                    : 'w-[35%] max-w-45 not-first:-ml-[8%] even:z-1 even:w-[43%] even:max-w-57 max-sm:max-h-[91%] max-sm:even:max-h-full sm:w-[63%] sm:not-first:-ml-[20%] sm:even:w-[76%]',
                )}
                {...imagePriority}
              />
            ))}
          </div>
        ) : promo.imageUrl ? (
          <img
            width={256}
            height={256}
            src={promo.imageUrl}
            srcSet={promo.imageSrcSet}
            sizes="(min-width: 64rem) 350px, (min-width: 40rem) 42vw, 56vw"
            alt=""
            className="absolute left-1/2 size-[clamp(8.5rem,51cqi,10.5rem)] -translate-x-1/2 object-contain max-sm:top-1/2 max-sm:-translate-y-[53%] sm:bottom-0 sm:size-[clamp(9.5rem,47cqi,22rem)] sm:translate-y-[12%]"
            {...imagePriority}
          />
        ) : null}
      </div>
    </>
  );
};
