import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { routes } from '@/shared/config';
import { Container } from '@/shared/ui/container';

import { Logo } from './logo';

interface HeaderProps {
  navigation?: ReactNode;
}

export const Header = ({ navigation }: HeaderProps) => {
  const { t } = useTranslation();

  return (
    <header className="border-b border-stone-200 py-3 sm:py-5 lg:py-7">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <Logo title="burger shop" description={t('tagline')} to={routes.home} />
          {navigation}
        </div>
      </Container>
    </header>
  );
};
