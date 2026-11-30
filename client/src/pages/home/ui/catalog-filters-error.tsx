import { useTranslation } from 'react-i18next';

import { isNetworkError } from '@/shared/api';
import { LoadError } from '@/shared/ui/load-error';

interface CatalogFiltersErrorProps {
  error: Error;
  onRetry: () => void;
}

export const CatalogFiltersError = ({ error, onRetry }: CatalogFiltersErrorProps) => {
  const { t } = useTranslation('menu');

  return (
    <LoadError
      message={isNetworkError(error) ? t('networkError') : t('loadFailed')}
      onRetry={onRetry}
    />
  );
};
