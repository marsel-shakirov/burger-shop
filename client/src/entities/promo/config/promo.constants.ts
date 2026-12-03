import type { PromoTheme } from '../model/promo.types';

export const PROMO_THEME_CLASS: Record<PromoTheme, string> = {
  mustard: 'bg-mustard text-stone-900',
  pickle: 'bg-pickle text-stone-900',
  ketchup: 'bg-ketchup text-paper',
  ice: 'bg-sky-100 text-stone-900',
  frappe:
    'bg-pink-100 bg-[linear-gradient(to_right,var(--color-pink-100)_74%,var(--color-amber-100)_74%)] text-stone-900',
};
