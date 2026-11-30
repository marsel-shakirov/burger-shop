import { useSuspenseQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { promosQueryOptions } from '@/entities/promo';
import { useSessionStatus } from '@/entities/session';
import { useLanguage } from '@/shared/i18n';
import { Carousel } from '@/shared/ui/carousel';

import { PROMO_SLIDE_CLASS, PROMO_TRACK_CLASS } from '../config/promo-carousel.constants';
import { PromoCarouselSkeleton } from './promo-carousel-skeleton';
import { PromoSlide } from './promo-slide';

interface PromoCarouselContentProps {
  className?: string;
}

export const PromoCarouselContent = ({ className }: PromoCarouselContentProps) => {
  const { t } = useTranslation('promo');
  const locale = useLanguage();

  const status = useSessionStatus();
  const { data } = useSuspenseQuery(promosQueryOptions(locale));

  if (status === 'loading') return <PromoCarouselSkeleton className={className} />;
  const promos = data.filter((promo) => !(status === 'authenticated' && promo.kind === 'bonus'));

  if (promos.length === 0) return null;

  const title = t('title');

  return (
    <>
      <h2 className="sr-only">{title}</h2>
      <Carousel
        label={title}
        className={className}
        items={promos}
        getKey={(promo) => promo.id}
        renderItem={(promo, index) => <PromoSlide promo={promo} priority={index === 0} />}
        trackClassName={PROMO_TRACK_CLASS}
        slideClassName={PROMO_SLIDE_CLASS}
      />
    </>
  );
};
