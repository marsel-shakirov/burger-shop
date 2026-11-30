import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { routes } from '@/shared/config';
import { Container } from '@/shared/ui/container';
import { PageMeta } from '@/shared/ui/page-meta';

export const NotFoundPage = () => {
  const { t } = useTranslation('notFound');

  return (
    <main className="flex h-screen">
      <PageMeta title={t('title')} noindex />
      <Container className="flex flex-1">
        <div className="flex flex-col items-center justify-center gap-y-3 px-4 text-center sm:px-28">
          <h1 className="text-3xl font-extrabold sm:text-5xl">{t('heading')}</h1>
          <p className="text-lg">{t('description')}</p>
          <Link
            to={routes.home}
            className="flex cursor-pointer items-center justify-center gap-x-2 rounded-4xl bg-gray-900 p-4 font-bold text-white"
          >
            <span>{t('goHome')}</span>
          </Link>
        </div>
      </Container>
    </main>
  );
};
