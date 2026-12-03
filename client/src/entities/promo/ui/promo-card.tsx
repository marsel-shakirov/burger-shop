import { type ReactNode, useId } from 'react';
import { Link, type To } from 'react-router';

import { cn, getImagePriorityProps } from '@/shared/lib';

import { PROMO_THEME_CLASS } from '../config/promo.constants';
import type { Promo } from '../model/promo.types';

interface PromoCardProps {
  promo: Promo;
  to: To;
  linkState?: string;
  priority: boolean;
  stub: ReactNode;
}

export const PromoCard = ({ promo, to, linkState, priority, stub }: PromoCardProps) => {
  const titleId = useId();
  const displayImages = promo.kind === 'showcase' ? promo.displayImages : undefined;

  return (
    <div className="h-full rounded-2xl has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-amber-600 has-[a:focus-visible]:ring-offset-2">
      <article className="relative grid h-full grid-rows-[1fr_5.75rem] [--ticket-cut:calc(100%-5.75rem)] max-sm:ticket-perforation-row sm:grid-cols-[1fr_40%] sm:grid-rows-none sm:ticket-perforation-col sm:[--ticket-cut:60%] lg:grid-cols-[1fr_32%] lg:[--ticket-cut:68%]">
        <div
          className={cn(
            'relative overflow-hidden rounded-t-2xl p-5 sm:rounded-l-2xl sm:rounded-tr-none sm:px-8 sm:py-7',
            PROMO_THEME_CLASS[promo.theme],
          )}
        >
          <h3
            id={titleId}
            className="relative max-w-[62%] font-display text-lg leading-[1.1] font-extrabold text-balance sm:max-w-[70%] sm:text-[1.375rem] lg:max-w-[60%] lg:text-[2rem]"
          >
            {promo.title}
          </h3>

          <p
            className={cn(
              'relative mt-2 max-w-[52%] leading-snug opacity-80',
              promo.kind === 'showcase'
                ? 'line-clamp-6 text-xs min-[360px]:text-sm lg:text-base'
                : 'hidden lg:line-clamp-2',
            )}
          >
            {promo.description}
          </p>

          {promo.terms && (
            <p className="absolute bottom-4 left-5 text-xs font-semibold opacity-85 sm:bottom-6 sm:left-8">
              {promo.terms}
            </p>
          )}

          {displayImages?.length ? (
            <div className="pointer-events-none absolute right-1 bottom-1/2 flex w-1/2 max-w-105 translate-y-1/2 items-end justify-center sm:right-3">
              {displayImages.map(({ imageUrl, imageSrcSet }) => (
                <img
                  key={imageUrl}
                  width={256}
                  height={256}
                  src={imageUrl}
                  srcSet={imageSrcSet}
                  sizes="(min-width: 80rem) 150px, 18vw"
                  alt=""
                  className="aspect-square w-[36%] shrink-0 object-contain not-first:-ml-[5%] even:-translate-y-2"
                  {...getImagePriorityProps(priority)}
                />
              ))}
            </div>
          ) : promo.imageUrl ? (
            <img
              width={256}
              height={256}
              src={promo.imageUrl}
              srcSet={promo.imageSrcSet}
              sizes="(min-width: 64rem) 260px, (min-width: 40rem) 30vw, 46vw"
              alt=""
              className="pointer-events-none absolute right-[-6%] bottom-[-14%] aspect-square w-[52%] max-w-65 -rotate-4 object-contain sm:right-[-4%] sm:bottom-[-18%] sm:w-[46%]"
              {...getImagePriorityProps(priority)}
            />
          ) : null}
        </div>

        <div
          className={cn(
            '@container relative flex origin-top-left items-center gap-3 rounded-b-2xl border-t-2 border-dashed border-stone-900/20 bg-paper px-5 py-3.5 text-stone-900 transition-transform duration-400 ease-[cubic-bezier(0.2,0.9,0.25,1.2)] has-data-copied:z-2 has-data-copied:translate-y-1.25 has-data-copied:rotate-[-1.6deg] motion-reduce:transition-none sm:flex-col sm:rounded-r-2xl sm:rounded-bl-none sm:border-t-0 sm:border-l-2 sm:px-6 sm:py-6.5 sm:has-data-copied:translate-x-1.5 sm:has-data-copied:translate-y-0 sm:has-data-copied:rotate-[1.4deg]',
            promo.kind === 'showcase' ? 'justify-center' : 'justify-between sm:items-start',
          )}
        >
          {promo.kind !== 'showcase' && (
            <div className="min-w-0">
              <p className="font-display text-[min(2.25rem,10.5cqi)] leading-[0.9] font-extrabold tracking-tighter whitespace-nowrap text-ketchup sm:text-[min(3.25rem,24cqi)] lg:text-[min(4rem,24cqi)]">
                {promo.value}
              </p>
              <p className="mt-1 text-xs leading-tight font-bold text-stone-600">
                {promo.valueCaption}
              </p>
            </div>
          )}
          {stub}
        </div>

        <Link
          to={to}
          state={linkState}
          aria-labelledby={titleId}
          className="absolute inset-0 z-1 outline-none"
        />
      </article>
    </div>
  );
};
