import { toProductImage } from '../../lib/product-image.ts';
import type { PromoRow } from './promos.types.ts';

function toPromoLink(promo: PromoRow) {
  if (!promo.menu_slug) return undefined;

  return {
    menu: promo.menu_slug,
    ...(promo.category_slug && { category: promo.category_slug }),
    ...(promo.product_id && { productId: promo.product_id }),
  };
}

function localizePromo(promo: PromoRow): PromoRow {
  const { translation } = promo;
  if (!translation || translation.value === null || translation.value_caption === null) {
    return promo;
  }

  const texts = {
    title: translation.title,
    description: translation.description,
    terms: translation.terms,
    value: translation.value,
    value_caption: translation.value_caption,
  };

  if (promo.kind === 'bonus') {
    if (translation.cta_label === null) return promo;
    return { ...promo, ...texts, cta_label: translation.cta_label };
  }

  return { ...promo, ...texts };
}

function toPromoDetails(promo: PromoRow) {
  switch (promo.kind) {
    case 'coupon':
      return {
        kind: promo.kind,
        value: promo.value,
        valueCaption: promo.value_caption,
        code: promo.code,
      };
    case 'bonus':
      return {
        kind: promo.kind,
        value: promo.value,
        valueCaption: promo.value_caption,
        ctaLabel: promo.cta_label,
      };
  }
}

export function toPromoResponse(row: PromoRow) {
  const promo = localizePromo(row);

  return {
    id: promo.id,
    title: promo.title,
    description: promo.description,
    terms: promo.terms,
    theme: promo.theme,
    link: toPromoLink(promo),
    ...(promo.image_path && toProductImage(promo.image_path)),
    ...toPromoDetails(promo),
  };
}
