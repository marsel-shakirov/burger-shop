import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export interface PageMetaProps {
  title?: string;
  noindex?: boolean;
}

export const PageMeta = ({ title, noindex = false }: PageMetaProps) => {
  const { t } = useTranslation();
  const documentTitle = title === undefined ? t('storeTitle') : t('pageTitle', { title });

  useEffect(() => {
    const previousTitle = document.title;
    document.title = documentTitle;

    return () => {
      document.title = previousTitle;
    };
  }, [documentTitle]);

  return noindex ? <meta name="robots" content="noindex" /> : null;
};
