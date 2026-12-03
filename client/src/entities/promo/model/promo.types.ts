export type PromoTheme = 'mustard' | 'pickle' | 'ketchup' | 'ice' | 'frappe';

export interface PromoLink {
  menu: string;
  category?: string;
  productId?: number;
}

interface PromoBase {
  id: number;
  title: string;
  description: string;
  terms: string;
  theme: PromoTheme;
  link?: PromoLink;
  imageUrl?: string;
  imageSrcSet?: string;
}

interface PromoOffer extends PromoBase {
  value: string;
  valueCaption: string;
}

export interface CouponPromo extends PromoOffer {
  kind: 'coupon';
  code: string;
}

export interface BonusPromo extends PromoOffer {
  kind: 'bonus';
  ctaLabel: string;
}

interface ShowcasePromo extends PromoBase {
  kind: 'showcase';
  ctaLabel: string;
  displayImages?: { imageUrl: string; imageSrcSet: string }[];
}

export type Promo = CouponPromo | BonusPromo | ShowcasePromo;
