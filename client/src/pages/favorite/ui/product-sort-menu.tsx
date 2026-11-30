import type { TFunction } from 'i18next';
import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type ToggleEvent,
  useId,
  useRef,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';

import { formatPrice } from '@/shared/lib';
import { RatingStarIcon } from '@/shared/ui/icon';

import { FAVORITE_SORT_OPTIONS } from '../config/favorite.constants';
import type { SortHighlights } from '../lib/get-sort-highlights';
import { isSameSorting } from '../lib/is-same-sorting';
import type { FavoriteSorting } from '../model/favorite-sorting.types';

const renderHighlight = (
  { sort, order }: FavoriteSorting,
  highlights: SortHighlights,
  t: TFunction<'favorite'>,
  locale?: string,
): ReactNode => {
  if (sort === 'added') return <span className="truncate">{highlights.lastAddedName}</span>;
  if (sort === 'popularity') return <span className="truncate">{highlights.mostPopularName}</span>;
  if (sort === 'rating') {
    return (
      <>
        <RatingStarIcon className="size-3.5 text-yellow-400" />
        {highlights.topRating}
      </>
    );
  }
  return order === 'asc'
    ? t('priceFrom', { price: formatPrice(highlights.minPrice, locale) })
    : t('priceTo', { price: formatPrice(highlights.maxPrice, locale) });
};

interface ProductSortMenuProps {
  sorting: FavoriteSorting;
  highlights?: SortHighlights;
  onChange: (sorting: FavoriteSorting) => void;
}

export const ProductSortMenu = ({ sorting, highlights, onChange }: ProductSortMenuProps) => {
  const { t, i18n } = useTranslation('favorite');

  const [isOpen, setIsOpen] = useState(false);
  const popoverId = useId();
  const popoverRef = useRef<HTMLDivElement>(null);
  const selectedOption = FAVORITE_SORT_OPTIONS.find((option) => isSameSorting(option, sorting));
  const selectedLabel = selectedOption ? t(`sortOptions.${selectedOption.labelKey}`) : '';

  const handleTogglePopover = (event: ToggleEvent<HTMLDivElement>) => {
    setIsOpen(event.newState === 'open');
    if (event.newState === 'open') {
      popoverRef.current?.querySelector<HTMLInputElement>('input:checked')?.focus();
    }
  };

  const closeMenu = () => {
    popoverRef.current?.hidePopover();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      closeMenu();
    }
  };

  const handleOptionClick = (event: MouseEvent<HTMLLabelElement>) => {
    if (event.target instanceof HTMLInputElement) return;
    closeMenu();
  };

  return (
    <>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={popoverId}
        popoverTarget={popoverId}
        className="cursor-pointer rounded text-left text-orange-700 underline decoration-orange-600 decoration-dashed decoration-1 underline-offset-4 focus-ring"
      >
        <span className="sr-only">{t('sortPrefix')} </span>
        {selectedLabel.toLowerCase()}
      </button>

      <div
        ref={popoverRef}
        id={popoverId}
        popover="auto"
        onToggle={handleTogglePopover}
        className="inset-auto top-[anchor(bottom)] left-[anchor(left)] mt-2 max-w-[anchor-size(width)] rounded-xl shadow-(--shadow-base) [position-anchor:--sort] not-supports-[anchor-name:--sort]:inset-0 not-supports-[anchor-name:--sort]:m-auto"
      >
        <fieldset>
          <legend className="sr-only">{t('sort')}</legend>
          <ul role="list" className="py-3.25">
            {FAVORITE_SORT_OPTIONS.map((option) => {
              const optionId = `${option.sort}-${option.order}`;

              return (
                <li key={optionId}>
                  <label className="group" onClick={handleOptionClick}>
                    <input
                      onChange={() => onChange(option)}
                      onKeyDown={handleKeyDown}
                      checked={isSameSorting(option, sorting)}
                      type="radio"
                      name="sort"
                      value={optionId}
                      className="peer sr-only"
                    />
                    <span className="flex cursor-pointer items-baseline justify-between gap-x-4 peer-checked-orange px-4 py-2 text-base leading-tight font-bold text-stone-600 transition-colors duration-150">
                      {t(`sortOptions.${option.labelKey}`)}
                      {highlights && (
                        <span className="flex max-w-32 shrink-0 items-baseline gap-x-1 text-sm font-semibold whitespace-nowrap text-stone-500 tabular-nums group-has-checked:text-stone-900 sm:max-w-none">
                          <span className="sr-only">, </span>
                          {renderHighlight(option, highlights, t, i18n.resolvedLanguage)}
                        </span>
                      )}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>
      </div>
    </>
  );
};
