import { useTranslation } from 'react-i18next';

import { isNetworkError } from '@/shared/api';
import { LoadError } from '@/shared/ui/load-error';

interface CatalogProductsErrorProps {
  error: Error;
  onRetry: () => void;
}

export const CatalogProductsError = ({ error, onRetry }: CatalogProductsErrorProps) => {
  const { t } = useTranslation('product');

  return (
    <LoadError
      message={isNetworkError(error) ? t('networkError') : t('loadFailed')}
      onRetry={onRetry}
      className="py-5 sm:py-8"
    />
  );
};
