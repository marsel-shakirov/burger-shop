import type { FallbackProps } from 'react-error-boundary';
import { useTranslation } from 'react-i18next';

import { isNetworkError } from '@/shared/api';
import { Button } from '@/shared/ui/button';

export const ProfileError = ({ error, resetErrorBoundary }: FallbackProps) => {
  const { t } = useTranslation('profile');

  return (
    <div role="alert" className="flex flex-col gap-y-5">
      <div className="flex flex-col gap-y-2">
        <h2 className="text-lg font-bold">{t('loadFailed')}</h2>
        <p className="text-balance text-stone-500">
          {isNetworkError(error) ? t('networkError') : t('serverError')}
        </p>
      </div>

      <div className="border-t border-dashed border-stone-300 pt-5">
        <Button onClick={resetErrorBoundary} className="w-full">
          {t('retryLoading')}
        </Button>
      </div>
    </div>
  );
};
