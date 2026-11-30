import { useTranslation } from 'react-i18next';

import { Container } from '@/shared/ui/container';
import { PageMeta } from '@/shared/ui/page-meta';
import { PromoCarousel } from '@/widgets/promo-carousel';

import { Catalog } from './catalog';

export const HomePage = () => {
  const { t } = useTranslation('menu');

  return (
    <main>
      <PageMeta />
      <Container>
        <h1 className="pt-4 text-2xl font-bold sm:pt-7 sm:text-4xl">{t('title')}</h1>
        <PromoCarousel className="pt-3 pb-1 sm:pt-5" />
      </Container>
      <Catalog />
    </main>
  );
};
